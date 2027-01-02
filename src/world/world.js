// The map data and questions about it: ground height, obstacles, place on the route.
import { cutClara } from './santaclara.js';
import { cutConde } from './rowconde.js';
import * as THREE from 'three/webgpu';
import { FRONTS, HOMES } from './fronts.js';
import { cutPombal } from './pombal.js';
import { cutRaxoi } from './raxoi.js';
import { cutPavillon } from './pavillon.js';
import { cutLazaro } from './lazaro.js';
import { cutEnsinanza } from './ensinanza.js';
const CELLS = 2; // obstacle cells per metre
export class World {
  static async load() {
    const [d, t, s, city] = await Promise.all([fetch('./world.json').then(r => r.json()), fetch('./terrain.bin').then(r => r.arrayBuffer()), fetch('./skyvis.bin').then(r => r.arrayBuffer()), fetch('./city.json').then(r => r.json())]);
    return new World(d, new Int16Array(t), new Uint8Array(s), city);
  }
  constructor(d, t, sky, city) {
    Object.assign(this, d); this.city = city; const T = this.terrain; this.heights = Float32Array.from(t, v => v / 100 + T.zero); this.sky = sky;
    this.width = this.bounds.x1 - this.bounds.x0; this.depth = this.bounds.z1 - this.bounds.z0;
    this.solid = new Uint8Array(this.width * CELLS * this.depth * CELLS); this.floors = []; this.cuts = []; this.reroute(); this.lines(city.ways); this.use('main'); this.both = true;
    for (const b of d.buildings) { const t = FRONTS[b.id]; if (!t) continue; const [m, u, e = 'w', n] = t.split(' '), f = e[0], [up, side] = u.replace(/[0A]/, '').split('/'); b.look = { m, up, side, f, arcade: u[0] === 'A', home: HOMES.has(b.id), bays: +n || 0, even: e[1] === 'e' ? 1 : 0, round: e[1] === 'c' ? 1 : 0 }; if (b.k === 'block' || m[0] === '#') b.k = m[0] === '#' ? 'block' : 'house'; }
    // Eaves measured by the city; a front read from a photograph keeps room for its storeys
    for (const b of d.buildings) { const e = city.eaves[b.id]; if (!e) continue; const n = b.look?.up.length ?? 0; b.tall = b.h; if (!b.look) b.h = Math.max(2.6, e); else if (b.k === 'block') b.h = Math.max(e, 3 + n * 2.7); else b.eave = e; }
    d.barriers.push(...city.mure.map(([h, ...p]) => ({ k: 'wall', h, p })), ...city.rail.map(([h, ...p]) => ({ k: 'fence', h, p })));
    // A tree in every surveyed tree pit that has none nearby
    for (const [x, z] of city.pit) if (!d.trees.some(t => Math.abs(t[0] - x) < 4 && Math.abs(t[1] - z) < 4)) d.trees.push([x, z, 5, 0]);
    for (const b of d.buildings) if (b.k !== 'canopy') this.fill(b.r[0], 1);
    for (const b of d.buildings) if (b.k !== 'canopy') for (const h of b.r.slice(1)) this.fill(h, 0);
    this.ways = new Map(); for (const r of d.roads) if (!/path|track/.test(r.k)) for (let i = 2; i < r.p.length; i += 2) { const s = [r.p[i - 2], r.p[i - 1], r.p[i], r.p[i + 1], r.w, r.k, r.s]; for (const k of this.cellsOf(s)) (this.ways.get(k) || this.ways.set(k, []).get(k)).push(s); }
    this.streets = new Map();
    for (const r of d.roads) if (r.n) for (let i = 2; i < r.p.length; i += 2) { const s = [r.p[i - 2], r.p[i - 1], r.p[i], r.p[i + 1], r.n]; for (const k of this.cellsOf(s)) (this.streets.get(k) || this.streets.set(k, []).get(k)).push(s); }
    cutPombal(this); cutEnsinanza(this); cutRaxoi(this); cutPavillon(this); cutLazaro(this); cutConde(this); cutClara(this);
  }
  // Share of the sky seen from the ground here, 0 to 1
  openness(x, z) { const n = Math.round(this.width / 2), i = Math.floor((x - this.bounds.x0) / 2), j = Math.floor((z - this.bounds.z0) / 2); return i < 0 || j < 0 || i >= n || z > this.bounds.z1 ? 1 : (this.sky[(j * n + i) * 2] ?? 255) / 255; }
  // Moves the route off two walls it touches on the map, a house in San Lázaro and the side of the Arco do Pazo, and between the two posts before the Arco do Pazo.
  reroute() {
    let R = this.route.map(p => p.slice()); for (const [x, z, X, Z] of [[2005.3, -696.9, 2005.3, -698.4], [2001, -698, 2001, -699.4], [1998, -696.2, 1998, -698.6], [79.8, -54, 80.1, -53.15]]) { const p = R.reduce((a, b) => Math.hypot(b[0] - x, b[1] - z) < Math.hypot(a[0] - x, a[1] - z) ? b : a); p[0] = X; p[1] = Z; }
    const i = R.findIndex(p => p[2] > 4880), j = R.findIndex(p => p[2] > 4911); R = [...R.slice(0, i), [50, -42.3, 0], [48.1, -41.6, 0], [24.3, -38.2, 0], ...R.slice(j)]; for (let k = 1; k < R.length; k++) R[k][2] = R[k - 1][2] + Math.hypot(R[k][0] - R[k - 1][0], R[k][1] - R[k - 1][1]); this.route = R;
  }
  // Two lines to walk: `main`, the French Way of OpenStreetMap, and `official`, which takes the streets of the city's outline in two stretches.
  lines(ways) {
    const M = this.route, near = q => M.reduce((a, p, i) => Math.hypot(p[0] - q[0], p[1] - q[1]) < Math.hypot(M[a][0] - q[0], M[a][1] - q[1]) ? i : a, 0); let R = [], from = 0; this.bends = [];
    for (const [, , l] of ways) { const i = near(l[0]), j = near(l.at(-1)); R.push(...M.slice(from, i)); const a = R.length; R.push(...l.map(p => [p[0], p[1], 0])); this.bends.push([M[i][2], M[j][2], a, R.length - 1]); from = j + 1; } R.push(...M.slice(from));
    // Where a stretch joins the French Way a few metres beside it, the line would go out and back over the same ground: those two points are left out
    for (let i = R.length - 2; i > 0; i--) if (Math.hypot(R[i - 1][0] - R[i + 1][0], R[i - 1][1] - R[i + 1][1]) < .5) { R.splice(i, 2); for (const b of this.bends) for (const k of [2, 3]) if (b[k] > i) b[k] -= 2; else if (b[k] === i) b[k]--; }
    R = R.map(p => p.slice()); for (let k = 0; k < R.length; k++) R[k][2] = k ? R[k - 1][2] + Math.hypot(R[k][0] - R[k - 1][0], R[k][1] - R[k - 1][1]) : 0;
    for (const b of this.bends) { b[2] = R[b[2]][2]; b[3] = R[b[3]][2]; } this.routes = { main: M, official: R };
  }
  use(k) { this.line = k; this.route = this.routes[k]; this.length = this.route.at(-1)[2]; }
  // Metres along the line in use for metres along `main`, and back. Inside a stretch where the two differ the position is proportional.
  from(s, back = false) { if (this.line === 'main') return s; let a = 0, b = 0; for (const [m0, m1, o0, o1] of this.bends) { const [p, q, P, Q] = back ? [o0, o1, m0, m1] : [m0, m1, o0, o1]; if (s < p) break; if (s <= q) return P + (s - p) / (q - p) * (Q - P); a = q; b = Q; } return s - a + b; }
  *cellsOf([ax, az, bx, bz]) { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 20) + 1, seen = new Set(); for (let i = 0; i <= n; i++) { const k = Math.floor((ax + (bx - ax) * i / n) / 40) + ',' + Math.floor((az + (bz - az) * i / n) / 40); if (!seen.has(k)) { seen.add(k); yield k; } } }
  // Ground without raised floors: the 5 m grid, corrected by the exact profile of each street in `cuts`: { b box, f (x, z, height) => height }.
  ground(x, z) { let h = this.survey(x, z); for (const { b, f } of this.cuts) if (x > b[0] && x < b[2] && z > b[1] && z < b[3]) h = f(x, z, h); return h; }
  // Surface of the ground mesh: as `ground`, but where a cut has a second profile `m` (a road below a bridge) that one. The bridges themselves are listed in `decks`, each a rectangle x0, z0, x1, z1 and, for a bridge that runs askew, a function that gives its north and south edge at x.
  bed(x, z) { let h = this.survey(x, z); for (const { b, f, m } of this.cuts) if (x > b[0] && x < b[2] && z > b[1] && z < b[3]) h = (m || f)(x, z, h); return h; }
  survey(x, z) {
    const T = this.terrain, B = this.bounds, u = Math.max(0, Math.min(T.nx - 1.001, (x - B.x0) / T.step)), v = Math.max(0, Math.min(T.nz - 1.001, (z - B.z0) / T.step)), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * T.nx + i, h = this.heights;
    return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + T.nx] * (1 - a) + h[k + T.nx + 1] * a) * b;
  }
  // Ground including stairs and terraces: functions (x, z) => height or null.
  height(x, z) { let y = this.ground(x, z); for (const f of this.floors) { const h = f(x, z); if (h !== null && h > y) y = h; } return y; }
  normal(x, z, e = 1.2) { return new THREE.Vector3(this.height(x - e, z) - this.height(x + e, z), 2 * e, this.height(x, z - e) - this.height(x, z + e)).normalize(); }
  cell(x, z) { const i = Math.floor((x - this.bounds.x0) * CELLS), j = Math.floor((z - this.bounds.z0) * CELLS), n = this.width * CELLS; return i < 0 || j < 0 || i >= n || j >= this.depth * CELLS ? -1 : j * n + i; }
  blocked(x, z) { const c = this.cell(x, z); return c < 0 || this.solid[c] > 0; }
  // Whether a body of radius r fits at (x, z).
  fits(x, z, r = .35) { if (this.blocked(x, z)) return false; for (let i = 0; i < 8; i++) if (this.blocked(x + Math.cos(i * .785) * r, z + Math.sin(i * .785) * r)) return false; return true; }
  fill(p, v) { // scan-line fill of a flat ring
    let z0 = 1e9, z1 = -1e9; for (let i = 1; i < p.length; i += 2) { z0 = Math.min(z0, p[i]); z1 = Math.max(z1, p[i]); }
    const B = this.bounds, n = this.width * CELLS;
    for (let j = Math.max(0, Math.floor((z0 - B.z0) * CELLS)); j <= Math.min(this.depth * CELLS - 1, (z1 - B.z0) * CELLS); j++) { const z = B.z0 + (j + .5) / CELLS, xs = []; for (let i = 0, k = p.length - 2; i < p.length; k = i, i += 2) if ((p[i + 1] > z) !== (p[k + 1] > z)) xs.push(p[i] + (z - p[i + 1]) * (p[k] - p[i]) / (p[k + 1] - p[i + 1])); xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) for (let c = Math.max(0, Math.ceil((xs[i] - B.x0) * CELLS - .5)); c < Math.min(n, (xs[i + 1] - B.x0) * CELLS - .5); c++) this.solid[j * n + c] = v; }
  }
  disc(x, z, r, v = 1) { for (let a = -r; a <= r; a += .4) for (let b = -r; b <= r; b += .4) if (a * a + b * b <= r * r) { const c = this.cell(x + a, z + b); if (c >= 0) this.solid[c] = v; } }
  // Nearest point of the route: { d distance to it, s metres walked, x, z, dir heading towards the cathedral }.
  // While the scenery is being built both lines count.
  onRoute(x, z) {
    if (this.both) { this.both = false; const now = this.line, a = this.onRoute(x, z); this.use(now === 'main' ? 'official' : 'main'); const b = this.onRoute(x, z); this.use(now); this.both = true; return b.d < a.d ? b : a; }
    let best = { d: 1e9 }; const R = this.route;
    for (let i = 1; i < R.length; i++) { const [ax, az, s] = R[i - 1], [bx, bz, e] = R[i], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(ax + dx * t - x, az + dz * t - z); if (d < best.d) best = { d, s: s + (e - s) * t, x: ax + dx * t, z: az + dz * t, dir: Math.atan2(dx, dz) }; }
    return best;
  }
  at(s) { const R = this.route; let i = 1; while (i < R.length - 1 && R[i][2] < s) i++; const [ax, az, a] = R[i - 1], [bx, bz, b] = R[i], t = Math.max(0, Math.min(1, (s - a) / (b - a || 1))); return { x: ax + (bx - ax) * t, z: az + (bz - az) * t, dir: Math.atan2(bx - ax, bz - az) }; }
  // Distance to the edge of the nearest street or footway.
  way(x, z, reach = 14) { let d = reach; const X = Math.floor(x / 40), Z = Math.floor(z / 40); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [ax, az, bx, bz, w] of this.ways.get((X + i) + ',' + (Z + j)) || []) { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); d = Math.min(d, Math.hypot(ax + dx * t - x, az + dz * t - z) - w / 2); } return d; }
  // Direction and width of the nearest carriageway or footway segment.
  lane(x, z, car = false) { let b = null, m = 14; const X = Math.floor(x / 40), Z = Math.floor(z / 40); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [ax, az, bx, bz, w, k, s] of this.ways.get((X + i) + ',' + (Z + j)) || []) { if (car && /foot|cycle|steps|pedestrian/.test(k)) continue; const dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz) || 1, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (l * l))), d = Math.hypot(ax + dx * t - x, az + dz * t - z); if (d < m) { m = d; b = { dx: dx / l, dz: dz / l, w, d, s }; } } return b; }
  street(x, z, reach = 28) { let d = reach, n = null; const X = Math.floor(x / 40), Z = Math.floor(z / 40); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [ax, az, bx, bz, name] of this.streets.get((X + i) + ',' + (Z + j)) || []) { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), q = Math.hypot(ax + dx * t - x, az + dz * t - z); if (q < d) { d = q; n = name; } } return n; }
}
