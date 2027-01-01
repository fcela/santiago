// Arcades of Rúa do Vilar, west side, read house by house from panoramas of 15 October 2026 on Mapillary.
//   id: { p, m, k, g, a, u, b, wood }
// p: piers from left to right as seen from the street, q square or r round, with their width in metres; the arches share the rest of the front equally.
// m: 1 for a moulded arch, 0 for plain wedge stones; k: 1 for keystones; g: height of the floor above; a: greatest height of the curve; wood: 1 for a ceiling of boards, white: 1 for a plastered one with lanterns.
// plaster: colour of plaster over and between the arches.
// beam: colour of a timber beam on posts that replaces the arches.
// b: openings of the wall behind, "type.position:width#colour" (S shop window, D door, O dark opening, B small barred window); u: number of small windows above them.
import * as THREE from 'three/webgpu';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, DARK = lin('#17181a'), IRON = lin('#1f2122');
export const PORCH = {
  193319748: { p: 'q.75 q.6', m: 1, g: 5.4, a: 2.1, u: 2, b: 'S.42:2#3a2a22 D.76:1#2b1f1a' },
  537825433: { p: 'q.8 r.5 q.35', b: 'S.32:1.4#1c2b26 O.55:.85 D.8:1.1#1f3029' },
  537825434: { p: 'q.55 q.5 q.5 q.5', m: 1, k: 1, u: 3, b: 'D.09:.95#2a2320 S.35:1.6#d8d6cc S.65:1.5#1f5a3a D.9:.95#2a2320' },
  1254403289: { p: 'q.55 q.7 q1.05', m: 1 },
  193334548: { p: 'q.55 r.5 q.9', m: 1, b: 'D.55:1.1#1b1a19' },
  1188578253: { white: 1, p: 'q.6 r.6 q.6', m: 1, k: 1 },
  1188578254: { white: 1, p: 'q.5 r.62 q.75', m: 1, k: 1 },
  193319766: { p: 'q.6 q.5 q.5 q.6', m: 1, k: 1, u: 4, b: 'S.13:1.3#d8d6cc D.29:.9#1f4a35 O.47:1.2 S.66:1.3#1f4a35 S.86:1.2#d8d6cc' },
  193319771: { p: 'q.6 q.55 q.6', m: 1, k: 1, u: 3, b: 'O.2:1.1 S.5:1.6#8a8a80 S.81:1.2#8a8a80' },
  193319739: { p: 'q.5 q.5 q.5', m: 1, k: 1, b: 'S.28:1.6#2a2420 S.72:1.6#2a2420' },
  193319747: { p: 'q1 q.75 q.6', u: 2, b: 'S.32:1.7#1d1d1d D.72:1.1#26343c' },
  1234133313: { p: 'q.9 r.58 r.58 q1.6 r.58 r.58 q.5', m: 1, wood: 1, b: 'D.09:1.3#2a1c16 O.26:1.4 B.5:.75 B.6:.75 D.74:1.5#5a2a2c D.91:1.2#6a3a2a' },
  193319741: { p: 'q.9 r.65 q.5', m: 1, b: 'D.24:1#1a1a1a S.5:1.3#2a2a2a S.79:1.3#2a2a2a' },
  1234133322: { p: 'q.8 q.8', a: 1.25, b: 'D.18:.9#2a1c16 O.4:1 S.7:1.6#2a2320' },
  193319738: { p: 'q.55 q.6 q.6', m: 1, k: 1, b: 'S.15:1.1#2a2320 S.39:1.2#2a2320 D.64:1.1#1a1a1a D.87:1#2a1c16' },
  193319729: { p: 'q.6 q.6 q.6 q.6 q.6 q.6 q.6', m: 1, k: 1 }, // behind scaffolding in the pictures: the arches show through the net, the wall behind does not
  193321783: { p: 'q.05 r.36 q.6', beam: '#34463f', b: 'D.11:.85#4a3022 S.3:.75#4a3022 D.47:.85#1b201f S.75:2.1#1a1c1b' },
  193321789: { p: 'r0 q.95', m: 1, a: 1.45, b: 'S.3:1.6#15171a O.72:.9' },
  193321784: { p: 'q1.05 r.5', m: 1, a: 1.45, b: 'S.38:1.2#15171a D.78:1.1#1a1712' },
  1254383415: { p: 'q.7 q.8', a: 1.35, b: 'D.22:.95#5a4230 S.52:1.2#3a3d3c D.84:1#1b1a19' },
  1254383414: { p: 'q.8 q.65 q1', a: 1.25, b: 'D.2:1.2#1d1c1a S.5:1.5#26282a D.8:1.1#2a221c' },
  193321776: { p: 'q.75 q1.1 q.6 q1.3 q1.05', a: 1.38, g: 4.35, plaster: '#dcdbd6', b: 'D.1:1.1#1b1a19 O.3:1.1 D.43:1.2#1d1c1b O.63:1.1 D.86:1.15#1d1c1b' },
  1234133323: { p: 'q1.05 r.62 q.8', m: 1, b: 'S.28:1.9#1b1a19 S.66:1.7#1b1a19' },
  193321796: { p: 'q.55 r.5 r.5 q.5', a: .95, plaster: '#e0e0dc', b: 'D.2:1#1b1a19 S.5:1.4#3a2c22 D.82:1#1b1a19' },
  1254403286: { p: 'q1 q.72 q1', m: 1, a: 1.3, b: 'D.24:1.2#15251f S.52:1.3#22302b D.79:1.1#1b1a19' },
  193321793: { p: 'q.6 r.5 q.6', m: 1, k: 1, b: 'O.2:1.05 S.62:2#101010' },
  193321791: { p: 'q.6 r.5 q.6', m: 1, k: 1, b: 'S.24:1.2#1a1712 S.47:1.2#1a1712 D.76:1.05#1a1712' },
  193321792: { p: 'q.6 q.5', a: 1.35, b: 'S.38:1.6#8a6a30 D.77:.95#1a1712' },
  193321788: { p: 'q.5 r.58 r.58 q1', m: 1, b: 'D.18:1#1a1f22 D.52:1.2#1a1f22 D.82:1#2a2320' },
  193321801: { p: 'q.9 q.6', a: 1.35, b: 'S.37:1.3#8a8070 S.66:1.3#8a8070' },
  // Rúa Nova, from street pictures of 2015 on Mapillary: west side, then east side, both from the north
  193334566: { white: 1, p: 'q.6 r.55 r.55 r.55 q.9', m: 1, b: 'S.2:1.5#26221f D.45:1.1#2a1c16 S.72:1.8#26221f' },
  193334567: { white: 1, p: 'q.45 r.52 q.5', m: 1, b: 'D.3:1#1d1c1a O.7:1.1' },
  1256124430: { white: 1, p: 'q1.3 r.7 r.7 r.7 r.7 q1.2', m: 1, b: 'O.1:1.1 D.25:1.2#1d1c1a S.5:2.2#2a2320 D.78:1.3#17181a' },
  539870325: { white: 1, p: 'q.6 r.45 r.45 q.9', b: 'D.2:1#1f3a2e O.5:1 D.8:1.1#1f3a2e' },
  539870326: { white: 1, p: 'q1.1 r.5 q.8', m: 1, b: 'D.3:1.1#1d1c1a O.72:1.2' },
  193334564: { p: 'q.6 q.8 q.7', a: 1.3, b: 'O.27:1.2 D.72:1.2#1b1a19' },
  193316557: { white: 1, p: 'q.6 q.8 q.6', b: 'D.27:1#2a2320 S.7:1.3#2a2320' },
  193316514: { white: 1, p: 'q.5 q.65 q.3', b: 'D.5:1.1#1d1c1a' },
  1256124461: { p: 'q.9 r.55 q.9', b: 'S.28:1.6#2a2320 D.72:1.1#2a1c16' },
  193316544: { p: 'q.9 q.6 q.8', b: 'D.3:1.1#1d1c1a O.7:1.2' },
  193316497: { white: 1, p: 'q.9 q1 q1 q.9', a: 1.3, b: 'D.17:1.1#1d1c1a S.5:1.6#2a1c16 D.83:1.2#1d1c1a' },
  193316551: { white: 1, p: 'q.9 q.8 q1.1', a: 1.3, b: 'S.3:1.3#2a1c16 D.7:1.1#1d1c1a' },
};
// Piers and arches along a front of length L: [[from, to, 'q' or 'r'] …] and [[from, width] …]
export function layout(L, S) { const T = S.p.split(' ').map(t => [t[0], +t.slice(1)]), w = (L - T.reduce((s, t) => s + t[1], 0)) / (T.length - 1), piers = [], open = []; let u = 0; for (const [i, [k, d]] of T.entries()) { piers.push([u, u + d, k]); u += d; if (i < T.length - 1) { open.push([u, w]); u += w; } } return { piers, open, w }; }
export const openings = (L, S) => (S.b || '').split(' ').filter(Boolean).map(t => { const [, k, at, w, c] = /^(\w)(\.\d+):([\d.]+)(#\w+)?$/.exec(t), wide = Math.min(+w, L - .4), u = Math.max(.2, Math.min(L - wide - .2, +at * L - wide / 2)); return { k, u, w: wide, v: k === 'B' ? 1.5 : .04, h: k === 'B' ? .85 : 2.6, c: c && lin(c) }; }).concat(Array.from({ length: S.u || 0 }, (_, i) => ({ k: 'U', u: L * (i + .5) / S.u - .42, w: .84, v: 2.98, h: S.g ? 1.3 : .74 })));
// Street side of the arcade: piers, columns, arches with their mouldings. `wall` is the wall builder of houses.js.
export function porch(f, L, G, S, c, wall, floor) {
  if (S.beam) { // Edge of the floor above, rough beam under it, stone posts with a timber or stone bracket on top
    const C = lin(S.beam, .2), T = lin('#3b2a22', .3), B0 = 3.02; c = [c[0] * .5, c[1] * .47, c[2] * .42, .7]; f.box('plaster', 0, B0 + .46, -.3, L, G, 0, lin('#e6e5e6', .15), ''); f.box('wood', 0, B0 + .34, -.4, L, B0 + .62, .1, C, ''); f.box('wood', 0, B0, -.5, L, B0 + .34, -.04, T, '');
    for (const [a, b, k] of layout(L, S).piers) { if (b - a < .1) continue; const m = (a + b) / 2, r = (b - a) / 2; if (k === 'r') { f.box('ashlar', m - r, -.6, -.5, m + r, B0 - .24, -.5 + r * 2, c, ''); f.box('ashlar', m - r * 1.25, -.6, -.55, m + r * 1.25, .12, -.45 + r * 2, c, ''); for (const [q, v] of [[.62, -.12], [.45, -.24]]) f.box('wood', m - q, B0 + v, -.5, m + q, B0 + v + .12, -.1, T, ''); continue; }
      f.box('ashlar', a, -.6, -.6, b, B0 + .1, .02, c, ''); f.box('ashlar', a - .06, -.6, -.66, b + .05, .42, .07, c, ''); for (const [q, v] of [[.42, -.16], [.28, -.34], [.12, -.5]]) f.box('ashlar', a - q, B0 + v, -.55, a + .02, B0 + v + .18, -.05, c, ''); } return; }
  const { piers, open, w } = layout(L, S), top = G - (S.k ? .42 : .34), arch = Math.min(w / 2, S.a || 1.6), spring = top - arch, D = .6;
  wall(f, S.plaster ? 'plaster' : 'ashlar', 0, L, spring, G, open.map(([u]) => ({ u, v: spring, w, h: arch + .001, arch })), S.plaster ? lin(S.plaster, .55) : c, { depth: D, ...S.plaster ? { reveal: 'ashlar', rc: c } : {} });
  for (const [i, [a, b, k]] of piers.entries()) {
    const m = (a + b) / 2, r = (b - a) / 2, o = floor ? Math.min(0, floor(m, .3)) : 0; // foot of the pier on the sloping pavement
    if (k === 'r') { f.box('ashlar', m - r * 1.12, o - .6, -.3 - r * 1.12, m + r * 1.12, o + .16, -.3 + r * 1.12, c, 'b'); f.lathe('ashlar', [[r * 1.1, o + .16], [r * 1.14, o + .23], [r * 1.05, o + .3], [r * .9, o + .36], [r * .88, o + .5], [r * .8, spring - .42], [r * .9, spring - .4], [r * .9, spring - .35], [r * .8, spring - .33], [r * .84, spring - .24], [r * 1.12, spring - .13]], m, 0, -.3, 16, c); f.box('trim', a - .09, spring - .13, -.68, b + .09, spring, .08, c, ''); continue; }
    f.box('ashlar', a, o - .6, -D, b, spring, 0, c, 'b'); const p = i ? a - .05 : 0, q = i < piers.length - 1 ? b + .05 : L;
    f.box('trim', p, spring - .2, -D - .03, q, spring - .09, .05, c, ''); f.box('trim', p - (i ? .05 : 0), spring - .09, -D - .06, q + (i < piers.length - 1 ? .05 : 0), spring, .1, c, ''); f.box('trim', p, o - .6, -D - .03, q, o + .62, .055, c, ''); if (S.m && b - a < .9) f.box('trim', a + .12, o + .78, 0, b - .12, spring - .34, .02, c, '');
  }
  for (const [u] of open) {
    const m = u + w / 2, N = 20, P = (r, k, o) => { const t = Math.PI * k / N; return f.p(m - Math.cos(t) * (w / 2 + r), spring + Math.sin(t) * (arch + r), o); };
    const band = (r0, r1, o) => { for (let k = 0; k < N; k++) { f.B.quad('trim', P(r0, k, o), P(r0, k + 1, o), P(r1, k + 1, o), P(r1, k, o), k * .2, 0, k * .2 + .2, r1 - r0, c, f.n); const t = Math.PI * (k + .5) / N, n = f.t.map((x, j) => -x * Math.cos(t) + (j === 1 ? Math.sin(t) : 0)); f.B.quad('trim', P(r1, k, o), P(r1, k + 1, o), P(r1, k + 1, 0), P(r1, k, 0), k * .2, 0, k * .2 + .2, o, c, n); } };
    if (S.m) { band(0, .1, .035); band(.1, .2, .065); band(.2, .29, .1); } else band(0, .36, S.plaster ? .03 : .012);
    if (S.k) { const q = .13; f.box('trim', m - q, top - .06, -.1, m + q, G - .04, .17, c, ''); f.box('trim', m - q - .05, G - .1, -.05, m + q + .05, G - .02, .2, c, ''); }
  }
}
// Barred or plain dark openings and the small windows with a rail in the wall behind the arches
export function behind(q, h) {
  if (h.k === 'O' || h.k === 'B') q.rect('paint', h.u, h.v, h.u + h.w, h.v + h.h, -.18, DARK);
  if (h.k === 'B') for (let u = h.u + .08; u < h.u + h.w; u += .12) q.box('iron', u - .01, h.v, -.06, u + .01, h.v + h.h, -.04, IRON, '');
}
