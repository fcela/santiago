// Lower half of Rúa da Troia, from a walk of November 2017 on Mapillary: white house with stone openings, house of rubble masonry, side of the corner house on Acibechería, and opposite it the long side of the café house with its roughcast base.
// The pictures reach the first floor; the floors above it are estimated.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { text } from './lettering.js';
import { planTerrace, rowsOf, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#dcdbd6', GRAN = '#8f8674', ROUGH = '#929291', BAND = '#a3a5a7', BROWN = '#43271f';
const panels = (at, w, v0, v1) => at.map(u => [u - w / 2, u + w / 2, v0, v1, GRAN, 'ashlar']), two = [.14, .42, .66, .86], BASE = { t: BAND, p: [2.6, ROUGH] };
const T = {
  193131578: [194.95, -90.55, 0, WHITE, { g: 3.3, G: `O.14:1.35 W.42:1.1${BROWN} W.66:1${BROWN} D.86:1${BROWN}`, U: ['r4:1.05', 'r4:1', 'w4:1'], at: [two, two, two], t: 's', a: [...panels([.42, .66], .115, 0, 1), ...panels(two, .1, 3.35, 3.55)] }],
  193131588: [199.5, -83.3, 0, '#857d6d', { g: 3.2, m: 'rubble', G: `d.3:1.3#1f2021 D.72:1.05${BROWN}`, U: ['r2:1', 'r2:1', 'w2:1'], at: [[.3, .72], [.3, .72], [.3, .72]], t: 's' }],
  193131589: [202.7, -77.25, 0, '#9b9484', { g: 3.1, m: 'ashlar', G: 'D.13:1.05#bfc0bd', U: ['r2:1.05', 'r2:1.05', 'r2:1.05', 'r2:1.05'], at: [[.15, .7], [.15, .7], [.15, .7], [.15, .7]], t: 's', a: [[.7, .76, .35, .75, '#242423', 'plaster']] }],
  193126900: [[193, -88.95, 0, WHITE, { g: 3.1, G: '', U: ['r2:1', 'w2:1', 'w2:1'], at: [[.3, .7], [.3, .7], [.3, .7]], t: 's', p: [1.3, GRAN, 'ashlar'], a: [[.24, .32, .45, .85, '#242423', 'plaster'], [.66, .74, .45, .85, '#242423', 'plaster']] }],
    [197.05, -82.75, 0, WHITE, { ...BASE, g: 3.1, G: `W.62:.7${BROWN}`, U: ['r2:1', 'w2:1', 'w2:1'], a: [[0, 1, 2.6, 2.9, BAND]] }], [200.2, -77.4, 0, WHITE, { ...BASE, g: 3.1, G: '', U: ['r2:1', 'w2:1', 'w2:1'], a: [[0, 1, 2.6, 2.9, BAND]] }],
    [189.8, -91.85, 0, WHITE, { g: 3.1, G: '', U: ['0', '0', '0'], p: [1.3, ROUGH] }]],
};
export const planRowTroia = W => planTerrace(W, T);
export function rowTroia(B, K, W, c) {
  terrace(B, K, W, c, T); const at = (id, q) => { const [p, r] = rowsOf(W.buildings.find(b => b.id === id), T)[q].e; return Frame.wall(B, ...p, ...r, Math.min(W.ground(...p), W.ground(...r))); };
  { // Round sign on an iron bracket
    const f = at(193131578, 0), u = .4, v = 3.75, IRON = lin('#1d1e1f'), ring = (r, o, k) => { for (const s of [1, -1]) { const q = Array.from({ length: 24 }, (_, i) => [.85 + Math.cos(s * i * Math.PI / 12) * r, v + Math.sin(s * i * Math.PI / 12) * r]); B.poly('paint', q.map(([w, y]) => f.p(u - s * o, y, w)), q, lin(k), [-f.t[0] * s, 0, -f.t[2] * s]); } };
    ring(.3, .02, '#c9a55a'); ring(.26, .025, '#4a2417'); ring(.1, .03, '#c9a55a'); K.rod(f, [u, v + .48, 0], [u, v + .48, 1.25], .015, 'iron', 6, IRON); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10, b = a + Math.PI / 10; K.rod(f, [u, v + Math.sin(a) * .37, .85 + Math.cos(a) * .37], [u, v + Math.sin(b) * .37, .85 + Math.cos(b) * .37], .012, 'iron', 5, IRON); } }
  { // Street name cut in a granite slab at the corner with Acibechería
    const f = at(193126900, 2), a = .5; f.box('slabs', a, 2.95, 0, a + 1.5, 3.65, .05, lin('#a9a294'), ''); const g = f.shift(0, 0, .05), o = { w: .006, r: .009, c: lin('#8e3a34') }; text(K, g, 'RUA', a + .5, 3.36, .17, o); text(K, g, 'DA TROIA', a + .2, 3.07, .17, o); }
}
