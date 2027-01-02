// Ground floors read from street pictures of 2015 to 2026 on Mapillary: the first houses of Rúa das Hortas on the north side, the north side of Cantón do Toural with Almacenes Olmedo,
// the corner house of Praza de Feixoo, the south end of Colexio de Fonseca on Rúa do Franco, the wall of San Froitoso on Rúa das Hortas, the side passage at Rúa do Vilar 20 and the shop at Rúa do Franco 59. Rows as in groundfloor.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { text } from './lettering.js';
import { planTerrace, rowsOf } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const STONE = '#948a77', WARM = '#a8906a', DARK = '#1e2123', GREEN = '#22332a', WHITE = '#dddcd6', OCHRE = '#8f7a58';
const ROWS = [
  [542929727, -91.9, -29.3, 5.9, 2.9, `d.24:1.15${WHITE} D.79:.95${WHITE}`, { m: 's', c: WARM, U: ['w2:.95', 'w3:.95'], at: [[.25, .76], [.2, .52, .8]], B: [1] }],
  [542929726, -98, -27.4, 7, 2.9, `D.17:1${DARK} S.52:1.05${DARK} S.84:1${DARK}`, { l: '#dcdad2', p: '#dcdad2', base: [.75, '#cfc4a8'], f: GREEN, U: ['w3:1', 'w3:1'], at: [[.17, .52, .84], [.17, .52, .84]], apron: 1 }],
  [542929725, -105, -24.8, 7.8, 2.9, `D.2:.8${WHITE} D.47:1.05${WHITE} W.8:1.25${WHITE}`, { c: WARM, U: ['wbw:1', 'wrw:1'], at: [[.2, .48, .78], [.2, .48, .78]], B: [0] }],
  [542929724, -111, -22.6, 4.9, 2.9, `D.27:1${DARK} D.73:1.05${DARK}`, { f: '#33291f', U: ['r2:.95', 'r2:.95'], at: [[.27, .73], [.27, .73]] }],
  [39246254, -97.7, -16.2, 22.9, 4.2, '', { m: 's', c: OCHRE, k: 'rubble', U: ['w1:1', '0'], at: [[.08], []] }], [39246254, -86.3, -18.5, 2.6, 4.2, '', { m: 's', U: ['0'] }],
  [193322140, 81.3, 340.8, 19.1, 4.1, `S.13:2.1${WHITE} d.5:2.1${WHITE} S.87:2.1${WHITE}`, { m: 's', U: ['w6:1.05', 'w6:1.05'], apron: 1 }], [193322140, 94.6, 334.8, 10.8, 4.1, `S.5:2.2${WHITE}`, { m: 's', U: ['w3:1.05', 'w3:1.05'], apron: 1 }],
  [193133657, 255.8, 52.7, 5.2, 3.7, `B.66:1.15${DARK}`], [193133640, 264.1, 52.7, 11.5, 3.7, `B.19:1${DARK} B.35:.6${DARK} D.51:1.3${DARK}`],
  [2716460, 40.4, 161.3, 16.7, 3.7, `B.55:.85${GREEN} B.92:.8${GREEN}`, { m: 's', c: WARM, f: '#2c4a42', U: ['w2:1.3', 'w2:1.1'], at: [[.55, .92], [.72, .92]] }],
  [193334548, 110.2, 127.3, 3.5, 3.6, 'H.64:1.75', { m: 'p', p: '#d6d5cf', c: STONE, U: ['w1:1', 'w1:1'], at: [[.66], [.66]] }],
  [193319734, 5, 328.1, 7, 2.7, `O.11:1.15${DARK} S.66:1.45${WHITE}`, { m: 's', c: WARM, U: ['w2:1.2', 'w2:.9'], at: [[.12, .66], [.12, .66]], ds: 'goods', np: 1 }],
];
const F = groundFloors(ROWS, STONE);
export function planCantonToural(W) { planTerrace(W, F.T); const b = W.buildings.find(b => b.id === 193334548); if (b) b.pass = b.through = 1; }
export function cantonToural(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F);
  const at = (id, i) => { const b = W.buildings.find(b => b.id === id); if (!b) return; const { e } = rowsOf(b, F.T)[i]; return Frame.wall(B, ...e[0], ...e[1], Math.min(W.ground(...e[0]), W.ground(...e[1]))); };
  // Almacenes Olmedo: letters of bronze over the door and a carved shield on either side of it
  { const f = at(193322140, 0), L = f.length, g = f.p(L / 2, 0, .5), v = W.ground(g[0], g[2]) - f.o[1], ink = lin('#3b4a45'); text(K, f, 'ALMACENES OLMEDO', L / 2 - 2.7, v + 3.35, .4, { c: ink, r: .028, w: .05 }); for (const s of [-1, 1]) K.relief(f, L / 2 + s * 3.1 - .2, v + 2.4, L / 2 + s * 3.1 + .2, v + 3.1, .03, 5 + s); }
  // Rúa do Franco 59: glazed cases of jewellery on the wall, the number and bronze plaques
  { const f = at(193319734, 0), wood = lin('#8a5424'), R = [[1.6, .52], [2.16, .52], [2.72, .68], [5.75, .42]]; for (const [u, w] of R) { f.box('paint', u, .75, 0, u + w, 2.2, .07, wood, ''); f.rect('plaster', u + .05, .8, u + w - .05, 2.14, .075, lin('#c9ccd2')); if (K.fine) for (let y = .88; y < 2.08; y += .1) for (let x = u + .1; x < u + w - .09; x += .075) { const r = .012 + .008 * Math.abs(Math.sin(x * 91 + y * 57)); f.box('metal', x - r, y - r, .075, x + r, y + r, .09, lin(['#3b3a44', '#8a8f9c', '#5a3340', '#9b8a5a'][Math.floor(Math.abs(Math.sin(x * 37 + y * 23)) * 4)]), ''); } } for (const [u, v, w, h, col] of [[.72, 2.3, .22, .24, '#e4e2da'], [1.55, 2.4, .42, .3, '#3c4a40'], [1.55, 3.05, .36, .28, '#dcd8ca']]) f.box('paint', u, v, 0, u + w, v + h, .03, lin(col), ''); text(K, f, '59', .755, 2.36, .12, { c: lin('#222222'), w: .035, r: .008 }); }
}
