// Crossing of Avenida de Lugo by Rúa dos Concheiros, from the aerial picture and street pictures of 2024 and 2026 on Mapillary: one level surface of dark exposed aggregate without kerbs, crossed by two sets of pale granite
// bands six metres apart, oaks in round openings at the crossings of the bands, lawns in the diamonds beside the new block, and round lamps on cables between slim poles. Which poles the cables join is partly assumed.
import * as THREE from 'three/webgpu';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const AREA = [[944, -411], [956, -411], [960, -400], [976, -398], [981.5, -408.5], [986.5, -408.5], [996, -408.5], [1004, -406], [1012, -411], [1022, -411.5], [1029, -427], [1031.4, -432.2], [1024, -435.6], [1011.6, -462.6], [1003, -473], [1000, -489], [992, -489], [991.6, -467.5], [978, -467.5], [977.6, -489], [965, -489], [962.8, -463], [954, -452], [950, -440]];
const LAWN = [[1000.4, -452.5], [1008.7, -464], [1016, -450], [1019.5, -441], [1013, -436], [1007, -431], [1003.8, -438.5]];
const POLES = [[966, -437], [978.8, -458.4], [994, -459.6], [982, -417], [997, -419.4], [1014, -431.5]], CABLES = [[0, 1], [1, 2], [0, 3], [3, 4], [4, 5], [2, 4]];
const inside = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > z !== e > z && x < (d - a) * (z - b) / (e - b) + a) c = !c; } return c; };
// The two sets of bands: direction across them in degrees, distance of the first one, number
const BANDS = [[33, 550.6, 17], [139, -1078.2, 19]];
const strips = f => { for (const [t, d0, n] of BANDS) { const r = t * Math.PI / 180, nx = Math.cos(r), nz = Math.sin(r), mid = 985 * -nz - 445 * nx; for (let k = 0; k < n; k++) { const d = d0 + 6 * k, at = s => [nx * d - nz * (mid + s), nz * d + nx * (mid + s)]; let from = null; for (let s = -80; s <= 80; s += .5) { const ok = inside(AREA, ...at(s)); if (ok && from === null) from = s; if (!ok && from !== null) { if (s - from > 2) f([...at(from), ...at(s - .5)]); from = null; } } } } };
export function crossingSurface(line, fill) {
  fill([AREA.flat()], 'aggregate'); fill([LAWN.flat()], 'grass'); strips(l => line(l, .85, 'slab'));
  for (const l of [[983.6, -475, 987.3, -451, 988.7, -434, 991.6, -409], [986.4, -475, 986.6, -453, 987.6, -434, 989, -409], [978.5, -467, 979.4, -447, 982.2, -425, 983, -412], [992.5, -470, 993.6, -455, 994.9, -435, 996.7, -415]]) line(l, .3, 'slab');
}
export function planCrossing(W) {
  const here = (x, z) => inside(AREA, x, z), c = W.city; W.points.crossing = W.points.crossing.filter(p => !here(p[0], p[1])); c.zebra = c.zebra.filter(p => !here(p[0], p[1])); c.paint = c.paint.filter(p => !here(p[0], p[1]));
  for (const t of W.trees) if (here(t[0], t[1]) && t[1] < -412) { t[2] = 9 + Math.abs(t[0] * 7 + t[1] * 3) % 1.8; t[4] = 2.7; t[5] = 1; }
  for (const [x, z] of POLES) W.disc(x, z, .2);
}
export function crossing(B, K, W) {
  const f = { B, p: (x, y, z) => [x, y, z], n: [0, 1, 0] }, near = K.fine !== false, GREY = lin('#55585a', .2), DARK = lin('#26282a'), H = 9.2, top = POLES.map(([x, z]) => [x, W.ground(x, z) + H, z]);
  for (const [i, [x, z]] of POLES.entries()) { const y = W.ground(x, z); K.rod(f, [x, y - .1, z], [x, y + 3, z], .1, 'metal', near ? 12 : 5, GREY); K.rod(f, [x, y + 3, z], top[i], .075, 'metal', near ? 10 : 5, GREY); }
  for (const [i, j] of CABLES) { const a = top[i], b = top[j], n = near ? 12 : 4, q = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - .05 - 3.2 * t * (1 - t), a[2] + (b[2] - a[2]) * t]; for (let k = 0; k < n; k++) K.rod(f, q(k / n), q((k + 1) / n), .012, 'iron', 4, DARK);
    for (const t of Math.hypot(a[0] - b[0], a[2] - b[2]) > 24 ? [.33, .67] : [.5]) { const [x, y, z] = q(t); for (const [u, v, r] of [[0, -.14, .05], [-.14, -.2, .2], [-.2, -.34, .29], [-.34, -.38, .25]]) K.rod(f, [x, y + u, z], [x, y + v, z], r, 'metal', near ? 14 : 6, GREY); } }
}
