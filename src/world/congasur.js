// South side of Rúa da Conga from the lane of Rúa Nova to Praza da Fonte Sequelo, with the white corner house that has round corners, from panoramas of 15 October 2026 on Mapillary. Houses as in xelmirezleste.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawHouses, takeHouses } from './xelmirezleste.js';
const lin = (h, a = .1) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, LIME = lin('#dedad0', .2), SMOKE = lin('#bdbcb6', .9), MAROON = lin('#4a211d'), BROWN = lin('#43251c'), FRAME = lin('#d5d5d0'), BLACK = lin('#1b1d1e'), ZINC = lin('#8b8f8c'), GREEN = lin('#1f3a2e'), STONE = lin('#9b907d', .6);
const white = { id: 193141442, m: LIME, low: LIME, r: 'bobbin', c: ZINC, head: .2, base: 1.25 };
const H = {
  seven: { id: 193141453, e: [[198.2, 75.5], [188.9, 74.1]], m: LIME, low: LIME, base: .6, ends: 1, half: 1, sill: 1, g: [[.2, 1.3, 2.4, 'L', BROWN], [.5, 1.2, 2.4, 'L', BROWN], [.81, 1.6, 2.2, 'L', BROWN]], x: [.2, .5, .81], v: 3.4, G: [6.2, 9] },
  six: { id: 193141459, e: [[202.9, 76.5], [198.2, 75.5]], m: LIME, bare: FRAME, g: [[.3, 1.05, 2.35, 'G', BLACK], [.6, .95, 2.35, 'C', FRAME], [.87, .9, 2.35, 'C', FRAME]], x: [.42, .78], v: 3.35, G: [6.1, 8.9] },
  five: { id: 193141454, e: [[209.6, 78.4], [202.9, 76.5]], m: SMOKE, bare: FRAME, g: [[.2, 1.15, 2.3, 'L', MAROON], [.5, 1.15, 2.3, 'S', lin('#2c3b36')], [.8, 1.15, 2.3, 'L', MAROON]], x: [.2, .5, .8], v: 3.25, G: [6.1, 8.8, 11.4] },
  four: { id: 193141461, e: [[213.1, 79.5], [209.6, 78.4]], g: [[.28, 1, 2.3, 'L', lin('#3e2a1c')], [.74, 1, 2.3, 'L', MAROON]], x: [.28, .74], v: 3.3, r: 'lyre', n: 6.05, wide: 6, G: [8.9, 11.6] },
  north: { ...white, e: [[221.6, 83], [213, 80]], g: [[.18, 1.15, 3.1, 'F', MAROON, 1], [.5, 1.2, 3.1, 'A', MAROON, 1], [.82, 1.3, 3.1, 'D', MAROON, 1]], x: [.18, .5, .82], v: 4.35, b: .6, n: 7.75, bands: [7.35], more: [11] },
  northeast: { ...white, e: [[227.9, 86.5], [221.6, 83]], g: [[.17, 1.15, 3.1, 'A', MAROON, 1], [.5, 1.45, 3.1, 'A', MAROON, 1], [.83, 1.15, 3.1, 'A', MAROON, 1]], x: [.17, .5, .83], v: 4.35, b: .6, n: 7.75, bands: [7.35], more: [11] },
  east: { ...white, base: .5, e: [[227, 96], [228.3, 88.2]], ends: 1, g: [[.18, 1.15, 3, 'A', MAROON, 1], [.49, 1.4, 3, 'A', MAROON, 1], [.82, 1.5, 3, 'A', MAROON, 1]], x: [.18, .49, .82], v: 4.1, b: .6, G: [7.35, 10.7] },
  yard: { ...white, e: [[213.2, 100.2], [219.5, 100.5]], ends: 1, g: [[.3, 1.4, 2.3, 'L', GREEN], [.74, 1.3, 2.3, 'S', BLACK]], x: [.3, .74], v: 3.45, trans: 1, n: 6.9, bands: [6.55], more: [10.2, 13.3] },
  side: { ...white, e: [[220.2, 99.9], [220.5, 94.7]], g: [[.5, 1, 2.3, 'G', BLACK]], x: [.25, .75], v: 3.45, trans: 1, n: 6.9, bands: [6.55], more: [10.2, 13.3] },
  back: { ...white, e: [[220.5, 94.7], [227, 96]], ends: 1, g: [[.26, 1.15, 2.3, 'L', GREEN], [.72, 1.2, 2.3, 'G', BLACK]], x: [.26, .72], v: 3.45, trans: 1, n: 6.9, bands: [6.55], more: [10.2, 13.3] },
  lane: { id: 193141438, e: [[186.8, 80.8], [184.4, 92.8]], m: LIME, low: LIME, base: .7, sill: 1, g: [[.3, .9, 1.3, 'S', BLACK], [.72, .9, 1.3, 'S', BLACK]], x: [.14, .38, .62, .86], v: 4, G: [7.2, 10, 12.7] },
  lanenorth: { id: 193141453, e: [[188.3, 74.6], [186.8, 80.8]], m: LIME, low: LIME, base: .7, sill: 1, g: [[.5, 1, 2.2, 'L', BROWN]], x: [.27, .73], v: 4.2, G: [7.4, 10.2] },
};
export const planCongaSur = W => takeHouses(W, H);
export function congaSur(B, K, W, c) {
  drawHouses(B, K, W, H); const b = W.buildings.find(b => b.id === white.id), T = b.y + b.h;
  for (const [x, z, r, bands] of [[227.25, 87.5, 1.25, [3.95, 7.3, 10.6]], [219.45, 99.95, .75, [3.2, 6.6, 9.9]]]) { const y = W.ground(x + (x > 224 ? 1.5 : 1), z + (x > 224 ? 0 : 1)), f = new Frame(B, [x, y, z], [1, 0, 0], [0, 0, 1]), top = T - y; f.lathe('plaster', [[r, -1.5], [r, top - .3]], 0, 0, 0, 28, LIME); f.lathe('ashlar', [[r + .05, -1.5], [r + .05, .7], [r, .72]], 0, 0, 0, 28, STONE); for (const v of bands) f.lathe('trim', [[r, v - .03], [r + .1, v], [r + .1, v + .26], [r, v + .3]], 0, 0, 0, 28, STONE); f.lathe('trim', [[r, top - .5], [r + .15, top - .4], [r + .4, top - .1], [r + .4, top], [0, top + .05]], 0, 0, 0, 28, STONE); }
}
