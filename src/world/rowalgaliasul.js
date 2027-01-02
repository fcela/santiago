// South half of Rúa da Algalia de Arriba, from Praza de Cervantes to the little square: ground floors from a walk of 1 September 2015 and one of 10 February 2019 on Mapillary.
// The names of the shops are left out. The sides towards the lane behind the east row are not in the pictures and carry plain windows. Rows as in groundfloor.js.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace, rowsOf } from './terrace.js';
import { Frame } from '../engine/geometry.js';
import { text } from './lettering.js';
import * as THREE from 'three/webgpu';
const GRAN = 'ashlar', WHITE = '#e9e8e3', BLACK = '#1d2022', GREEN = '#1f3f34', BROWN = '#4a3226', WOOD = '#6b3f26', STONE = '#988b76', W = '#dfddd5';
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b, 0]; };
const F = groundFloors([
  // West side, from the square northwards
  [1234465947, 265.7, -82.4, 10.3, 3.3, `D.1:1${WOOD} S.4:2.3#dcdad2 W.8:1.05`, { m: 's', c: '#a19178', U: ['r4:1', 'w4:1'], f: GREEN, a: [[.56, .68, .9, 3.1, W, 'plaster']] }],
  [1234465947, 261.8, -75.3, 4.1, 3.3, `S.45:1.7${WOOD}`, { m: 's', c: '#a19178', U: ['r1:1', 'w1:1'], f: GREEN }],
  [1234465947, 264.45, -76.75, 2, 3.3, '', { m: 's', c: '#a19178', U: ['0', '0'], f: GREEN }],
  [1234465946, 265.9, -90.6, 6.1, 3, `W.25:1.05 D.75:1${BLACK}`, { m: 's', c: '#8f8472', U: ['w2:1.05', 'w2:1.05'], f: GREEN }],
  [193316559, 265.2, -97.3, 7.5, 3.1, `D.16:1.15#2d4a3c d.47:1.3${BLACK} S.8:1.6${BLACK}`, { m: 'p', p: '#ddd6c0', c: '#a19178', U: ['b3:1', 'w3:1'], f: WHITE }],
  [193316527, 264.4, -103.9, 5.8, 3, `d.18:1${WHITE} B.5:.85 D.82:1${BROWN}`, { m: 'p', p: '#ddd6c0', c: '#9a8c74', U: ['r3:1', 'w3:1'], f: '#4b5a4c', n: [[.86, .99, 2.75, 3, '#27392f']] }],
  [193316509, 263.5, -110.3, 7.1, 3.4, `R.2:1.7#33383a R.55:1.7#33383a D.87:1.05${GREEN}`, { m: 's', c: '#998a71', U: ['b3:1', 'b3:1', 'w3:1'], f: WHITE, n: [[.42, .68, 2.95, 3.25, WOOD]] }],
  [193316555, 261.8, -121.2, 14.9, 3.2, `D.07:1.15${GREEN} D.27:.95${BROWN} D.47:1${GREEN} D.7:1.45#4b2c22 D.9:.85#33463c`, { m: 's', c: '#96876e' }],
  [193316490, 260, -133.1, 9.2, 3.1, `M.2:1.7${BLACK} D.52:1${BLACK} M.82:1.15${BLACK}`, { m: 's', c: '#a08e70', U: ['b3:1.05', 'b3:1.05'], B: [0], f: WHITE }],
  [193316500, 258.7, -139.6, 3.9, 3, `S.35:1.3#24523a D.8:.8${GREEN}`, { m: 's', c: '#948873' }],
  [193316488, 258.2, -145, 7, 3.1, `R.2:1.9#4b5450 D.55:1${BLACK} d.82:1.05#2f4038`, { m: 'p', p: W, c: '#a39478' }],
  [193316533, 257.3, -150.7, 4.5, 3.2, `M.27:1.1#5b6b7c S.75:.95${GREEN}`, { m: 's', c: '#9d917c', U: ['w2:1', 'w2:1', 'w2:1'], f: WHITE }],
  [193316533, 253.3, -153.8, 4.9, 3.2, `S.33:1.5${GREEN} D.82:.95#1f4a34`, { m: 's', c: '#9d917c', U: ['w2:1.1', 'w2:1.1', 'w2:1.1'], f: WHITE }],
  // East side: the house between the two streets, then northwards
  [193312067, 269.9, -78.8, 7.4, 3.4, `S.17:1.1${WOOD} D.45:1${WOOD} S.78:1.35${WOOD}`, { m: 's', c: '#a08e73', f: WHITE, arch: [[.17, .55, 2.35], [.45, .5, 2.35], [.78, .67, 2.35]] }],
  // Lottery shop behind the corner with Praza de Cervantes
  [193312050, 267, -72.5, 6.5, 3.3, `S.27:1.5${BLACK} D.68:1.05${BLACK}`, { m: 's', c: '#a08e73', f: WHITE, n: [[.14, .4, 2.5, 2.95, '#8d959b']] }],
  // The same house towards Rúa das Casas Reais: a shoe shop behind a mesh at the left, a blind wall up to the arched windows
  [193312067, 274.9, -83.1, 7.5, 3.5, `F.19:2.1${BLACK}`, { m: 's', c: '#b0a083', f: WHITE, U: ['w1:1.05', 'w1:1.05', '0'], at: [[.55], [.55], []], y: [[.02, .98, 2, 2, WHITE, .5]], n: [[.04, .34, 2.42, 2.78, '#2b3036']] }],
  // Its neighbour with three green round-headed doors and two cast-iron balconies over the whole front
  [193312054, 282.1, -86.1, 8, 3.7, `D.17:1.15#1d4a3c D.5:1.15#1d4a3c D.83:1.15#1d4a3c`, { m: 's', c: '#b8aa8c', f: WHITE, U: ['b3:1.1', 'b3:1.1', '0'], at: [[.17, .5, .83], [.17, .5, .83], []], B: [0, 1], y: [[.02, .98, 2, 2, WHITE, .5]], arch: [[.17, .575, 2.1], [.5, .575, 2.1], [.83, .575, 2.1]] }],
  [539112492, 268.7, -101.3, 15.9, 3.1, `D.08:1.05${BROWN} M.23:1.15${BLACK} W.55:.85 M.79:1.15${BLACK}`, { m: 'p', l: W, p: W, U: ['w5:1.05', 'w5:1.05', 'w5:1.05'], f: WHITE, base: [1.05, STONE, GRAN], a: [[.93, 1, 0, 9.5, STONE, GRAN]] }],
  [539112492, 272.8, -93.4, 6.1, 3.1, 'S.3:1.6#dcdad2 S.78:1.5#dcdad2', { m: 'p', l: W, p: W, U: ['b2:1.1', 'b2:1.1', 'w2:1.1'], f: WHITE, a: [[0, .08, 0, 9.5, STONE, GRAN]], w: [[.1, .98, 2.35, '#12805f', .9]] }],
  [539112492, 276.8, -100.5, 14.4, 3.1, 'W.2:.9 W.5:.9 W.8:.9', { m: 'p', l: W, p: W, U: ['w4:1', 'w4:1', 'w4:1'], f: WHITE, base: [.8, STONE, GRAN] }],
  [539112489, 267, -113.5, 8.7, 3.3, `D.16:1.15${BROWN} S.48:1.5${WOOD} S.8:1.45${WOOD}`, { m: 's', l: W, c: '#978974', arch: [[.48, .75, 2.4], [.8, .72, 2.4]], base: [.6, STONE, GRAN] }],
  [539112486, 266.2, -120.4, 5.2, 3, 'W.3:1.15 d.8:1#8b979a', { m: 's', c: '#968973' }],
  [539112483, 265.2, -125.9, 5.4, 3.1, `D.24:1.05${WOOD} S.66:1.9${BLACK}`, { m: 's', l: W, c: '#9a8d76', base: [.75, STONE, GRAN] }],
  [539112482, 264.2, -132.4, 7.8, 3, `S.17:1.5${BLACK} D.5:1${BLACK} G.84:1.6${GREEN}`, { m: 's', l: W, c: '#9b8f7a', base: [.8, STONE, GRAN] }],
  [539112480, 263.2, -139.3, 6.1, 3.1, `D.12:.85${BLACK} d.44:1.25${BLACK} S.8:1.35#2c3432`, { m: 's', c: '#a0927a' }],
  [539112475, 261.7, -145.4, 6.6, 3.1, `D.13:.9${BLACK} D.36:1#6a3324 M.64:1.2${BLACK}`, { m: 's', c: '#988a72' }],
], STONE);
// The short diagonal wall at the corner with the square is made 2 m long, the least that a row can describe
const corner = W => { const r = W.buildings.find(b => b.id === 1234465947)?.r[0]; if (!r) return; for (let i = 0; i < r.length; i += 2) if (Math.hypot(r[i] - 263.6, r[i + 1] + 76.2) < .3) { r[i] -= .16; r[i + 1] += .08; } };
export const planAlgaliaSul = W => { corner(W); planTerrace(W, F.T); };
export function algaliaSul(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F);
  // Shoe shop: name over the mesh, blue banner with gold letters, and the two rain pipes at the corner
  const b = W.buildings.find(b => b.id === 193312067), k = b && rowsOf(b, F.T).find(k => Math.abs(k.o[0] - 274.9) < .1); if (!k) return;
  const f = Frame.wall(B, ...k.e[0], ...k.e[1], Math.min(W.ground(...k.e[0]), W.ground(...k.e[1]))), L = f.length, gold = lin('#c9a85a');
  text(K, f, 'CARMO', .19 * L - .5, 2.5, .2, { w: .2, r: .016, c: lin('#a9afb3') });
  f.box('paint', .41 * L, 2.6, .05, .41 * L + .8, 3.9, .09, lin('#30384a'), ''); f.box('paint', .41 * L, 2.55, .05, .41 * L + .8, 2.62, .1, gold, '');
  text(K, f, 'CARMO', .41 * L + .06, 3.3, .17, { w: .1, r: .016, c: gold }); text(K, f, 'CALZADOS', .41 * L + .1, 2.95, .1, { w: .1, r: .009, c: gold });
  for (let u = .19 * L - 1; u < .19 * L + .99; u += .2) for (let v = .1; v < 2.4; v += .25) for (const q of [0, 1]) K.rod(f, [u + q * .2, v, .03], [u + .2 - q * .2, v + .25, .03], .006, 'iron', 3, lin('#3a3d40'));
  for (const [u, r] of [[.9, .045], [.965, .06]]) K.rod(f, [u * L, .05, .1], [u * L, 3.6, .1], r, 'paint', 8, lin(r > .05 ? '#2b2d2e' : '#8f9496'));
}
