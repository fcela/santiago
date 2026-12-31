// Travesa de San Pedro and the upper stretch of Rúa do Medio beside it, from a drive in the rain of 11 September 2024 on Mapillary. The positions recorded with those pictures are 45 m too far west;
// the house of rough render at the corner, no. 5, and the house with two galleries at the lower end of the lane give the true ones. Rows as in groundfloor.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b, .3]; }, WHITE = '#e9e8e3', GREEN = '#1f3f30', BROWN = '#5a4332', RED = '#4c2521', STONE = '#a08d72', OLD = '#a29379', W = '#e4e2da', GREY = '#8a8d8f', PEBBLE = '#b9ae9f';
const white = { m: 'p', l: W, p: W }, GRAN = 'ashlar', edge = [0, .05, 0, 9.4, STONE, GRAN];
const F = groundFloors([
  // Corner of Rúa de San Pedro and Travesa de San Pedro, both sides of each house
  [97404760, 605.6, -80.3, 9.7, 3, `W.24:1.15${WHITE} d.52:1.1#a8443c D.82:1.1#8a8d8c`, { ...white, U: ['w3:1', 'r3:1'], B: [1], base: [.95, '#b7b2a4'], a: [[0, .06, 0, 9.4, OLD, GRAN]] }],
  [97404760, 610.2, -83.3, 7.6, 3, `D.83:1.15${GREEN}`, { m: 'p', l: '#ddd8ca', p: '#ddd8ca', U: ['w2:.95', 'w2:.95'], at: [[.42, .8], [.42, .8]], f: '#2f3a3c', a: [[0, 1, 2.95, 3.2, STONE, GRAN], edge] }],
  [97225180, 620.4, -80.9, 6.8, 3, `D.24:1.1#4a3a30 D.72:1.15#4a3a30`, { m: 'p', l: '#cfc6b4', p: '#cfc6b4', U: ['w2:1.05', 'w2:1.05'], at: [[.26, .72], [.26, .72]], base: [.7, STONE, GRAN] }],
  [97225180, 615.9, -84.7, 7.5, 3, `W.24:1 D.6:.95${BROWN} W.89:.9`, { ...white, U: ['w3:.95', 'w3:.95'], at: [[.24, .58, .86], [.24, .58, .86]], base: [.7, STONE, GRAN], a: [[0, 1, 2.95, 3.2, STONE, GRAN], [0, 1, 5.75, 5.95, STONE, GRAN]] }],
  // The lane: west side, then east side
  [97404876, 609.8, -90.2, 6.3, 2.9, `D.14:1${RED} D.46:1.05${RED} D.82:1.45${RED}`, { m: 'p', l: W, p: '#8f7f6c', U: ['w3:1.2'], at: [[.16, .46, .8]], base: [.6, STONE, GRAN] }],
  [97405037, 609.1, -99.5, 12.3, 2.6, `D.05:.8#3c4042 d.18:1.05#dcdcd8 B.36:.95`, { m: 'p', l: PEBBLE, p: '#d8d1c3', t: '#85898c', U: ['r3:.95'], at: [[.1, .3, .46]], a: [[.955, 1, 0, 6, GREY], [0, 1, 2.62, 2.85, GREY]] }],
  [97405037, 606, -105.9, 5.5, 2.6, `B.32:1.05 B.87:.95`, { m: 'p', l: PEBBLE, p: '#e2ded3', t: '#85898c', U: ['w2:.95'], at: [[.32, .87]], a: [[0, .1, 0, 6, GREY], [0, 1, 2.62, 2.85, GREY]] }],
  [97225193, 615.5, -93.1, 9.2, 3, `D.1:1.05${BROWN} D.34:1.05${BROWN} D.64:1${WHITE}`, { ...white, U: ['w3:1.05', 'w3:1.05'], at: [[.2, .48, .73], [.2, .48, .73]], apron: 1 }],
  // The house with two galleries that closes the view down the lane
  [1235861320, 615.7, -68.2, 3.3, 2.9, `D.5:1.25${GREEN}`, { ...white, U: ['r1:1.05', '0'], y: [[.12, .9, 1, 1, WHITE, .5]], base: [.45, STONE, GRAN], a: [[.04, .16, 0, 9.4, STONE, GRAN], [.92, 1, 0, 9.4, STONE, GRAN]] }],
  [97404826, 610.5, -69.6, 7.6, 2.9, `D.13:1.2${GREEN} W.48:2 G.84:1.5#c9c9c6`, { ...white, U: ['r3:1.05', '0'], at: [[.14, .48, .83], []], y: [[.03, .97, 1, 1, WHITE, .5]], base: [.45, STONE, GRAN] }],
  // South side of Rúa do Medio below the lane, from east to west
  [97405045, 601.4, -106.3, 3.6, 2.6, `D.27:.95#27473b B.75:.6`, { ...white, U: ['w1:.85'], at: [[.62]], f: BROWN }],
  // The same three houses towards Rúa de San Pedro, from the walk of 2017; openings from west to east
  [97405054, 581.7, -89.8, 5.2, 2.9, `D.28:1.1#4a4d4e W.74:.8`, { m: 's', c: '#8f826b', U: ['w1:1.15', 'b1:1.15'], at: [[.35], [.5]], f: WHITE, h: 7.4 }],
  [97404831, 587, -87, 6.8, 2.9, `D.3:1.1${GREEN} D.72:1.05${GREEN}`, { m: 's', c: '#97886e', U: ['w2:1.05', 'w2:1.05'], at: [[.3, .72], [.3, .72]], f: WHITE, h: 7.1 }],
  [97405057, 593.8, -83.9, 8, 3.1, `L.2:1.15 D.53:1.1#26352f L.84:1`, { ...white, U: ['r3:1.15', 'r3:1.1'], at: [[.2, .53, .85], [.2, .53, .85]], f: '#5d6266', base: [.7, STONE, GRAN], a: [[0, .04, 0, 9.9, STONE, GRAN], [.96, 1, 0, 9.9, STONE, GRAN], [0, 1, 2.95, 3.15, STONE, GRAN]] }],
  [97405057, 597.2, -106.6, 4.8, 2.9, `B.28:1.05 B.72:1.05`, { m: 's', c: '#93866f', k: GRAN, U: ['w2:1.05'], h: 7.2 }],
  [97404831, 592.6, -107, 4.4, 2.9, `W.28:.85 W.72:.85`, { m: 's', c: '#93866f', U: ['w2:1'] }],
  [97405054, 588.3, -107.7, 4.4, 2.9, `D.28:1${BROWN} D.72:1${BROWN}`, { m: 's', c: '#93866f', U: ['0'], y: [[.02, .98, 0, 0, WHITE, .7]] }],
  // Above the lane, from west to east
  [97225185, 616.8, -106.4, 4.4, 2.7, `D.45:1${BROWN}`, { ...white, U: ['w1:.95', 'w1:.95'], at: [[.45], [.45]], f: '#3d3a34', apron: 1 }],
  [97225174, 620.9, -107.5, 4.1, 2.7, `D.24:.95${BROWN} D.72:1.25#3f2c24`, { m: 's', c: '#9c8c70', k: GRAN, U: ['w2:.95', 'w2:.95'] }],
  [97225200, 628.4, -109.8, 7.6, 2.8, `D.17:1.15#3a3f3c G.67:2.6#22463a`, { ...white, U: ['r3:.95', 'w2:1'], at: [[.17, .56, .8], [.2, .72]], a: [[0, 1, 2.8, 3, '#a9a79f', GRAN], [0, 1, 5.35, 5.55, '#a9a79f', GRAN]] }],
  [1235602430, 635.6, -111.6, 7.3, 3.9, `L.3:1.05 L.82:.95`, { m: 'p', l: '#e6e2d8', p: '#e6e2d8', t: '#ddd8cc', U: [] }],
  [1235602430, 640.6, -107.5, 10.6, 3.9, `L.32:1.5 L.74:1.5`, { m: 'p', l: '#ddd4c4', p: '#ddd4c4', t: '#d5ccbc', U: [] }],
  [97230315, 646.1, -114.7, 8.3, 2.9, `W.13:.85 D.43:1.1${BROWN} D.77:1${BROWN}`, { m: 'p', l: '#e2d6a6', p: '#e2d6a6', U: ['w3:.95'], at: [[.18, .52, .83]], apron: 1 }],
  [97230260, 653.5, -117.9, 7.8, 2.8, `D.2:1.05#8d7d72 G.68:2.6#dfe4e0`, { m: 'p', l: '#d9cfbd', p: '#d9cfbd', t: '#a99b8f', U: ['r3:1', 'r3:1'], base: [.5, '#a99b8f'] }],
], STONE);
export function planTravesaSanPedro(W) {
  planTerrace(W, F.T);
  // Bands above the ground floor are given from the upper end of the front, as the floors are; terrace.js measures them from the lower end
  for (const [id, rows] of Object.entries(F.T)) { const b = W.buildings.find(b => b.id === +id); rows.forEach((r, q) => { const [p, e] = b.terrace[q].e, d = Math.abs(W.ground(...p) - W.ground(...e)); if (r[4].a) r[4].a = r[4].a.map(a => a[2] > 2 ? [a[0], a[1], a[2] + d, a[3] + d, ...a.slice(4)] : a); }); }
  // The map draws a wall along two sides of the low white house; the pictures show the house itself on the pavement
  W.barriers = W.barriers.filter(q => !(q.k === 'wall' && Math.hypot(q.p[0] - 631.5, q.p[1] + 112) < .3));
}
export function travesaSanPedro(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); const b = W.buildings.find(b => b.id === 97405037), [p, q] = b.terrace[0].e, y = Math.min(W.ground(...p), W.ground(...q)), f = Frame.wall(B, ...p, ...q, y), L = f.length, d = Math.abs(W.ground(...p) - W.ground(...q)), ring = (u, v, r, w, mat, k) => { const P = Array.from({ length: 24 }, (_, i) => [u + Math.cos(i * Math.PI / 12) * r, v + Math.sin(i * Math.PI / 12) * r * 1.15]); B.poly(mat, P.map(([a, e]) => f.p(a, e, w)), P, lin(k), f.n); };
  // Round enamelled plate between the windows of no. 5, and the patch where the rough render has fallen off
  { const u = L * .2, v = d + 4.1; ring(u, v, .42, .03, 'paint', '#3f5a4c'); ring(u, v, .33, .04, 'paint', '#dfe0d6'); ring(u, v, .17, .05, 'paint', '#4d6a5a'); }
  const P = [[-.75, .1], [-.5, .42], [.1, .5], [.55, .3], [.8, -.1], [.4, -.42], [-.2, -.35]].map(([a, e]) => [L * .7 + a, d + 1.1 + e]); B.poly('plaster', P.map(([a, e]) => f.p(a, e, .012)), P, lin('#8f8066'), f.n);
}
