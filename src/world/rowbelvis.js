// Houses behind the square of San Pedro (Ruela das Fontiñas) and in Rúa de Belvís, from street pictures of November 2017 and September 2024 on Mapillary.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { planTerrace, terrace } from './terrace.js';
const GAL = '#ebebe6', WHITE = '#dcdcd8', DARK = '#26292b', BASE = '#8d8779', TIN = '#c9ccca', PALE = '#c6ced6';
const pale = (x, z, G, U, at) => [x, z, 0, PALE, { g: 2.9, G, U, at, t: PALE, f: DARK, p: [1.05, '#a3927a', 'fine'] }];
const T = {
  // House with a hairdresser's on the ground floor; its sides are clad in corrugated sheet
  97262937: [
    [609.8, -45.9, 0, WHITE, { g: 3.5, G: 'S.15:2.6#26292b R.4:1.3#6b5a4a d.56:1#e6e5e0 d.7:1#e6e5e0 d.88:1.6#e6e5e0', U: ['w4:1.25', 'w4:1.15'], t: 's', f: GAL, p: [.5, BASE, 'fine'], n: [[.03, .27, 2.6, 3.2, '#a09a8f'], [.34, .46, 2.55, 3.1, '#a09a8f']] }],
    [615.6, -43.5, 0, TIN, { G: '', U: ['0', '0'] }],
    [602.4, -40.5, 0, TIN, { G: '', U: ['w1:.9', '0'], at: [[.12]], f: GAL }]],
  // Cream house with granite frames down to the doors
  97262949: [618.4, -41.6, 5.9, '#d6cda9', { g: 2.8, G: 'D.42:1.1#3a2422 D.86:1#3a2422', U: ['w2:.95'], at: [[.2, .63]], t: 's', f: '#3f2623' }],
  97262942: [
    [628.3, -47.3, 0, WHITE, { g: 2.7, G: 'B.1:.95#26292b B.36:.95#26292b B.62:.95#26292b B.88:.95#26292b', U: ['w4:1.05'], t: 's', f: GAL, p: [.45, BASE, 'fine'] }],
    [622.6, -44.3, 0, WHITE, { g: 2.7, G: '', U: ['w2:.95'], at: [[.3, .75]], t: 's', f: GAL, p: [.45, BASE, 'fine'] }]],
  // Ground floor faced with irregular flat stones
  97405071: [
    [602.3, -50.7, 0, WHITE, { g: 3, gm: 'rubble', gc: '#aea090', G: 'D.08:.8#1f3a30 G.47:2.5#1f3a30 D.9:.95#1f3a30', U: ['w4:.95'], t: WHITE, f: GAL }],
    [600.5, -54.6, 0, WHITE, { g: 3, gm: 'rubble', gc: '#aea090', G: '', U: ['0'] }],
    [600.4, -45.8, 0, WHITE, { g: 3, gm: 'rubble', gc: '#aea090', G: '', U: ['w1:.9'], t: WHITE, f: GAL }]],
  97404950: [599.2, -40.3, 0, '#c9cbca', { g: 3.2, G: 'D.86:1.1#1f3a30', U: ['0'], t: 's', p: [1.1, '#77746e', 'plaster'], a: [[0, 1, 3.1, 3.3, '#85827b']] }],
  97404980: [593.6, -18, 0, '#d9dee4', { g: 3.4, G: 'W.24:.65#8c8d8b W.46:.8#8c8d8b D.8:1.35#dcdcd6', U: ['w3:.8', 'w3:.8'], t: '#cfc4ab', f: '#8c8d8b', p: [1.05, '#cfc4ab', 'plaster'] }],
  // Rúa de Belvís, opposite the raised pavement
  99004034: [680.9, 59.3, 0, '#cfcec7', { g: 3.4, G: 'B.18:1#1f5a4c D.52:1#1f5a4c B.82:1#1f5a4c', U: ['w3:1.05', 'w3:1'], t: '#b4b0a5', f: GAL, p: [.7, '#aeaba2', 'plaster'], a: [[0, 1, 3.32, 3.5, '#a39f94']] }],
  1271203876: [683.3, 67.5, 0, '#e2e2de', { g: 3.4, G: 'D.13:1.05#33373a S.6:3.3#8b8896', U: ['w3:.95', 'w3:.95'], at: [[.22, .62, .77], [.22, .62, .77]], t: '#b9b9b5', f: '#3a2c28' }],
  // Three houses alike, pale blue over a granite base
  1230666668: pale(667.6, 161.3, 'W.5:1.5#26292b', ['w1:1.1'], [[.5]]),
  1230666666: pale(667, 166.8, 'W.22:.7#26292b D.6:1#1f2224', ['w2:.85'], [[.22, .62]]),
  1230666667: pale(666.4, 172.4, 'W.22:.7#26292b D.6:1#1f2224', ['w2:.85'], [[.22, .62]])
};
export function planRowBelvis(W) { planTerrace(W, T); }
const lin = (h, a = .3) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
export function rowBelvis(B, K, W, c) {
  terrace(B, K, W, c, T);
  // Two small square windows between the large ones of the cream house, and the granite slabs under these
  const b = W.buildings.find(b => b.id === 97262949); if (!b) return; const [x0, z0, x1, z1] = [621.1, -41.4, 615.8, -41.8], y = Math.min(W.ground(x0, z0), W.ground(x1, z1)), f = Frame.wall(B, x0, z0, x1, z1, y), L = f.length, stone = lin('#8d8779');
  for (const u of [.42, .9]) { const m = Math.min(L - .4, u * L); f.box('trim', m - .27, 3.9, 0, m + .27, 4.45, .03, stone, ''); f.rect('glass', m - .15, 4.02, m + .15, 4.33, .035, [1, 1, 1, .3]); }
}
