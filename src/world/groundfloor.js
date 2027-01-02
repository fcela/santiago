// Ground floors read opening by opening, for houses whose floors above are already described in fronts.js. A row is
//   [id, x, z, length, height, openings, settings]: x, z middle of the front, openings as in terrace.js.
// Settings: m 'p' or 's' for plaster or granite above if it differs from fronts.js, c colour of the granite, p colour of the plaster, l colour of a plastered ground floor, k 'rubble' for rough stone, base [height, colour, material] of a painted foot, h height of the eaves above the street, f colour of the frames, U floors in the format of terrace.js, at positions of their windows,
// B floors with a balcony over the whole front, a coloured strips, w awnings, n signs, t colour of painted bands round the openings, y galleries, apron granite panels below the windows, arch [position, half width, height of the foot of the arch] of round-headed doorways.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { FRONTS } from './fronts.js';
import { railing } from './houses.js';
import { rowsOf, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#e9e8e3', FRAME = { w: WHITE, g: '#28472f', k: '#2b3336', b: '#1f3f50', r: '#6a3a24' }, IRON = lin('#26292b', .2);
export function groundFloors(ROWS, STONE, PLASTER = '#e2dfd6') {
  const T = {}, long = [], arches = [];
  for (const [id, x, z, L, g, G, o = {}] of ROWS) {
    const [m0, up, e = 'w'] = (FRONTS[id] || 'p w').split(' '), m = o.m || m0[0], n = Math.max(1, Math.round((L - .3) / 1.95)), y = [], look = [...up.split('/')[0]], q = T[id]?.length || 0, stone = o.c || STONE;
    const U = o.U || look.map((k, i) => { if (k === 'B') long.push([id, q, i, look.length, g]); if (k === 'g') { y.push([.02, .98, i, i, WHITE, .6]); return '0'; } return k === 'm' ? (n > 2 ? 'wbw:1' : 'bw:1') : ({ w: 'w', b: 'b' }[k] || 'r') + n + ':1'; });
    for (const i of o.B || []) long.push([id, q, i, U.length, g]); for (const a of o.arch || []) arches.push([id, q, ...a]);
    const s = { g, gm: o.l ? 'plaster' : o.k || 'ashlar', gc: o.l || stone, m: m === 's' ? o.k || 'ashlar' : 'plaster', G, U, y, t: 's', s: 1, f: o.f || FRAME[e[0]] || WHITE }; if (o.base) s.p = o.base; for (const k of ['a', 'w', 'n', 'at', 'y', 'apron', 't', 'ds', 'np']) if (o[k]) s[k] = o[k];
    (T[id] ||= []).push([x, z, o.h || 0, m === 's' ? stone : o.p || m0.slice(1) || PLASTER, s]);
  }
  return { T, long, arches };
}
export function drawGroundFloors(B, K, W, c, { T, long, arches }) {
  terrace(B, K, W, c, T);
  const at = (id, q) => { const b = W.buildings.find(b => b.id === id), [p, r] = rowsOf(b, T)[q].e, y = Math.min(W.ground(...p), W.ground(...r)), f = Frame.wall(B, ...p, ...r, y); return [f, f.length, b.y + b.h - y, Math.abs(W.ground(...p) - W.ground(...r))]; };
  for (const [id, q, i, n, g] of long) { const [f, L, H, d] = at(id, q), v = d + g + i * (H - d - g) / n + .1; f.mould('trim', [[.44, -.2], [.55, -.13], [.6, -.1], [.6, 0], [0, 0]], .15, L - .15, v, c); f.B.quad('trim', f.p(.15, v - .2, 0), f.p(L - .15, v - .2, 0), f.p(L - .15, v - .2, .44), f.p(.15, v - .2, .44), 0, 0, L, .44, c); railing(f, .2, L - .2, v, .02, .53, .98, IRON); }
  // Round-headed doorways: moulded arch and fanlight over the door
  K.c = c; for (const [id, q, p, R, v] of arches) { const [f, L] = at(id, q), m = p * L, o = f.p(m, 0, .5), y = Math.max(0, W.ground(o[0], o[2]) - f.o[1]) + v, N = 10, P = Array.from({ length: N + 1 }, (_, i) => [m - Math.cos(Math.PI * i / N) * R, y + Math.sin(Math.PI * i / N) * R * .75]); B.poly('paint', P.map(([a, b]) => f.p(a, b, .035)), P, lin('#2a2d2e'), f.n); for (let i = 0; i < N; i++) { K.rod(f, [...P[i], .04], [...P[i + 1], .04], .07, 'trim', 5); if (i) K.rod(f, [m, y, .045], [...P[i], .045], .012, 'iron', 4); } f.box('trim', m - R - .05, y - .05, 0, m + R + .05, y + .02, .06, c, ''); }
}
