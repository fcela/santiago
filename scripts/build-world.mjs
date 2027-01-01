// Turns data/raw/ into public/world.json and public/terrain.bin.
import fs from 'node:fs';
import { project, raster, area, inside, box, toLine, open, wind, tidy, rings, segment } from './geo.mjs';
globalThis.window = globalThis.self = globalThis; // the straight-skeleton build expects a browser global
const { SkeletonBuilder } = (await import('straight-skeleton')).default; await SkeletonBuilder.init();
const RAW = f => new URL('../data/raw/' + f, import.meta.url), OUT = f => new URL('../public/' + f, import.meta.url);
const osm = JSON.parse(fs.readFileSync(RAW('osm.json'))).elements, r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
const flat = r => r.flatMap(p => [r2(p[0]), r2(p[1])]), num = v => v === undefined ? undefined : Number.isFinite(parseFloat(v)) ? parseFloat(v) : undefined;
const lineOf = e => e.geometry.filter(Boolean).map(project), wayTags = new Map(osm.filter(e => e.type === 'way').map(e => [e.id, e.tags || {}]));

// ---- the pilgrim route: the members of the Camiño Francés in order, from Monte do Gozo to the middle of the square
const camino = osm.find(e => e.type === 'relation' && e.id === 2163559); let route = [];
for (const m of camino.members) {
  const g = m.type === 'way' && m.geometry?.filter(Boolean); if (!g?.length) continue; let l = g.map(project);
  if (Math.max(l[0][0], l.at(-1)[0]) > 4310) continue;
  if (route.length) { const e = route.at(-1); if (Math.hypot(l[0][0] - e[0], l[0][1] - e[1]) > Math.hypot(l.at(-1)[0] - e[0], l.at(-1)[1] - e[1])) l.reverse(); if (Math.hypot(l[0][0] - e[0], l[0][1] - e[1]) > 40) { console.log('skipped a detached member', m.ref); continue; } } else if (l[0][0] < l.at(-1)[0]) l.reverse();
  route.push(...l.filter(p => !route.length || Math.hypot(p[0] - route.at(-1)[0], p[1] - route.at(-1)[1]) > .3));
}
const nearRoute = new Map(), distRoute = (x, z) => { const k = Math.round(x / 8) + ',' + Math.round(z / 8); let d = nearRoute.get(k); if (d === undefined) nearRoute.set(k, d = toLine(Math.round(x / 8) * 8, Math.round(z / 8) * 8, route)); return d; };

// ---- ground: 5 m grid. The source has whole metres, so it is smoothed.
const B = { x0: -680, z0: -1660, x1: 4760, z1: 760 }, STEP = 5, nx = (B.x1 - B.x0) / STEP + 1, nz = (B.z1 - B.z0) / STEP + 1;
const dtm = raster(RAW('dtm.tif')).blur(1.9), tall = raster(RAW('mdsn_e025.tif')), green = raster(RAW('mdsn_v025.tif'));
const H = new Float32Array(nx * nz); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) H[j * nx + i] = dtm.linear(B.x0 + i * STEP, B.z0 + j * STEP);
// Squares that are level or evenly sloped in reality: the smoothed grid is replaced by its best-fitting plane.
const PLANES = [{ p: [[-36, -40], [33, -46], [42, 60], [-28, 72]], fade: 14 }];
for (const { p, fade } of PLANES) {
  let n = 0, sx = 0, sz = 0, sy = 0; const S = []; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = B.x0 + i * STEP, z = B.z0 + j * STEP; if (inside(x, z, p)) S.push([x, z, H[j * nx + i]]); }
  for (const s of S) { sx += s[0]; sz += s[1]; sy += s[2]; n++; } sx /= n; sz /= n; sy /= n; let xx = 0, zz = 0, xz = 0, xy = 0, zy = 0; for (const s of S) { const a = s[0] - sx, b = s[1] - sz, c = s[2] - sy; xx += a * a; zz += b * b; xz += a * b; xy += a * c; zy += b * c; }
  const D = xx * zz - xz * xz, gx = Math.max(-.02, Math.min(.02, (xy * zz - zy * xz) / D)), gz = Math.max(-.02, Math.min(.02, (zy * xx - xy * xz) / D));
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = B.x0 + i * STEP, z = B.z0 + j * STEP; const d = inside(x, z, p) ? 0 : toLine(x, z, [...p, p[0]]); if (d < fade) { const t = 1 - d / fade, w = t * t * (3 - 2 * t), y = sy + gx * (x - sx) + gz * (z - sz); H[j * nx + i] += (y - H[j * nx + i]) * w; } }
}
const ground = (x, z) => { const u = Math.max(0, Math.min(nx - 1.001, (x - B.x0) / STEP)), v = Math.max(0, Math.min(nz - 1.001, (z - B.z0) / STEP)), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * nx + i; return (H[k] * (1 - a) + H[k + 1] * a) * (1 - b) + (H[k + nx] * (1 - a) + H[k + nx + 1] * a) * b; };

// ---- buildings
// Roof skeletons take most of the build time, so they are kept between runs.
const CACHE = new URL('../node_modules/.cache/skeletons.json', import.meta.url), kept = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE)) : {}, used = {};
const skeleton = (rs, max) => { const k = rs.map(r => r.map(p => p.map(v => v.toFixed(3)).join()).join(' ')).join('|') + '|' + max; const s = k in kept ? kept[k] : makeSkeleton(rs, max) || null; used[k] = s; return s; };
const makeSkeleton = (rs, max) => { let s; try { s = SkeletonBuilder.buildFromPolygon(rs.map(r => [...r, r[0]])); } catch { return; } if (!s?.vertices.length) return; const t = Math.max(...s.vertices.map(v => v[2])); return t > max || !(t > 0) ? undefined : { v: s.vertices.flatMap(v => v.map(r2)), p: s.polygons }; };
const measured = r => { // roof height above the ground from the 2.5 m surface model: [80th percentile, highest]
  const [a, b, c, d] = box(r), v = []; for (let z = b; z <= d; z += 1.25) for (let x = a; x <= c; x += 1.25) if (inside(x, z, r)) { const h = tall.nearest(x, z); if (h > 1.5) v.push(h); }
  v.sort((p, q) => p - q); return v.length > 3 ? [v[v.length * .7 | 0], v.at(-1)] : null;
};
const shapes = tag => osm.filter(e => e.tags?.[tag] && e.tags[tag] !== 'no').flatMap(e => e.type === 'way' ? [{ e, r: [open(lineOf(e))] }] : e.type === 'relation' && e.members ? rings(e.members, 'outer').map(o => ({ e, r: [o, ...rings(e.members, 'inner').filter(h => inside(h[0][0], h[0][1], o))] })) : []).filter(s => s.r[0].length > 2);
const CATHEDRAL = [5386197], SPECIAL = new Map([[178564573, 'xelmirez'], [206772, 'hostal'], [17048057, 'raxoi']]);
const outlines = shapes('building'), parts = shapes('building:part'), catRing = outlines.find(o => CATHEDRAL.includes(o.e.id)).r[0];
const mid = r => { const [a, b, c, d] = box(r); return [(a + c) / 2, (b + d) / 2]; };
const cathedral = parts.filter(p => { const [x, z] = mid(p.r[0]); return inside(x, z, catRing) || p.r[0].every(q => inside(q[0], q[1], catRing) || toLine(q[0], q[1], [...catRing, catRing[0]]) < 1.5); }), catIds = new Set(cathedral.map(p => p.e.id));
const buildings = [], stats = { measured: 0, tagged: 0, levels: 0, guessed: 0, roofs: 0 };
const old = (x, z) => x < 480 && x > -260 && z > -420 && z < 480; // the old town inside the line of its walls
const heightOf = (t, r) => {
  const m = measured(r), h = num(t.height), l = num(t['building:levels']);
  if (h && h > 2) { stats.tagged++; return h - (num(t['roof:height']) || 0); }
  if (m) { stats.measured++; return Math.max(2.6, m[0] - .4); }
  if (l) { stats.levels++; return l * 3.1 + .4; }
  stats.guessed++; return /shed|garage|roof|hut|granary/.test(t.building || '') ? 2.8 : 6.5;
};
const add = (s, extra = {}) => {
  const t = s.e.tags, r = s.r.map((q, i) => wind(tidy(q), i === 0)).filter((q, i) => q.length > 2 && Math.abs(area(q)) > (i ? 6 : 4)); if (!r.length) return;
  const [x, z] = mid(r[0]), d = Math.min(...r[0].map(p => distRoute(p[0], p[1]))); if (d > 1250 || x < B.x0 + 20 || x > B.x1 - 20 || z < B.z0 + 20 || z > B.z1 - 20) return;
  const base = Math.min(...r[0].map(p => ground(p[0], p[1]))), high = Math.max(...r[0].map(p => ground(p[0], p[1]))); let h = t.shelter_type === 'public_transport' ? 2.6 : heightOf(t, r[0]);
  const kind = t.building || t['building:part'], sacred = /church|cathedral|chapel|monastery|convent/.test(kind) || t.amenity === 'place_of_worship', flatRoof = t['roof:shape'] === 'flat' || t.shelter_type === 'public_transport' || /garage|garages|industrial|supermarket|retail|parking|school|sports|transportation/.test(kind) && !old(x, z);
  h = Math.min(h, 60); const roof = !flatRoof && h < 32 && d < 900 && kind !== 'roof' ? skeleton(r, old(x, z) ? 26 : 13) : null; if (roof) stats.roofs++;
  buildings.push({ id: s.e.id, r: r.map(flat), y: r1(base), h: r1(h + (high - base) * .5), d: Math.round(d), k: t.shelter_type === 'public_transport' ? 'shelter' : t.barn === 'horreo' ? 'horreo' : sacred ? 'church' : /shed|garage|hut|granary|roof|greenhouse/.test(kind) ? kind === 'granary' ? 'horreo' : kind === 'roof' ? 'canopy' : 'shed' : old(x, z) ? 'old' : /industrial|warehouse|retail|supermarket|commercial|office|school|university|hospital|sports/.test(kind) ? 'big' : h > 14.5 ? 'block' : 'house', ...(num(t['building:levels']) && { l: num(t['building:levels']) }), ...(t.name && { n: t.name }), ...(roof && { roof }), ...extra });
};
// Where a building is mapped in parts, the parts stand in for its outline.
const partGrid = new Map(); for (const p of parts) { if (catIds.has(p.e.id)) continue; const [x, z] = mid(p.r[0]), k = Math.round(x / 60) + ',' + Math.round(z / 60); (partGrid.get(k) || partGrid.set(k, []).get(k)).push(p); }
// The convents of Belvís and Bonaval are mapped as one outline with one height. The surface survey shows ranges of different heights; each becomes a building with its own eaves (metres above sea level).
const CHURCH = outlines.find(o => o.e.id === 86259936)?.r[0] || [];
const WHOLE = [1398830, 207169, 86259936], RANGES = [
  [13988311, 287.5, [[521.6, -232.41], [522.39, -279.15], [580.19, -278.68], [580.15, -265.94], [583.95, -265.92], [583.73, -231.23], [588.33, -230.44], [587.61, -226.19], [580.1, -227.94], [580.01, -227.69], [551.74, -231.81], [551.87, -233.19], [546.16, -234.01], [545.95, -232.45], [534.81, -232.47]], [[541.19, -237.83], [565.5, -236.07], [565.8, -260.47], [541.18, -260.49]]], // Bonaval: cloister
  [13988312, 285.7, [[534.81, -232.47], [545.95, -232.45], [545.47, -228.49], [546.47, -228.44], [543.27, -213.23], [553.16, -211.5], [551.65, -202.46], [549.07, -202.88], [541.78, -165.73], [522.46, -169.26], [526.62, -193.15], [530.64, -212.95]]], // long south range
  [13988313, 290.8, CHURCH],
  [13988308, 264.8, [[661.1, 229.24], [668.49, 230.28], [668.35, 237.5], [660.5, 237.5]]], // low house against the north side of the church
  [13988309, 266.9, [[660.5, 237.5], [668.35, 237.5], [668.19, 245.65], [667.6, 245.65], [658.97, 245.94], [659.89, 245.88]]],
  [13988301, 275.8, [[658.97, 245.94], [667.6, 245.65], [667.87, 254], [659.18, 254.2]]], // crossing of the church
  [13988302, 272.5, [[659.18, 254.2], [667.87, 254], [668.04, 258.96], [668.4, 270.2], [660.59, 270.42], [660.49, 268.76], [658.69, 268.77], [658.66, 265.21], [659.46, 265.2]]], // nave
  [13988303, 274.5, [[668.04, 258.96], [672.19, 259.12], [672.16, 255.47], [689.68, 254.94], [689.9, 277.2], [672.55, 277.93], [668.6, 278.1], [668.4, 270.2]], [[673.62, 267.7], [673.73, 272.18], [683.27, 271.96], [683.16, 267.46]]],
  [13988304, 281, [[689.68, 254.94], [689.7, 253.72], [694.58, 253.61], [694.53, 248.7], [708.37, 248.15], [708.56, 253.06], [720.62, 252.57], [721.35, 272.5], [689.85, 273.6]]],
  [13988305, 270.6, [[648.93, 270.63], [660.59, 270.42], [668.4, 270.2], [668.6, 278.1], [672.55, 277.93], [673.73, 308.51], [647.75, 309]], [[665.71, 300.76], [665.65, 295.1], [659.65, 295.17], [659.71, 300.81]]],
  [13988306, 271, [[647.75, 309], [673.73, 308.51], [696.5, 307.64], [702.8, 306.7], [703.06, 321.17], [674.46, 322.16], [674.15, 323.83], [647.33, 320.55]]],
  [13988307, 274, [[689.85, 273.6], [721.35, 272.5], [722.22, 296.15], [724.09, 296.08], [724.19, 297.84], [727.7, 297.73], [728.19, 311.39], [722.77, 311.52], [722.4, 302.26], [714.1, 302.26], [715.18, 327.51], [702.62, 326.55], [703.06, 321.17], [702.8, 306.7], [700.68, 306.81], [699.52, 276.88], [689.9, 277.2]]]];
for (const [id, eave, ...r] of RANGES) { const n = buildings.length; add({ e: { id, tags: { building: 'convent', name: id > 13988310 ? 'San Domingos de Bonaval' : 'Convento de Belvís' } }, r }); if (buildings.length > n) { const b = buildings.at(-1); b.h = r1(eave - b.y); } }
for (const o of outlines) {
  if (WHOLE.includes(o.e.id)) continue;
  if (CATHEDRAL.includes(o.e.id) || o.e.tags.location === 'underground') continue; const own = SPECIAL.get(o.e.id); if (own) { add(o, { own }); continue; }
  const [a, b, c, d] = box(o.r[0]), mine = []; for (let i = Math.round(a / 60) - 1; i <= Math.round(c / 60) + 1; i++) for (let j = Math.round(b / 60) - 1; j <= Math.round(d / 60) + 1; j++) for (const p of partGrid.get(i + ',' + j) || []) { const [x, z] = mid(p.r[0]); if (inside(x, z, o.r[0]) && !num(p.e.tags.min_height) && !num(p.e.tags['building:min_level'])) mine.push(p); }
  if (mine.length > 1 && mine.reduce((s, p) => s + Math.abs(area(p.r[0])), 0) > Math.abs(area(o.r[0])) * .75) for (const p of mine) add({ e: { id: p.e.id, tags: { ...o.e.tags, height: undefined, 'building:levels': undefined, ...p.e.tags, building: o.e.tags.building } }, r: p.r }); else add(o);
}

// ---- streets, surfaces, barriers and objects
const WIDTH = { trunk: 11, trunk_link: 6, primary: 11, primary_link: 6, secondary: 9, tertiary: 7.5, unclassified: 6, residential: 6, living_street: 5, service: 4, pedestrian: 5, footway: 2.2, cycleway: 2.4, path: 1.8, track: 3, steps: 2.4, busway: 6 };
const roads = [], areas = [], barriers = [];
for (const e of osm) {
  const t = e.tags; if (!t || e.type === 'node') continue;
  if (e.type === 'way') {
    const g = lineOf(e); if (g.length < 2 || Math.min(...g.map(p => distRoute(p[0], p[1]))) > 700) continue; const closed = g.length > 3 && Math.hypot(g[0][0] - g.at(-1)[0], g[0][1] - g.at(-1)[1]) < .05;
    if (t.highway && WIDTH[t.highway] && t.tunnel !== 'yes' && !(closed && t.area === 'yes')) roads.push({ id: e.id, k: t.highway, w: Math.min(16, num(t.width) || (num(t.lanes) ? num(t.lanes) * 3.1 + 1 : WIDTH[t.highway])), s: t.surface || '', n: t.name || '', p: flat(g), ...(t.bridge && { b: 1 }), ...(t.sidewalk && !/no|none|separate/.test(t.sidewalk) && { sw: 1 }) });
    if (/^(wall|fence|hedge|retaining_wall|city_wall)$/.test(t.barrier || '')) barriers.push({ k: t.barrier, h: num(t.height) || { wall: 1.9, fence: 1.3, hedge: 1.6, retaining_wall: 1.8, city_wall: 4 }[t.barrier], p: flat(g) });
  }
  const kind = t.highway === 'pedestrian' || t['area:highway'] ? 'square' : /grass|meadow|village_green|recreation_ground|cemetery/.test(t.landuse || '') || /garden|park|pitch|playground/.test(t.leisure || '') || t.natural === 'grassland' ? 'grass' : t.landuse === 'forest' || /^(wood|scrub)$/.test(t.natural || '') ? 'wood' : t.landuse === 'farmland' || t.landuse === 'orchard' ? 'field' : t.amenity === 'parking' ? 'parking' : t.natural === 'water' || t.amenity === 'fountain' ? 'water' : null;
  if (!kind) continue; if (kind === 'square' && e.type === 'way' && t.area !== 'yes' && !t['area:highway']) continue;
  const rs = e.type === 'way' ? [[open(lineOf(e))]] : e.members ? rings(e.members, 'outer').map(o => [o, ...rings(e.members, 'inner').filter(h => inside(h[0][0], h[0][1], o))]) : [];
  for (const r of rs) if (r[0].length > 2 && Math.min(...r[0].map(p => distRoute(p[0], p[1]))) < 700) areas.push({ k: kind, s: t.surface || '', n: t.name || '', r: r.map(flat), a: Math.round(Math.abs(area(r[0]))) });
}
areas.sort((a, b) => b.a - a.a);
const points = {}; const KEEP = [['bench', t => t.amenity === 'bench'], ['lamp', t => t.highway === 'street_lamp'], ['crossing', t => t.highway === 'crossing'], ['bin', t => t.amenity === 'waste_basket'], ['bollard', t => t.barrier === 'bollard'], ['tap', t => t.amenity === 'drinking_water' || t.amenity === 'fountain'], ['cross', t => t.historic === 'wayside_cross'], ['statue', t => (t.tourism === 'artwork' && t.artwork_type !== 'architecture') || t.historic === 'memorial'], ['cafe', t => /^(cafe|bar|pub|restaurant)$/.test(t.amenity || '')], ['shop', t => !!t.shop || t.amenity === 'pharmacy']];
for (const e of osm) if (e.tags && (e.type === 'node' || e.tags.amenity === 'fountain')) { const p = e.type === 'node' ? project(e) : e.geometry ? mid(lineOf(e)) : null; if (!p || distRoute(p[0], p[1]) > 450) continue; for (const [k, f] of KEEP) if (f(e.tags)) { (points[k] ||= []).push([r1(p[0]), r1(p[1]), ...(e.tags.name ? [e.tags.name] : [])]); break; } }

// ---- trees: mapped ones, and one per crown top in the vegetation heights
const boxes = new Map(); buildings.forEach((b, i) => { const r = []; for (let k = 0; k < b.r[0].length; k += 2) r.push([b.r[0][k], b.r[0][k + 1]]); const [x0, z0, x1, z1] = box(r); for (let x = Math.floor(x0 / 30); x <= x1 / 30; x++) for (let z = Math.floor(z0 / 30); z <= z1 / 30; z++) { const k = x + ',' + z; (boxes.get(k) || boxes.set(k, []).get(k)).push(r); } });
const blocked = (x, z) => (boxes.get(Math.floor(x / 30) + ',' + Math.floor(z / 30)) || []).some(r => inside(x, z, r));
const roadGrid = new Map(); for (const r of roads) for (let i = 2; i < r.p.length; i += 2) { const a = [r.p[i - 2], r.p[i - 1]], b = [r.p[i], r.p[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 15) + 1, seen = new Set(); for (let q = 0; q <= n; q++) { const k = Math.floor((a[0] + (b[0] - a[0]) * q / n) / 30) + ',' + Math.floor((a[1] + (b[1] - a[1]) * q / n) / 30); if (!seen.has(k)) { seen.add(k); (roadGrid.get(k) || roadGrid.set(k, []).get(k)).push([a, b, r.w]); } } }
const onRoad = (x, z, m = .8) => { const X = Math.floor(x / 30), Z = Math.floor(z / 30); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [a, b, w] of roadGrid.get((X + i) + ',' + (Z + j)) || []) if (segment(x, z, a, b)[0] < w / 2 + m) return true; return false; };
const trees = [], treeGrid = new Map(), room = (x, z, r) => { const X = Math.floor(x / 8), Z = Math.floor(z / 8); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const t of treeGrid.get((X + i) + ',' + (Z + j)) || []) if (Math.hypot(t[0] - x, t[1] - z) < r) return false; return true; };
const plant = (x, z, h, m) => { const t = [r1(x), r1(z), r1(h), m]; trees.push(t); const k = Math.floor(x / 8) + ',' + Math.floor(z / 8); (treeGrid.get(k) || treeGrid.set(k, []).get(k)).push(t); };
const LEAF = t => /Platanus/.test(t.genus || t.species || '') ? 1 : /needle/.test(t.leaf_type || '') ? 2 : /Eucalyptus/.test(t.genus || t.species || '') ? 3 : 0;
for (const e of osm) if (e.type === 'node' && e.tags?.natural === 'tree') { const [x, z] = project(e); if (distRoute(x, z) < 600 && !blocked(x, z)) plant(x, z, Math.max(4, Math.min(24, green.nearest(x, z) || 7)), LEAF(e.tags)); }
const mapped = trees.length;
for (let z = B.z0 + 30; z < B.z1 - 30; z += 3) for (let x = B.x0 + 30; x < B.x1 - 30; x += 3) { const d = distRoute(x, z); if (d > 620) continue; const h = green.nearest(x, z); if (h < 5) continue; let top = true; for (const [i, j] of [[3, 0], [-3, 0], [0, 3], [0, -3]]) if (green.nearest(x + i, z + j) > h) top = false; if (!top || !room(x, z, d < 200 ? 4.2 : 6.5) || blocked(x, z) || onRoad(x, z)) continue; plant(x, z, Math.min(30, h), h > 17 && x > 1500 ? 3 : 0); }

// ---- output
fs.mkdirSync(new URL('.', CACHE), { recursive: true }); fs.writeFileSync(CACHE, JSON.stringify(used));
const cat = cathedral.map(p => ({ id: p.e.id, r: flat(wind(tidy(p.r[0]), true)), h: num(p.e.tags.height) ?? (num(p.e.tags['building:levels']) || 3) * 4, m: num(p.e.tags.min_height) || 0, rh: num(p.e.tags['roof:height']) || 0, rs: p.e.tags['roof:shape'] || 'flat', tiles: /tile/.test(p.e.tags['roof:material'] || '') }));
let L = 0; const way = route.map((p, i) => { if (i) L += Math.hypot(p[0] - route[i - 1][0], p[1] - route[i - 1][1]); return [r2(p[0]), r2(p[1]), r1(L)]; });
fs.writeFileSync(OUT('terrain.bin'), Buffer.from(Int16Array.from(H, v => Math.round((v - 250) * 100)).buffer));
fs.writeFileSync(OUT('world.json'), JSON.stringify({ bounds: B, terrain: { nx, nz, step: STEP, zero: 250 }, route: way, buildings, cathedral: cat, roads, areas, barriers, points, mapped, trees }));
console.log({ route: L.toFixed(0) + ' m', buildings: buildings.length, near: buildings.filter(b => b.d < 60).length, ...stats, cathedral: cat.length, roads: roads.length, areas: areas.length, barriers: barriers.length, trees: trees.length, mapped, MB: (fs.statSync(OUT('world.json')).size / 1e6).toFixed(1), square: ground(0, 0).toFixed(1), gozo: ground(route[0][0], route[0][1]).toFixed(1) }, Object.fromEntries(Object.entries(points).map(([k, v]) => [k, v.length])));
