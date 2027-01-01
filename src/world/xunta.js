// Administrative buildings of the Xunta de Galicia in San Caetano: three long wings of three storeys with stone corners, round-arched windows on the first floor, groups of arched or square windows under a corbelled cornice, low tiled roofs, and the railings towards the street.
// From drives of 2016, 2025 and 2026 on Mapillary, which show the street side between the trees; the outline is that of the map. Estimated: the walls round the inner courts, drawn like the street side.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { arc, H } from './chapels.js';
import { door, random, sash, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, IDS = [1290049908, 131137177, 1290049907], EAVE = 14.2, LINES = [4.9, 9.6], RAIL = [[838.5, -853], [828, -865], [826, -881], [966, -1064], [974.5, -1067.5]];
const edges = b => { const r = b.r[0], n = r.length, o = []; let s = 0; for (let i = 0; i < n; i += 2) s += r[i] * r[(i + 3) % n] - r[(i + 2) % n] * r[i + 1]; for (let i = 0; i < n; i += 2) { const p = [r[i], r[i + 1]], q = [r[(i + 2) % n], r[(i + 3) % n]]; o.push(s > 0 ? [q, p] : [p, q]); } return o; };
export function planXunta(W) {
  for (const b of W.buildings) if (IDS.includes(b.id)) { b.h = EAVE; b.fit = b.done = 1; b.skip = () => true; b.tint = { c: '#d3ccba', m: 'plaster' }; }
  const own = W.buildings.filter(b => IDS.includes(b.id)); W.trees = W.trees.filter(([x, z]) => !own.some(b => Math.abs(b.r[0][0] - x) < 90 && Math.abs(b.r[0][1] - z) < 90 && (() => { let c = false; const r = b.r[0]; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < (r[j] - r[i]) * (z - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; })()));
  for (let i = 1; i < RAIL.length; i++) { const [a, b] = [RAIL[i - 1], RAIL[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 0; s < L; s += .5) W.disc(a[0] + (b[0] - a[0]) * s / L, a[1] + (b[1] - a[1]) * s / L, .3); }
}
export function xunta(B, K, W, c0) {
  const WALL = lin('#d3ccba', .2), STONE = lin('#aba08a', .15), FRAME = lin('#e8e6df'), WOOD = lin('#3a2c22'), IRON = lin('#25282a'), R = random(1290);
  for (const id of IDS) { const b = W.buildings.find(b => b.id === id); if (!b) continue;
    for (const [p, q] of edges(b)) { const f = Frame.wall(B, ...p, ...q, b.y), L = f.length; if (L < .3) continue; const street = f.n[0] * -.79 + f.n[2] * -.61 > .7, n = L < 2.4 ? 0 : Math.max(1, Math.round((L - 1.4) / 2.35)), P = (L - 1.2) / Math.max(1, n), at = i => .6 + P * (i + .5), ends = L < 11, holes = [];
      const gate = street && L > 15.8 && L < 16.5 ? Math.floor(n / 2) : -1;
      for (let i = 0; i < n; i++) { const u = at(i); holes.push(i === gate ? H(u, .5, 1.7, 3.4) : H(u, 1.5, 1.15, 2.1), H(u, 5.9, 1.2, 2.6, .6), ends ? H(u, 10.5, 1.15, 2.3, .575) : H(u, 10.5, 1.45, 2.2)); }
      wall(f, 'plaster', 0, L, -1.2, EAVE, holes, WALL, { depth: .32 });
      holes.forEach((h, k) => { const m = h.u + h.w / 2; if (h.w > 1.6) { door(f, h, WOOD, R); f.box('trim', h.u - .5, .3, 0, h.u, 4.1, .18, STONE, ''); f.box('trim', h.u + h.w, .3, 0, h.u + h.w + .5, 4.1, .18, STONE, ''); f.box('trim', h.u - .65, 4.1, 0, h.u + h.w + .65, 4.45, .35, STONE, ''); return; } sash(f, h, FRAME, R, { back: .22 }); const w = .2, sp = h.v + h.h - (h.arch ? h.w / 2 : 0); f.box('trim', h.u - w, h.v, -.02, h.u, sp, .05, STONE, 'btd'); f.box('trim', h.u + h.w, h.v, -.02, h.u + h.w + w, sp, .05, STONE, 'btd'); f.box('trim', h.u - w - .05, h.v - .16, -.02, h.u + h.w + w + .05, h.v, .12, STONE, ''); if (h.arch) arc(K, f, m, sp, h.w / 2 + w / 2, .02, w / 2, 12); else f.box('trim', h.u - w, sp, -.02, h.u + h.w + w, sp + .24, .05, STONE, ''); });
      f.box('ashlar', -.04, -1.2, 0, L + .04, .9, .08, STONE, ''); for (const v of LINES) f.box('trim', -.06, v, 0, L + .06, v + .26, .14, STONE, '');
      // Toothed corner stones
      if (L > 4) for (const e of [0, 1]) for (let v = .9, i = 0; v < EAVE - .9; v += .42, i++) { const w = i % 2 ? .45 : .75; f.box('ashlar', e ? L - w : 0, v, 0, e ? L + .03 : w, v + .4, .05, STONE, ''); }
      // Cornice on corbels
      f.box('trim', -.05, EAVE - .95, 0, L + .05, EAVE - .78, .12, STONE, ''); for (let u = .3; u < L; u += .62) f.box('trim', u - .11, EAVE - .6, 0, u + .11, EAVE - .22, .42, STONE, ''); f.box('trim', -.5, EAVE - .22, -.1, L + .5, EAVE + .02, .55, STONE, ''); } }
  // Railings between stone posts on a low wall
  for (let i = 1; i < RAIL.length; i++) { const [a, b] = [RAIL[i - 1], RAIL[i]], T = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(T / 4.5); for (let k = 0; k < m; k++) { const P = q => [a[0] + (b[0] - a[0]) * q / m, a[1] + (b[1] - a[1]) * q / m], p = P(k), q = P(k + 1), y = Math.max(W.ground(...p), W.ground(...q)), f = Frame.wall(B, ...q, ...p, y), L = f.length; f.box('fine', 0, -.6, -.16, L, .55, .16, STONE, ''); f.box('trim', -.19, -.6, -.19, .19, 2.25, .19, STONE, ''); f.box('trim', -.24, 2.25, -.24, .24, 2.4, .24, STONE, ''); for (const v of [.7, 1.95]) f.box('iron', .19, v, -.02, L - .19, v + .05, .02, IRON, ''); for (let u = .32; u < L - .2; u += .14) f.box('bars', u - .011, .55, -.011, u + .011, 2.15, .011, IRON, ''); } }
}
