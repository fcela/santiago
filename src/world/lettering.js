// Capital letters drawn as strokes, for signs and awnings that can be read in photographs. text(K, f, 'NAME', u, v, height, { w, r, c, slant }): u, v lower left corner on the frame f; returns the width.
// Each letter is a list of strokes on a grid 1 high; the number in front is its width.
const arc = (cx, cy, rx, ry, a, b, n = 6) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]; });
const L = {
  A: [.7, [[0, 0], [.35, 1], [.7, 0]], [[.13, .36], [.57, .36]]], D: [.66, [[0, 0], [0, 1], [.2, 1], ...arc(.2, .5, .46, .5, 90, -90), [0, 0]]], E: [.52, [[.52, 0], [0, 0], [0, 1], [.52, 1]], [[0, .52], [.44, .52]]], K: [.62, [[0, 0], [0, 1]], [[.6, 1], [0, .4]], [[.2, .6], [.62, 0]]],
  V: [.68, [[0, 1], [.34, 0], [.68, 1]]], I: [.06, [[.03, 0], [.03, 1]]], Ñ: [.66, [[0, 0], [0, 1], [.66, 0], [.66, 1]], [[.14, 1.16], [.26, 1.24], [.4, 1.17], [.52, 1.25]]],
  C: [.66, arc(.37, .5, .37, .5, 50, 310, 12)],
  N: [.66, [[0, 0], [0, 1], [.66, 0], [.66, 1]]], O: [.74, arc(.37, .5, .37, .5, 0, 360, 14)], Q: [.74, arc(.37, .5, .37, .5, 0, 360, 14), [[.45, .25], [.76, -.06]]], R: [.6, [[0, 0], [0, 1], [.32, 1], ...arc(.32, .74, .26, .26, 90, -90), [0, .48]], [[.3, .48], [.6, 0]]],
  S: [.54, [...arc(.27, .74, .26, .26, 40, 270), ...arc(.27, .24, .27, .24, 90, -140)]], T: [.62, [[0, 1], [.62, 1]], [[.31, 1], [.31, 0]]], U: [.62, [[0, 1], [0, .3], ...arc(.31, .3, .31, .3, 180, 360), [.62, 1]]],
};
export function text(K, f, s, u, v, h, { w = .012, r = .012, c, gap = .18, slant = 0 } = {}) { const u0 = u; for (const q of s) { const l = L[q]; if (!l) { u += h * .4; continue; } for (const P of l.slice(1)) for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]]; K.rod(f, [u + (a[0] + a[1] * slant) * h, v + a[1] * h, w], [u + (b[0] + b[1] * slant) * h, v + b[1] * h, w], r, 'paint', 4, c); } u += (l[0] + gap) * h; } return u - u0; }
