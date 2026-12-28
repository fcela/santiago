// Rúa do Pexigo de Abaixo and Rúa do Pexigo de Arriba, from street pictures of November 2017 on Mapillary.
import * as THREE from 'three/webgpu';
import { planTerrace, terrace } from './terrace.js';
const GAL = '#ebebe6', WHITE = '#dcdbd6', DARK = '#26292b', BASE = '#8d8779', CREAM = '#cfc6ad', BLUE = '#7d8794', GREEN = '#24503c';
const times = (n, s) => Array(n).fill(s);
// White render, granite window frames and a tall granite base
const white = (G, U, o = {}) => ({ g: 3.4, G, U, t: 's', f: GAL, p: [.9, BASE, 'fine'], ...o });
const T = {
  // West and south side, from the bend down
  1125224137: [360.5, 280.4, 3.6, '#76746d', { g: 3.4, G: 'D.7:1#24503c', U: [], t: '#5d5b55' }],
  1125224136: [362.4, 286.2, 0, WHITE, { g: 3.4, G: 'G.3:2#26292b D.68:1.2#6a3222', U: ['w3:1.05'], t: CREAM, f: GAL }],
  1125224135: [364.8, 293.5, 0, '#e2e0d8', { g: 3.2, G: 'B.14:1.1#24332c B.46:1.1#24332c D.84:1.2#6a2f22', U: ['wbw:1.05', 'wbw:1.05'], t: CREAM, f: '#24332c', p: [.6, CREAM, 'plaster'] }],
  1125224133: [372.4, 299.2, 0, WHITE, { g: 3.3, G: 'W.2:1#ebebe6 A.7:1.4#4a2c30', U: ['b1:1', 'w2:1'], at: [[.24], [.2, .4]], t: CREAM, f: GAL, y: [[.52, .97, 0, 1, GAL, .5]] }],
  1125224132: [379.5, 301.7, 0, '#ced3d6', { g: 3.4, G: 'B.18:1.1#ebebe6 B.48:1.1#ebebe6 D.82:1#dcdcd6', U: ['wwb:1.1', 'w3:1.1'], at: [[.18, .48, .82], [.18, .48, .82]], t: CREAM, f: GAL }],
  1125224131: [385.3, 304, 0, WHITE, { g: 3.4, G: 'D.2:1.3#26292b B.68:1.4#26292b', U: ['w2:1.15', 'w2:1.1'], t: 's', f: DARK }],
  1125224130: [390.8, 306.1, 0, WHITE, { g: 3.4, G: 'W.28:1#26292b D.74:1.2#5a2a22', U: ['r2:1.05', 'r2:1.05'], t: BLUE, f: GAL, p: [.9, '#9aa1a8', 'plaster'] }],
  1125224129: [399.1, 309.2, 0, WHITE, { g: 3.3, G: 'G.13:2.7#3a2c25 W.34:1#ebebe6 D.5:1.1#26292b W.66:1#ebebe6 D.8:1.1#1f2524 W.93:.8#26292b', U: ['wwwwrr:1.05', 'wwwwrr:1.05'], t: 's', f: GAL }],
  1125224128: [410.9, 309.1, 0, WHITE, white('W.12:1.1#ebebe6 W.3:1.1#ebebe6 D.47:1.1#5a2a22 W.64:1.1#ebebe6 G.86:2.2#3a2c25', ['w5:1.15', 'w5:1.05'], { p: [.5, BASE, 'fine'] })],
  1125224127: [
    [427.1, 308.2, 0, '#c4b48f', { g: 3.2, G: 'W.18:.9#ebebe6 D.5:1#5b574e W.82:.9#ebebe6', U: ['r3:1.05', '0'], t: '#b3a37f', f: GAL, y: [[.02, .98, 1, 1, GAL, .5]], p: [1, '#8c8371', 'plaster'] }],
    [420.5, 305.8, 0, '#a89a83', { g: 3.2, G: '', U: ['0', '0'], p: [1.2, '#6d6a5c', 'plaster'] }]],
  1125224126: [430.9, 313.7, 0, '#a3998f', { g: 3.4, G: 'W.28:1.2#ebebe6 D.78:1#e2e2dc', U: ['w2:1.1', 'w2:1.1'], t: '#8d837a', f: GAL }],
  1125224125: [434.9, 319.6, 6.6, '#857b69', { g: 3.5, G: 'B.2:.9#4a4640 D.5:1#5b4c3c B.8:.9#4a4640', U: ['r3:1'], t: '#756c5c', f: GAL, p: [1.4, '#6f6759', 'plaster'] }],
  1125224124: [438.2, 324.6, 0, '#e2e3e1', { g: 3.2, G: 'D.3:1#1f5a35 W.72:.8#cfcfc9', U: ['r1:1'], at: [[.35]], t: '#cfd0cd', f: GAL }],
  1125224123: [440.8, 328.3, 0, WHITE, { g: 3.2, G: 'B.25:1#ebebe6 D.74:1.4#dfe0dc', U: ['w2:1', 'w2:1'], t: 's', f: GAL, p: [.8, BLUE, 'plaster'] }],
  1125224122: [443.9, 332.5, 0, WHITE, { g: 3.2, G: 'D.14:.9#26292b G.62:2.4#5a3226', U: ['w1:1', 'w1:1', 'w1:1'], at: [[.16], [.16], [.16]], t: 's', f: GAL, y: [[.34, .96, 0, 2, GAL, .7]] }],
  1125224121: [447, 336.9, 0, WHITE, { g: 3.2, G: 'D.25:1#6d7682 W.72:1#5b6570', U: ['w2:1', 'w2:1', 'w2:.9'], t: BLUE, f: GAL, p: [.9, BLUE, 'plaster'] }],
  1125224120: [451.3, 344, 0, '#d6d6d1', { g: 3.4, G: 'B.12:1#e4e4de D.3:1#5b6570 B.52:1.2#e4e4de D.86:1.3#d9dbd8', U: ['w4:1', 'w4:.95'], t: BLUE, f: GAL, p: [.8, BLUE, 'plaster'] }],
  1125224119: [456.7, 352.6, 0, WHITE, white('W.25:1.8#26292b W.6:.9#26292b D.86:1.3#8a7350', ['wwr:1.1', 'wwr:1.05'], { g: 3.6, p: [.5, BASE, 'fine'] })],
  1125083429: [
    [467, 368.4, 0, WHITE, white('B.1:.8#26292b W.26:1.1#26292b W.42:1.1#26292b D.6:1.2#b9bab6 W.76:1.4#26292b D.92:1#4a4038', ['w6:1.2', 'w6:1.1', 'w6:1'], { p: [2.2, BASE, 'fine'] })],
    [451.6, 361.9, 0, WHITE, white('M.07:1.1#dedfdb W.22:1.6#26292b W.38:1.6#26292b W.54:1.6#26292b W.7:1.6#26292b W.88:1.6#26292b', ['w7:1.6', 'w7:1.4'], { p: [2.2, BASE, 'fine'], f: GREEN })]],
  1125083430: [472.2, 385.2, 0, WHITE, white('W.08:1.2#24503c W.24:1.2#24503c d.4:1.5#dcdcd6 W.56:1.8#24503c W.74:1.2#24503c W.92:1.2#24503c', ['w7:1.2', 'w7:1.1'], { f: GREEN, p: [1.5, BASE, 'fine'] })],
  1125083415: [471.1, 404.6, 0, WHITE, white('W.08:1.2#ebebe6 W.24:1.2#ebebe6 d.42:1.5#6a3a22 W.6:1.4#ebebe6 W.76:1.2#ebebe6 W.92:1.2#ebebe6', ['w7:1.3', 'w7:1.1'], { p: [1.5, BASE, 'fine'] })],
  // East side, from the convent wall down
  1125083448: [432.4, 302.2, 0, '#a3937f', { g: 2.6, G: 'D.28:.9#9c5f27 D.82:1.2#1f2022', U: ['b2:1.05', '0'], t: '#93836f', f: '#d6d6d0', y: [[.06, .98, 1, 1, GAL, .6]] }],
  1125083447: [433.6, 308.3, 0, '#c9cbc6', { g: 3.1, G: 'B.35:1.2#26292b D.84:1#1f2524', U: ['w2:1.05', 'w2:1'], t: '#c09a8a', f: '#33403a', p: [.5, '#b39c84', 'fine'] }],
  1125083446: [436.1, 313.9, 0, '#d3d5d3', { g: 3.2, G: 'D.2:1#4c5458 M.66:1.8#1f2524', U: ['r2:1.15', 'w2:1.15'], t: 's', f: GAL }],
  1125083445: [439.2, 318.4, 0, '#8d8a83', { g: 3.2, G: 'D.25:1#26292b W.7:1#3a3f42', U: ['w2:1', 'w2:1'], t: '#7d7a73', f: GAL }],
  1125083444: [442, 322.4, 0, '#7f7b72', { g: 3.2, G: 'D.3:1#26292b W.72:.9#3a3f42', U: ['w2:.9', 'w2:.9'], t: '#6f6b63', f: '#5d5f5d' }],
  1125083443: [444.9, 326.4, 0, '#948a76', { g: 3.1, G: 'W.25:.9#26292b D.78:.9#a3a49e', U: ['w2:1'], t: '#7c7058', f: GAL }],
  1125083442: [447.9, 330.8, 0, '#7e8b94', { g: 3.1, G: 'W.24:.9#ebebe6 D.72:1#5d6a73', U: ['w2:1'], t: '#8d9aa3', f: GAL }],
  1125083441: [450.6, 334.8, 0, '#d9d9d5', { g: 3.1, G: 'D.25:1#5a3226 W.7:1.2#5a3226', U: ['r2:1.05'], t: '#9c5a47', f: GAL, p: [.6, '#9c5a47', 'plaster'] }],
  1125083440: [
    [454.3, 340.1, 0, WHITE, { g: 3.3, G: 'B.2:1.4#26292b B.48:1#26292b O.84:2.2#c9cac6', U: ['b3:1.1', 'b3:1.1'], t: 's', f: GAL, p: [.5, BASE, 'fine'] }],
    [457.4, 344.8, 0, WHITE, { g: 3.3, G: 'O.5:2.2#c9cac6', U: ['b1:1.1', 'b1:1.1'], t: 's', f: GAL }]],
  1125083439: [459, 348.4, 6.3, WHITE, { g: 3.2, G: 'D.2:1#4a2c26 B.68:1#e4e4de', U: ['w2:1'], t: 's', f: GAL, p: [.6, '#a39d90', 'plaster'] }],
  1125083438: [461.5, 354.4, 6.6, WHITE, { g: 3.3, G: 'D.2:1.4#1f6a45 W.55:1#ebebe6 W.82:1#ebebe6', U: ['w3:1.6'], t: 's', f: GAL, p: [.7, '#a39d90', 'plaster'] }],
  1125083437: [465.6, 361.3, 0, '#d2ccba', { g: 3.4, G: 'D.12:.9#2b2a28 B.45:.9#26292b B.78:.9#26292b', U: ['w3:1.1'], t: '#b39c7c', f: GAL, p: [1.4, '#94826a', 'fine'] }],
  1125083436: [469.9, 366.2, 0, WHITE, { g: 3.4, G: 'G.34:2.5#a3a3a6 D.8:1.1#3a2622', U: ['w2:1.1', 'w2:1.1'], t: 's', f: GAL }],
  1125083435: [
    [473.5, 370.5, 0, WHITE, { g: 3.4, G: 'd.4:1.5#dcdcd6', U: ['w2:1.1', 'w2:1.1'], t: 's', f: GAL, p: [1, '#6b6863', 'plaster'] }],
    [478.8, 369.6, 0, WHITE, { g: 3.4, G: 'D.2:1#8a7350', U: ['w3:1.1', 'w3:1.1'], t: 's', f: GAL, p: [1, '#6b6863', 'plaster'] }]],
  1125083432: [478, 385.9, 7, '#e2e3e0', { g: 3.4, G: 'W.17:1#5f7066 D.5:1#5f7066 W.83:1#5f7066', U: ['w3:1'], t: '#75857a', f: GAL, p: [.6, '#75857a', 'plaster'], e: [.17, .5, .83].map(u => [u - .06, u + .06, 0, 0, '#75857a', 0, .22, 'plaster', .03]) }],
  1125083431: [477.6, 392.2, 6.4, '#d9dad6', { g: 3.2, G: 'D.25:.9#8a4a2a W.7:1.3#26292b', U: ['w1:1.1'], at: [[.35]], t: '#c9cac6', f: DARK }],
  1119040762: [477.3, 396.4, 6.4, '#8d8779', { g: 3.2, m: 'fine', G: 'D.24:1#1f2f2a R.72:1.3#dcdcd6', U: ['w2:1'], t: 's', f: '#1f2f2a' }],
  203300017: [
    [475.3, 406.7, 0, '#b0aca3', { g: 3.4, G: 'W.08:1.6#ebebe6 W.25:.9#ebebe6 W.4:.9#ebebe6 d.58:1.6#dcdcd6 W.75:.9#ebebe6 W.92:.9#ebebe6', U: times(3, 'w6:1.1'), t: 's', f: GAL, y: [[.02, .16, 0, 1, GAL, .5]], p: [.8, BASE, 'fine'] }],
    [476, 416, 0, '#b0aca3', { g: 3.4, G: 'W.3:2#ebebe6 d.75:1.4#3a2c25', U: times(3, 'w1:1.4'), t: 's', f: GAL, w: [[.52, .99, 2.7, '#d9b23a', .9]] }]],
  // Pexigo de Arriba, upper part
  1125224108: [355.5, 337.1, 0, '#c9cac7', { g: 3.2, G: 'D.14:1#ebebe6 W.35:1#ebebe6 D.6:1#26292b W.85:1#ebebe6', U: ['r4:1.05', 'w4:1.05'], t: '#a9abaa', f: GAL }],
  1125224109: [361.2, 343.4, 0, '#d2d2cd', { g: 3.2, G: 'D.25:1#4a3a2c W.7:1#ebebe6', U: ['w3:1', 'w3:1'], t: 's', f: GAL }],
  1125224110: [365.3, 348.6, 0, '#bfbdb6', { g: 3.4, G: 'O.26:2.2#26292b B.62:.9#26292b B.86:.9#26292b', U: ['w3:1', 'w3:1'], t: 's', f: GAL }],
  1125224111: [369.6, 353.7, 0, WHITE, { g: 3.3, G: 'D.2:1#4a3a2c W.5:.9#ebebe6 W.8:.9#ebebe6', U: ['r3:1.05', 'r3:1.05'], t: 's', f: GAL }],
  1125224112: [374.6, 360.3, 0, WHITE, { g: 3.3, G: 'W.14:.9#26292b D.38:1#4a3a2c W.62:.9#26292b W.86:.9#26292b', U: ['r4:1.05', 'r4:1.05'], t: 's', f: GAL }],
  1125083421: [382.7, 371.4, 0, '#d2d4d1', { g: 3.4, gc: '#8d8779', G: 'R.32:2.6#d6d6d1 D.8:1#5d5f5d', U: ['w3:1', 'w3:1'], t: '#c0c2bf', f: GAL }],
  1125083419: [386.6, 380.5, 0, WHITE, { g: 2.9, G: 'D.25:.9#5a3226 W.7:.8#ebebe6', U: ['w2:.85'], t: '#c9cac6', f: GAL, p: [.6, '#9c5a47', 'plaster'] }],
  1125083418: [390.1, 385, 0, WHITE, white('B.3:1.3#26292b B.74:1.3#26292b', ['w2:1.2', 'w2:1.2'])],
  // Pexigo de Arriba, both sides of the slope
  1125083417: [
    [395.8, 389.9, 0, WHITE, white('B.2:1.3#26292b W.52:1.2#ebebe6 D.84:1.1#26292b', ['w3:1.2', 'w3:1.2'])],
    [402.6, 395.1, 0, WHITE, white('B.25:1.6#26292b G.7:2.6#26292b', ['wr:1.15', 'wr:1.15'], { p: [2.4, BASE, 'fine'] })]],
  1125083416: [417, 402.6, 0, WHITE, white('B.09:3#26292b D.23:1.1#26292b W.36:1.3#ebebe6 W.48:1.1#ebebe6 D.62:1.1#26292b W.76:1.3#ebebe6 G.9:2.2#26292b', ['w8:1.2', 'w8:1.2'], { p: [.7, BASE, 'fine'] })],
  1125083434: [432.8, 410.4, 0, WHITE, white('W.12:1.2#24503c W.38:1.4#24503c B.65:1#26292b D.88:1.1#26292b', ['w4:1.2', 'w4:1.1'], { f: GREEN, p: [1.4, BASE, 'fine'] })],
  203300012: [
    [448.1, 418.8, 0, WHITE, white('W.07:1.1#24503c D.2:1.2#26292b W.34:1.2#24503c W.48:1.2#24503c D.64:1.2#26292b W.8:1.2#24503c W.93:1.1#24503c', ['w8:1.1', 'w8:1.1'], { f: GREEN, p: [1.2, BASE, 'fine'] })],
    [468.1, 416.8, 0, WHITE, white('W.35:2.2#24503c D.82:1#24503c', ['w2:1.5', 'w2:1.5'], { f: GREEN })]],
  187841053: [394.9, 395, 0, WHITE, white('G.12:2.4#26292b W.3:1.3#ebebe6 W.46:1.1#ebebe6 D.6:1.1#26292b W.75:1.3#ebebe6 G.9:2.2#26292b', ['w6:1.2', 'w6:1.1'], { p: [2.2, BASE, 'fine'] })],
  1106467757: [410.1, 404.4, 0, WHITE, white('W.08:1.3#ebebe6 d.25:1.1#dcdcd6 W.42:1.1#ebebe6 W.57:1.1#ebebe6 D.74:1.1#26292b W.9:1.3#ebebe6', ['w6:1.2', 'w6:1.1'], { p: [1.8, BASE, 'fine'] })],
  1106467756: [426.9, 412.7, 0, WHITE, white('W.08:1.8#ebebe6 B.24:1#26292b D.38:1.1#26292b W.52:1.1#ebebe6 W.66:1.1#ebebe6 D.79:1.1#dcdcd6 G.92:2.2#26292b', ['w7:1.5', 'w7:1.3'], { p: [1.4, BASE, 'fine'] })],
  1125083433: [441.7, 420.4, 0, '#d6d9d3', { g: 3.6, G: 'R.14:2#a3a5a3 O.36:1.3#4a4740 B.62:2.4#5d5f5d B.88:1.2#5d5f5d', U: ['w5:1.4', 'w5:1.4'], t: '#c6c9c3', f: GAL, p: [.6, BLUE, 'plaster'] }],
};
// Rubble garden walls facing the houses: height above the lane, then the corners x, z
const WALLS = [
  [4.7, 356.8, 255.6, 368.1, 293.8, 404.7, 307.3, 461.5, 287.5],
  [5.4, 328.4, 310.8, 343, 332.7, 363.5, 350.2, 382.9, 382.1, 318, 420.2, 290.3, 372.2],
];
const HALF = .3, lin = (h, a) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, RUBBLE = lin('#a2a59c', .6), COPING = lin('#8b8a68', .6);
// Calls f(x, z, x, z, height) for every stretch of wall of about 2.5 m
const stretches = f => { for (const [h, ...p] of WALLS) for (let i = 2; i < p.length; i += 2) { const [a, b, c, d] = p.slice(i - 2), n = Math.ceil(Math.hypot(c - a, d - b) / 2.5), at = t => [a + (c - a) * t, b + (d - b) * t]; for (let k = 0; k < n; k++) f(...at(k / n), ...at((k + 1) / n), h); } };
export function planRowPexigo(W) {
  planTerrace(W, T);
  W.barriers = W.barriers.filter(b => !WALLS.some(w => b.p.some((v, i) => i % 2 === 0 && Math.hypot(v - w[3], b.p[i + 1] - w[4]) < .3)));
  stretches((a, b, c, d) => { const n = Math.ceil(Math.hypot(c - a, d - b) / .4); for (let i = 0; i <= n; i++) W.disc(a + (c - a) * i / n, b + (d - b) * i / n, .35); });
}
export function rowPexigo(B, K, W, c) {
  terrace(B, K, W, c, T); let run = 0;
  stretches((a, b, x, z, h) => {
    const l = Math.hypot(x - a, z - b), nx = -(z - b) / l, nz = (x - a) / l, ya = W.ground(a, b), yb = W.ground(x, z), P = (s, t, y) => [(t ? x : a) + nx * s * HALF, y, (t ? z : b) + nz * s * HALF];
    for (const s of [1, -1]) B.quad('rubble', P(s, s < 0, (s < 0 ? yb : ya) - 1), P(s, s > 0, (s < 0 ? ya : yb) - 1), P(s, s > 0, (s < 0 ? ya : yb) + h), P(s, s < 0, (s < 0 ? yb : ya) + h), run, 0, run + l, h + 1, RUBBLE, [nx * s, 0, nz * s]);
    B.quad('rubble', P(1, 0, ya + h), P(1, 1, yb + h), P(-1, 1, yb + h), P(-1, 0, ya + h), run, 0, run + l, .6, COPING, [0, 1, 0]); run += l;
  });
}
