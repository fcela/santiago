// Upper end of Avenida de Rodríguez de Viguri and the first houses of Rúa dos Salgueiriños and the avenue to A Coruña, from street pictures of 2023 to 2026 on Mapillary: the telephone exchange with its row of tall arches, the blocks with
// white galleries and the dark red ones beside it, the brick-red restaurant with its yellow arches, the filling station, the old slate house at the corner and the grey blocks above. Rows as in terrace.js.
// Sides that no picture shows repeat the seen ones in a plainer form.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { text } from './lettering.js';
import { planTerrace, terrace } from './terrace.js';
import { lineRoof } from './valdedeusroof.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const SASH = '#eceae5', RED = '#84525a', DRAB = '#7d6c5c', CLAD = '#b9b4ab', GREY = '#9d9d9b', SLATE = '#6d5a47', BRICK = '#8f3a25', NAVY = '#1d222b', TILE = '#b39d83', BARE = '#a8917a';
const EXCHANGE = 130069144, CANOPY = 1291315074, SHOP = 555716062, GRILL = 555716060, GABLE = 1115328507;
// Dark red blocks: pairs of windows on both sides of a glazed stair
const red = (x, z) => [x, z, 0, RED, { g: 3, f: SASH, G: 'W.1:1.5 W.27:1.5 W.73:1.5 W.9:1.5', U: Array(4).fill('w4:1.5'), at: Array(4).fill([.1, .27, .73, .9]), y: [[.43, .57, 0, 3, '#d5d8d8', .05]] }];
const blank = (x, z, c, at = 0) => [x, z, 0, c, { g: 2.9, f: SASH, G: at ? `W${at}:.5` : '', U: Array(4).fill(at ? 'w1:.5' : '0'), ...(at ? { at: Array(4).fill([+at]) } : {}) }];
// White glazing over the whole front between thin plaster bands
const office = (x, z) => [x, z, 0, '#d2cfc7', { g: 3.1, f: SASH, G: 'F.17:5 F.5:5 F.83:5', U: ['0', '0', '0'], y: [[.02, .98, 0, 2, SASH, .05]] }];
const grey = (x, z, h, n, y, G) => [x, z, h, GREY, { m: 'fine', g: 3, f: SASH, G, U: Array(5).fill(`w${n}:1.3`), y: y.map(([a, b]) => [a, b, 0, 4, SASH, .7]) }];
const T = {
  130069136: [[1068.7, -1052, 0, TILE, { m: 'fine', g: 3.6, gm: 'plaster', gc: '#c9c3b6', f: SASH, j: .7, G: 'S.07:3.4#3c4348 D.15:1.2#55585a S.25:3.4#3c4348 S.37:3.4#8a2f2c D.46:1.2#55585a S.56:3.4#3c4348 S.68:3.4#3c4348 D.77:1.2#55585a S.88:3.6#3c4348', U: Array(3).fill('w10:1.3'), y: [[.1, .22, 0, 2, SASH, .6], [.42, .54, 0, 2, SASH, .6], [.74, .86, 0, 2, SASH, .6]] }],
    [1058.3, -1071, 0, TILE, { m: 'fine', g: 3.6, gm: 'plaster', gc: '#c4b393', f: SASH, G: 'G.14:2.4#a8987a G.38:2.4#a8987a G.62:2.4#a8987a G.86:2.4#a8987a', U: Array(3).fill('w3:1.3'), at: Array(3).fill([.12, .6, .88]), y: [[.3, .46, 0, 2, SASH, .5]] }]],
  [EXCHANGE]: [[1026.6, -1094.9], [1058, -1092.8], [1034.1, -1077.8], [1004.8, -1071], [999.4, -1079.3]].map(([x, z], i) => [x, z, 0, BARE, { m: 'fine', g: 4.2, gc: '#93705f', f: '#274a3c', G: i === 0 ? 'F.075:3.4#36594b F.93:3#36594b' : i === 1 ? 'D.66:2.2#1f4033' : '', U: ['0', '0', '0', '0'] }]),
  130069146: [office(1030.1, -1106.3), blank(1031.8, -1116.6, DRAB)], 130069152: [office(1042.1, -1120), blank(1043.8, -1130.3, DRAB, '.62')],
  130069147: [red(1038.3, -1146.3), blank(1042.1, -1136.3, DRAB), red(1031.4, -1137.4)], 1232763466: [red(1024, -1157.4), red(1017, -1148.5)], 1232763467: [red(1009.9, -1168.3), blank(999.4, -1169.2, RED), red(1003, -1159.4)],
  // Empty stone workshop behind a fence
  232370594: [[1122.4, -1157.5, 0, SLATE, { m: 'rubble', g: 3.4, f: '#c9c9c2', G: 'W.15:1.3 D.35:1.2#2f4a3c W.6:1.3 W.85:1.3', U: ['0'] }], [1127.2, -1175.3, 0, SLATE, { m: 'rubble', g: 2.2, f: '#d6d6d0', G: '', U: ['w4:3.4'], at: [[.14, .38, .62, .86]] }]],
  [GABLE]: [[1305.1, -1195.3, 0, '#cfc3bd', { g: 3.2, f: SASH, G: 'D.12:1#5a3c2a S.4:2.6#6d7072 G.78:2.6#8d9294', U: ['bwwb:1.4'] }], [1292.7, -1187.2, 0, '#c3ab7c', { g: 2.9, f: SASH, G: '', U: ['w3:1.3'], at: [[.24, .47, .76]], e: [[0, 1, 0, 0, '#c3ab7c', .78, 1, 'slats'], [0, .17, 0, 0, '#c3ab7c', 0, .78, 'slats']] }]],
  [GRILL]: [[1035.1, -1229.3, 5.6, BRICK, { m: 'fine', g: 3.6, f: '#3a3d3e', G: 'F.13:3.2#2c3032 D.3:1.1#2c3032', U: [], a: [[0, 1, 1.25, 1.33, '#cfc9c2'], [0, 1, 5.4, 5.6, '#c8c6c0']] }], [1048.5, -1216.6, 0, BRICK, { m: 'fine', g: 3.6, f: '#3a3d3e', G: '', U: [], a: [[0, 1, 5.4, 5.6, '#c8c6c0'], [.12, .78, .7, 3.1, '#5f93bd']] }], ...[[1049.3, -1235], [1036, -1247.7]].map(([x, z]) => [x, z, 0, BRICK, { m: 'fine', g: 3.6, G: 'D.3:1.1#2c3032', U: [], a: [[0, 1, 5.4, 5.6, '#c8c6c0']] }])],
  [SHOP]: [[1043.5, -1290.7, 3.9, NAVY, { m: 'plaster', g: 3.1, f: '#2b2e33', G: 'S.13:5.6#1d2026 S.37:5.6#1d2026 F.56:2.4#1d2026 S.78:8#1d2026', U: [], n: [[0, 1, 3.05, 3.85, NAVY], [0, 1, 3.85, 3.9, '#c4392c']] }]],
  1115328591: [[1067.8, -1321, 0, '#b8b2a8', { m: 'plaster', g: 4.6, gm: 'fine', gc: CLAD, f: SASH, G: 'B.1:1 B.3:1 B.5:1 B.7:1 B.9:1', U: Array(3).fill('w11:1.25'), a: [[0, 1, 11.7, 11.9, '#8e8880']] }], [1068.3, -1304, 0, '#b8b2a8', { m: 'plaster', g: 4.6, gm: 'fine', gc: CLAD, f: SASH, G: 'B.2:.8 B.5:.8 B.8:.8', U: Array(3).fill('w4:1.2'), at: Array(3).fill([.14, .34, .66, .86]), a: [[0, 1, 11.7, 11.9, '#8e8880']] }]],
  // Old house of slate masonry at the corner: whitewashed side with corbels
  1117272052: [[1064.4, -1360.9, 8.4, SLATE, { m: 'rubble', g: 2.4, gc: '#a98a88', f: SASH, t: '#8c8378', G: 'B.08:1 B.27:1 D.5:1.3#1f5a3c B.7:1.2 B.9:1.3', U: ['wwww:1,1,1.2,1.3', 'wwww:1,1,1.2,1.3'], at: [[.08, .27, .7, .9], [.08, .27, .7, .9]] }], [1065.4, -1352.6, 0, '#c3c0b8', { g: 2.3, gc: '#55534e', f: SASH, G: 'B.62:1.1 B.85:1', U: ['w1:1.1', '0'], at: [[.64], []] }]],
  1117272051: [1069.9, -1371, 0, '#d4d2cb', { g: 4.9, gc: '#e0dfda', f: '#4a3a30', j: .8, G: 'D.86:1.3#2f2a27', U: ['w3:1.5', 'w3:1.5', 'w3:1.5'], e: [[.05, .95, 0, 2, '#a5835a', .34, .82, 'fine', .02]] }],
  1117272050: [1076.5, -1383.4, 0, '#cfcfca', { g: 4.9, gm: 'plaster', gc: '#b9b8b2', f: SASH, j: .8, G: 'S.15:5.2#255a4c F.36:2.2#255a4c D.49:1#8b8f90 D.62:1#6a5d50 R.75:2.3#8d8a84 R.9:1.6#8d8a84', n: [[.01, .44, 2.95, 3.65, '#6f2a68']], U: ['wwwww:1.5', 'wwwww:1.5', 'wwwww:1.5'], y: [[.1, .28, 0, 2, '#b7bcc0', .6], [.56, .74, 0, 2, '#b7bcc0', .6]] }],
  1277949891: [1083.8, -1396.9, 0, '#a59d92', { g: 5.1, gc: '#8f8f90', f: SASH, j: .8, t: '#b3aca0', G: 'S.2:3.2#3a2f2b D.55:1.1#d9d9d5 R.84:2.9#5a5d60', k: [[.44, .66, '#5a2f25', 0, '#5a2f25']], U: ['w3:1.3', 'w3:1.3', 'w3:1.3'] }],
  1277949888: [1093.8, -1415.6, 0, '#a59f95', { m: 'fine', g: 4.3, f: SASH, j: .9, G: 'S.06:3#3c4348 D.14:1.1#3a2c24 S.25:3.2#8a2f2c R.37:3#7d8082 S.5:3.4#3c4348 R.63:3#6d6f70 D.75:1.1#3a2c24 S.88:3.6#1d3a33', n: [[.8, .97, 3, 3.9, '#26302e']], U: Array(4).fill('w10:1.1') }],
  1115328506: [[1107.5, -1309.9, 0, '#b5b4af', { m: 'fine', g: 5.6, gm: 'plaster', gc: '#86a9bf', f: SASH, j: .7, G: 'S.25:2.6#3c4348 D.48:1#4a4d50 S.78:2.8#3c4348', U: Array(4).fill('w1:1.2'), at: Array(4).fill([.9]) }], [1117.9, -1312.1, 0, '#a5a7a8', { m: 'fine', g: 4.2, gm: 'plaster', gc: '#8d9294', f: SASH, j: .7, G: 'S.2:2.6#3c4348 D.45:1.2#4a3a30 S.72:3#3c4348', U: Array(4).fill('w4:1.3'), y: [[.62, .8, 0, 3, SASH, .6]] }]],
  130069151: [[1129.6, -1382.1, 0, '#cfd0cd', { m: 'fine', g: 6, gm: 'plaster', gc: '#6f7376', f: '#4a4f54', G: 'D.06:1.3#3a3d40 D.2:1.3#3a3d40 D.34:1.3#3a3d40 D.48:1.3#3a3d40 D.62:1.3#3a3d40 D.76:1.3#3a3d40 D.9:1.3#3a3d40', U: Array(4).fill('w26:1.9'), e: Array.from({ length: 14 }, (_, i) => [i / 13 - .0012, i / 13 + .0012, 0, 3, '#8f9294', 0, 1]) }], [1108.9, -1328.9, 0, '#a8a8a5', { m: 'fine', g: 6, f: '#3c4348', G: 'G.68:3#b9bcbc', U: ['w1:1.4', 'w1:1.4', 'w1:1.4', 'w1:1.4'], at: Array(4).fill([.3]) }]],
  1277949902: [grey(1167, -1308.3, 0, 6, [[.12, .27], [.62, .77]], 'W.1:1.3 W.3:1.3 D.5:1.4#4a4d50 W.7:1.3 W.9:1.3'), grey(1174.6, -1290.3, 0, 7, [], 'W.1:1.3 W.3:1.3 W.5:1.3 W.7:1.3 W.9:1.3'), grey(1159, -1298.8, 0, 2, [], '')],
  130069139: [grey(1188.3, -1317.8, 0, 7, [[.1, .24], [.7, .84]], 'W.1:1.3 W.3:1.3 D.5:1.4#4a4d50 W.7:1.3 W.9:1.3'), grey(1195.9, -1299.7, 0, 6, [], 'W.1:1.3 W.3:1.3 W.5:1.3 W.7:1.3 W.9:1.3'), grey(1201.9, -1317.3, 0, 2, [], '')],
  130069140: [[1199.8, -1390.5, 0, '#b3b0a9', { m: 'fine', g: 4, f: SASH, G: 'S.06:4#7a4a30 F.12:2.6#8fb0a8 S.25:4#3c4348 S.4:4#3c4348 D.5:1.6#3a3d40 S.62:4#3c4348 S.76:4#3c4348 S.9:4#3c4348', U: Array(7).fill('w20:1.9') }], [1186, -1395.9, 0, '#b3b0a9', { m: 'fine', g: 4, f: SASH, G: 'W.1:1.9 W.3:1.9 W.5:1.9 W.7:1.9 W.9:1.9', U: Array(8).fill('w20:1.9') }]]
};
const find = (W, id) => W.buildings.find(b => b.id === id);
// Avenue to A Coruña north of the square, forecourt of the filling station, yard of the restaurant and the small roundabout, traced from the aerial photograph
const MEDIANS = [[993, -1258, 1006, -1285, 1020.6, -1313, 1037, -1344, 1057, -1387, 1082.4, -1440, 1110, -1498], [1017, -1283, 1036, -1323, 1048, -1345, 1068, -1385, 1095, -1440, 1122, -1498]];
export function viguriArribaSurface(line, fill) {
  fill([[1055, -1345, 1061.1, -1354.8, 1086.6, -1402.1, 1116.4, -1457.7, 1138, -1500, 1120, -1500, 1078, -1405]], 'slab');
  fill([[980, -1271, 1003, -1309, 1019.5, -1346, 1037, -1388, 1055, -1426, 1092, -1500, 1134, -1500, 1097, -1429, 1083, -1402, 1068.5, -1375, 1058, -1355, 1055, -1345, 1041.6, -1315, 1025, -1289, 1022, -1268, 1022, -1252, 1008.5, -1246]], 'asphalt');
  fill([[1025, -1289, 1022, -1268, 1034, -1264.7, 1055, -1271, 1057, -1277, 1059, -1302, 1041.6, -1315]], 'asphalt'); fill([[1022, -1268, 1034, -1265, 1055, -1271, 1057, -1277, 1068, -1258, 1066, -1230, 1060, -1219, 1055.6, -1219.5, 1043.1, -1250.5, 1028.9, -1244.8, 1022, -1252]], 'asphalt'); fill([[1057, -1277, 1068, -1258, 1068.6, -1280, 1066.4, -1299.4, 1059, -1302]], 'concrete');
  const disc = (x, z, r) => Array.from({ length: 28 }, (_, i) => [x + r * Math.cos(i * Math.PI / 14), z + r * Math.sin(i * Math.PI / 14)]).flat();
  fill([[1054, -1344, 1058, -1354, 1076, -1347, 1085, -1338, 1094, -1335, 1140, -1324, 1138, -1316, 1094, -1326, 1076, -1338]], 'asphalt'); fill([disc(1090.6, -1347, 10)], 'asphalt'); fill([[1096, -1341, 1100, -1344, 1136, -1421, 1129, -1424]], 'asphalt'); fill([disc(1090.6, -1347, 7)], 'grass'); fill([disc(1090.6, -1347, 4.6)], 'paver');
  for (const m of MEDIANS) { const l = [], r = []; for (let i = 0; i < m.length; i += 2) { l.push(m[i] - .6, m[i + 1]); r.unshift(m[i] + .6, m[i + 1]); } fill([[...l, ...r]], 'grass'); }
}
export function planViguriArriba(W) {
  for (const p of MEDIANS) W.barriers.push({ k: 'hedge', h: .8, p, d: .4, far: 1 });
  W.trees.push(...[[1047, -1322, 8], [1049, -1329, 9], [1052, -1335, 9], [1058, -1333, 8], [1064, -1329, 8]].map(([x, z, h]) => [x, z, h, 0]));
  planTerrace(W, T); for (const id of [EXCHANGE, GRILL, SHOP]) { const b = find(W, id); b.roof = null; }
  const g = find(W, GABLE); lineRoof(g, [[1287.2, -1175.8], [1301.2, -1169.2], [1312.2, -1191.9], [1298.1, -1198.6]], 3.4, .02);
  const b = find(W, CANOPY); b.skip = () => true; b.roof = null; b.h = -3; b.fit = b.done = 1; b.flush = () => true; W.fill([b.r[0]], 0);
}
// Tall arched bay between two piers: u0…u1 clear width, v0 foot, v1 crown, d how far the piers stand out
function bay(B, f, u0, u1, v0, v1, top, d, c, back, mat) {
  const r = (u1 - u0) / 2, m = (u0 + u1) / 2, n = 10, s = v1 - r, at = i => { const a = Math.PI * (1 - i / n); return [m + r * Math.cos(a), s + r * Math.sin(a)]; }, N = f.n;
  f.rect(mat, u0, v0, u1, v1, .03, back);
  for (let i = 0; i < n; i++) { const [a, b] = at(i), [e, g] = at(i + 1), mid = Math.PI * (1 - (i + .5) / n), q = [-Math.cos(mid), -Math.sin(mid)]; B.quad('fine', f.p(a, b, d), f.p(e, g, d), f.p(e, top, d), f.p(a, top, d), a, b, e, top, c, N); B.quad('fine', f.p(a, b, 0), f.p(e, g, 0), f.p(e, g, d), f.p(a, b, d), 0, 0, .3, d, c, [f.t[0] * q[0], q[1], f.t[2] * q[0]]); }
}
function exchange(B, K, W) {
  const b = find(W, EXCHANGE), c = lin(BARE, .5), brown = lin('#8a6a58', .4), green = lin('#1f4a3c'), glass = lin('#a9b7bd');
  const n = Frame.wall(B, 1055.9, -1101.6, 997.3, -1088.2, b.y), e = Frame.wall(B, 1060, -1083.9, 1055.9, -1101.6, b.y), H = b.h + .5, V0 = 4.3, V1 = 13.6, D = .75;
  const row = (f, u0, u1, k, mat, col) => { const s = (u1 - u0) / k, w = .5; for (let i = 0; i < k; i++) { const u = u0 + i * s; bay(B, f, u + w / 2, u + s - w / 2, V0, V1, H, D, c, col, mat); }
    for (let i = 0; i <= k; i++) { const u = u0 + i * s, a = Math.max(u0, u - w / 2), z = Math.min(u1, u + w / 2); f.box('fine', a, V0, 0, z, H, D, c, 'b'); f.box('fine', a, V0 - .5, 0, z, V0, D * .66, c, 'b'); f.box('fine', a, V0 - .9, 0, z, V0 - .5, D * .33, c, 'b'); } f.box('fine', u0, H, -.6, u1, H + .12, D + .05, c, ''); };
  row(n, 0, n.length, 24, 'fine', brown); row(e, 9.2, e.length, 3, 'paint', green);
  const s = (e.length - 9.2) / 3; for (let i = 0; i < 3; i++) for (const v of [5.9, 11.3]) for (const k of [0, 1]) { const u = 9.2 + i * s + s / 2 - 1.05 + k * 1.1; e.rect('pane', u, v, u + 1, v + .85, .05, glass); }
  // Stair tower with rounded corners at the south end
  const TW = 8, O = 1.6, R = 1.1, h = H + 1.6; e.box('fine', R, 0, -1, TW - R, h, O, c, 'b'); e.box('fine', 0, 0, -1, TW, h, O - R, c, 'b'); for (const u of [R, TW - R]) e.lathe('fine', [[R, 0], [R, h], [0, h]], u, 0, O - R, 20, c);
  for (const v of [6.2, 9.4, 12.6]) e.rect('pane', 2.6, v, 3.7, v + 1.7, O + .02, lin('#26352f')); e.box('fine', TW, 0, 0, 9.2, H, .12, lin('#6d5547', .5), 'b');
  text(K, e.shift(0, 0, D + .1), 'TELEFONICA', 9.9, H - 1.75, 1.05, { w: .07, r: .07, c: lin('#8fc63a') });
  for (const [u, l] of [[3, 4.4], [5, 3.6]]) K.rod(e, [u, h, -.4], [u, h + l, -.4], .035, 'metal', 5, lin('#9a9c9c'));
}
function station(B, K, W) {
  const y = W.ground(1036, -1286.5), f = Frame.wall(B, 1029.2, -1295.8, 1028.3, -1278.5, y), L = f.length, D = 14.6, navy = lin(NAVY), white = lin('#e3e4e2'), steel = lin('#c3c7c9');
  // Canopy: dark fascia leaning outwards, white soffit, four pairs of slender columns on raised islands
  f.box('paint', 0, 4.85, -D, L, 5.1, 0, white, ''); f.box('paint', -.25, 5.1, -D - .25, L + .25, 6.35, .25, navy, ''); f.box('paint', -.3, 4.95, -D - .3, L + .3, 5.1, .3, white, '');
  for (const w of [-3.4, -11]) for (const u of [4, 13]) { f.box('fine', u - 2.2, -.3, w - .6, u + 2.2, .18, w + .6, lin('#8d8f90'), ''); for (const s of [-.24, .1]) f.box('paint', u + s, 0, w - .2, u + s + .18, 4.9, w + .2, s < 0 ? navy : steel, ''); const [x, , z] = f.p(u, 0, w); W.disc(x, z, .9);
    for (const s of [-1.5, .8]) { f.box('paint', u + s, .18, w - .3, u + s + .75, 1.1, w + .3, lin(s < 0 ? '#d9542a' : '#2f62a8'), ''); f.box('paint', u + s, 1.1, w - .25, u + s + .75, 1.95, w + .25, white, ''); for (const o of [-.26, .26]) f.box('pane', u + s + .12, 1.35, Math.min(w, w + o), u + s + .63, 1.75, Math.max(w, w + o), [.05, .06, .07, 0], ''); for (const k of [.1, .36, .62]) K.rod(f, [u + s + k, 1.5, w + .3], [u + s + k, .5, w + .38], .025, 'paint', 5, lin('#1b1c1e')); } }
  text(K, f.shift(0, 0, .28), 'REPSOL', 8.6, 5.38, .74, { w: .05, r: .055, c: white, slant: .2 }); text(K, f.shift(0, 0, -.1), 'GALURESA', .6, 6.5, .85, { w: .05, r: .05, c: lin('#cfd3d4'), slant: .15 });
  const g = Frame.wall(B, 1044, -1303.3, 1043, -1278, W.ground(1043.5, -1290.7)); for (const u of [2, 15.5]) text(K, g.shift(0, 0, .2), 'SUPERMERCADO', u, 3.28, .36, { w: .02, r: .022, c: white });
}
function grill(B, K, W) {
  const y = W.ground(1035.1, -1229.3), f = Frame.wall(B, 1028.9, -1244.8, 1041.4, -1213.8, y), g = Frame.wall(B, 1041.4, -1213.8, 1055.6, -1219.5, W.ground(1048.5, -1216.6)), L = f.length, pale = lin('#cbc9c4'), gold = lin('#e0a91c'), earth = lin('#8a5a45', .3);
  f.box('paint', 7, 3.25, 0, L + 1.5, 3.6, 1.6, pale, ''); g.box('paint', 0, 3.25, 0, g.length - 2, 3.6, 1.6, pale, ''); f.box('paint', .2, 5.1, -4, 6.6, 5.45, 3.2, pale, '');
  // Yellow parabolic arch through the porch roof
  for (const w of [2.2]) { let p; for (let i = 0; i <= 18; i++) { const t = i / 9 - 1, q = [3.4 + t * 1.9, Math.max(0, 7.6 * (1 - t * t * t * t)), w]; if (p) K.rod(f, p, q, .32, 'paint', 10, gold); p = q; } }
  // Painted panel: yellow hills on a blue sky
  for (const [a, r] of [[4.4, 1.5], [7.6, 1.5]]) { let p; for (let i = 0; i <= 14; i++) { const t = i / 7 - 1, q = [a + t * r, .85 + 2 * (1 - t * t), .12]; if (p) K.rod(g, p, q, .2, 'paint', 6, gold); p = q; } }
  // Low wall of the planted bank
  f.box('plaster', -2, -.6, 4.4, L + 4, .85, 4.65, earth, ''); g.box('plaster', -4.6, -.6, 4.4, g.length, .85, 4.65, earth, '');
  for (const u of [12, 14.4, 16.8]) { f.box('paint', u, 0, 2.6, u + .5, 2.5, 2.85, lin('#26372f'), ''); f.box('paint', u + .06, .9, 2.84, u + .44, 2.3, 2.88, lin('#b98d6a'), ''); }
}
export function viguriArriba(B, K, W, c) {
  terrace(B, K, W, c, T); exchange(B, K, W); station(B, K, W); grill(B, K, W);
  // Gable of the boarded house
  const h = find(W, GABLE), g = Frame.wall(B, 1298.1, -1198.6, 1287.2, -1175.8, h.y + h.h), L = g.length; B.poly('plaster', [g.p(0, 0, .04), g.p(L, 0, .04), g.p(L / 2, 3.3, .04)], [[0, 0], [L, 0], [L / 2, 3.3]], lin('#c3ab7c', .5), g.n); for (let u = .5; u < L; u += .5) g.box('paint', u - .02, 0, 0, u + .02, 3.3 * (1 - Math.abs(2 * u / L - 1)), .06, lin('#a8905f'), 'b'); for (const u of [L / 2 - 2.2, L / 2 + .9]) { g.box('paint', u, .55, 0, u + 1.5, 1.35, .1, lin(SASH), 'b'); g.rect('pane', u + .1, .65, u + 1.4, 1.25, .11, lin('#3a4045')); }
  // Corbels on the whitewashed side of the corner house, and the green cross of the chemist's
  const s = Frame.wall(B, 1061.1, -1354.8, 1069.7, -1350.4, W.ground(1065.4, -1352.6)); for (const u of [3.2, 5, 6.5, 8]) { s.box('ashlar', u, 5.9, 0, u + .28, 6.3, .55, lin('#77706a', .6), 'b'); s.box('ashlar', u, 5.6, 0, u + .28, 5.9, .3, lin('#77706a', .6), 'b'); }
  const p = Frame.wall(B, 1101.1, -1429.1, 1086.6, -1402.1, W.ground(1093.8, -1415.6)); text(K, p.shift(0, 0, .16), 'FARMACIA', 24.9, 3.15, .6, { w: .03, r: .035, c: lin('#8fd8b0') }); const x = new Frame(B, p.p(29.9, 3.6, 1.4), p.n, p.t.map(v => -v)); x.box('paint', -.15, -.5, -.06, .15, .5, .06, lin('#23b04a'), ''); x.box('paint', -.5, -.15, -.07, .5, .15, .07, lin('#23b04a'), ''); K.rod(p, [29.9, 3.6, 0], [29.9, 3.6, .95], .03, 'iron', 5, lin('#333'));
  const q = Frame.wall(B, 1081, -1391.7, 1072.1, -1375.1, W.ground(1076.5, -1383.4)); for (const [u, z] of [[.8, .36], [5, .5]]) text(K, q.shift(0, 0, .2), 'CIENTISOL', u, 3.1, z, { w: .025, r: .028, c: lin('#e9e4ea') });
}
