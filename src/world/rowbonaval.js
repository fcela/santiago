// Rúa de Bonaval between the garden of San Domingos and the cross: nos. 2 to 20 on the south side and the houses opposite, from a drive of September 2024 on Mapillary. Rows as in groundfloor.js.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { text } from './lettering.js';
import { planTerrace } from './terrace.js';
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b, 0]; };
const WHITE = '#e9e8e3', BLACK = '#1d2022', GREEN = '#1f5a45', DARK = '#23383c', BROWN = '#5a3a2a', ORANGE = '#8c6240', STONE = '#9a8c74', GREY = '#a8a59c', W = '#e2e0d8', CREAM = '#e3ddcd', WARM = '#9c7f68';
const white = { m: 'p', l: W, p: W };
const F = groundFloors([
  // South side, from west to east: hotel, 2, 4, 6, 8, 10, 12, 14, 16, 18
  [96960031, 580.1, -139.2, 17.5, 2.7, `W.42:.8${BLACK} D.62:1.1${BLACK} W.8:.9${BLACK} D.93:1.05${BLACK}`, { m: 'p', l: CREAM, p: CREAM, h: 5.6, U: ['www:.95'], at: [[.45, .68, .9]], f: '#3c4144' }],
  [96960036, 593.2, -140.2, 8.6, 2.6, `W.2:.6${BLACK} D.48:.95${BLACK} D.82:1.05${BLACK}`, { m: 'p', l: CREAM, p: CREAM, h: 7.6, apron: 1, U: ['w1:1', 'w1:1'], at: [[.48], [.48]], f: '#3c4144' }],
  [96960036, 598.3, -134, 13.4, 2.6, '', { m: 'p', l: CREAM, p: CREAM, U: [] }],
  [97230296, 605.4, -141.3, 6, 2.8, `W.3:1.05${BLACK} D.74:1.15${BLACK}`, { m: 'p', l: CREAM, p: CREAM, c: GREY, h: 6.2, U: ['r2:1.05'], f: '#4a4f50', base: [.7, '#a9a79f'] }],
  [1235590400, 611.1, -141.8, 5.5, 2.8, `D.25:1.05${BROWN} W.72:.6${WHITE}`, { ...white, U: ['w1:.9'], at: [[.27]] }],
  [97230278, 617.4, -142.4, 7.1, 2.8, `W.2:.75${WHITE} W.5:1.05${BROWN} D.82:1.2${DARK}`, { ...white, U: ['w2:1'], base: [.6, '#a49c8e'] }],
  [97230326, 624.4, -143, 7.1, 3, `D.2:1.05${BROWN} D.5:1.1${BLACK} D.8:1.1${BROWN}`, { m: 'p', l: W, p: W, c: WARM, U: ['rbr:1.05', '0'], y: [[.02, .98, 1, 1, WHITE, .75]], f: '#28472f' }],
  [97230262, 631.3, -143.7, 6.7, 2.8, `W.08:.4${BLACK} W.27:.6${BLACK} D.54:1${WHITE} D.82:1.05${WHITE}`, { ...white, U: ['www:.5,.55,1'], at: [[.12, .3, .8]], apron: 1 }],
  [97230298, 638.1, -144.3, 6.8, 2.8, `W.14:.55${BLACK} W.34:.6${BLACK} D.6:1.05#b9bdb8 D.85:1.05#b9bdb8`, { m: 'p', l: '#bdb5a6', p: '#cbc4b6', U: ['w3:.85'], f: '#5a4a40', base: [.7, '#6f675c'] }],
  [97230335, 644.7, -144.9, 6.5, 2.9, `G.3:2${WHITE} D.75:1.15${BLACK}`, { m: 's', c: '#a59a86', U: ['r2:1'] }],
  [97230320, 651.8, -145.7, 7.7, 2.7, `D.32:1.1${BLACK}`, { ...white, U: [] }],
  [97230312, 658, -146.6, 4.8, 2.7, `B.5:1.2${BLACK}`, { ...white, U: [] }],
  [97230312, 660.7, -141.5, 11.2, 2.7, `W.3:1.3${BLACK} W.75:1.5${BLACK}`, { ...white, U: ['w1:1.2'], at: [[.3]], f: '#2b3336' }],
  // North side: shop with a white roller shutter under a granite lintel
  [97230330, 647.3, -150.8, 6.7, 3.3, `R.2:2.1#cfd1d1 D.72:1.05${BLACK}`, { m: 'p', c: '#a79d8f', n: [[.05, .36, 2.65, 2.95, '#c6c8c8']] }],
  // North side, from east to west
  [96960050, 621.7, -148.5, 8.1, 3.1, `D.14:1.05${BLACK} S.5:2.3${WHITE} D.85:1.2${WHITE}`, { m: 'p', k: 'rubble', p: '#cfccc4', U: ['w3:1.15', 'w3:1.05'] }],
  [96960050, 624.4, -154.9, 12.6, 5.4, '', { m: 'p', k: 'rubble', p: '#cfccc4', U: [] }],
  [96960042, 614.5, -148.2, 6.3, 2.7, `D.45:1.1${WHITE} W.84:.95${WHITE}`, { ...white, c: '#b3a88f', U: ['r2:.95'], at: [[.45, .84]], base: [.7, '#b3a88f'] }],
  [96960094, 608.1, -147.9, 6.7, 2.7, `W.2:.9${WHITE} D.55:1${WHITE} W.86:.6${WHITE}`, { ...white, apron: 1, U: ['ww:1,.7'], at: [[.52, .86]], base: [.75, '#7d8ea6'] }],
  [96960039, 601, -147.5, 7.5, 2.9, `D.16:1.15${BLACK} W.48:1.1${BROWN} D.82:1.15${BLACK}`, { m: 'p', l: '#776f63', p: '#807a70', U: ['b2:1.05', 'w2:1'] }],
  [96960058, 595.4, -147.1, 3.8, 2.9, `D.5:1.3#8fa9ae`, { m: 's', k: 'rubble', U: ['w1:1', 'w1:1'] }],
  [96960087, 590.2, -146.9, 6.6, 2.9, `D.2:1.05${BLACK} D.67:2${DARK}`, { m: 'p', l: '#d3d1ca', p: '#d3d1ca', c: GREY, U: ['w2:1', 'w2:1'] }],
  [96960098, 583.2, -146.7, 7.4, 3, `D.42:1.25${GREEN} L.82:1${GREEN}`, { ...white, U: ['r2:1.05', 'r2:1.05'], at: [[.42, .82], [.42, .82]], base: [.8, '#a2957f'] }],
  [96959995, 574.9, -146.4, 9.3, 2.8, `W.2:.9${ORANGE} D.48:1.05${ORANGE} W.74:.8${ORANGE}`, { m: 's', k: 'rubble', U: ['w3:.95'] }],
  [96960029, 562.7, -149, 7.3, 2.8, `D.26:1.15${GREEN} D.72:1.05${GREEN}`, { ...white, apron: 1, U: ['w2:1'] }],
  [96960068, 556.1, -150.9, 6.5, 2.9, `D.3:1.5#3a3f3d D.74:1.4#1b3f2f`, { m: 'p', l: '#867b6e', p: '#7f7468', c: '#8d8271', U: ['b2:1'] }],
  [96960065, 549.3, -152, 7.1, 4.1, `D.17:1.15#1b3a2c B.5:1.1${BLACK} D.84:1.25#1a2a22`, { m: 'p', l: '#a9abb0', t: '#a9abb0', p: W, h: 12.4, U: ['r3:1', '0', '0'], B: [0], y: [[.02, .98, 1, 2, WHITE, .7]] }]
], STONE);
// The old one-storey house at the west end: decayed render over rubble, a door under a stone lintel and a hatch at the pavement
F.T[96960076] = [[543.2, -154.8, 4.7, '#77736c', { g: 4.6, G: `W.27:.75#3a3330 D.74:1.15${BLACK}`, U: [], t: 's', p: [1.15, '#6f695f', 'rubble'], a: [[.17, .37, 1.15, 2.3, '#9a8a6e', 'ashlar'], [.17, .37, 3.2, 4.3, '#9a8a6e', 'ashlar'], [.6, .67, 0, 2.5, '#9a8a6e', 'ashlar'], [.82, .89, 0, 2.5, '#9a8a6e', 'ashlar'], [.58, .9, 2.35, 2.75, '#9a8a6e', 'ashlar']] }], [540.2, -161, 0, '#77736c', { g: 4.6, G: '', U: [], p: [1.15, '#6f695f', 'rubble'] }]];
// Edges of the street: a low granite wall with square posts and an iron railing, on both sides as far as the houses; the south one stands on the wall above Rúa do Medio
const SOUTH = [[482.3, -175], [503, -165.1], [518.4, -158.1], [536.7, -150.5], [552.2, -143.1]], NORTH = [[522.4, -165.3], [539, -156.4]], RAIL = lin('#2b2f2e');
// Setts between two pavements of smooth concrete, with a yellow line along each kerb
const ROAD = [614.7, -144.7, 600.2, -143.6, 582.1, -142.4, 572.4, -142.1, 568.1, -142.4, 564, -143.2, 557.2, -145, 541.7, -151.6, 522.1, -159.9, 519.6, -161.2, 504.8, -168.8, 490, -176.2];
export function bonavalSurface(line, fill) { fill([[482.3, -175, 503, -165.1, 518.4, -158.1, 536.7, -150.5, 552.2, -143.1, 560.8, -140.4, 571.4, -138.6, 614.7, -141.9, 615, -148.4, 575, -146.3, 566, -148, 546, -154, 539, -156.5, 522, -165.5, 489.5, -180.5]], 'concrete'); line(ROAD, 4.4, 'sett'); }
export function planRowBonaval(W) {
  for (const s of [-1, 1]) { const l = []; for (let i = 6; i < ROAD.length; i += 2) { const a = Math.max(6, i - 2), b = Math.min(ROAD.length - 2, i + 2), x = ROAD[b] - ROAD[a], z = ROAD[b + 1] - ROAD[a + 1], m = Math.hypot(x, z); l.push(ROAD[i] - z / m * 1.95 * s, ROAD[i + 1] + x / m * 1.95 * s); } l.yellow = 1; W.city.paint.push(l); }
  planTerrace(W, F.T); W.buildings.find(b => b.id === 96960065).tint = { c: '#86695f', m: 'plaster' };
  const at = (b, [x, z]) => b.p.findIndex((v, i) => i % 2 === 0 && Math.hypot(v - x, b.p[i + 1] - z) < .2);
  for (const b of W.barriers) { let i; if (b.k === 'retaining_wall' && (i = at(b, SOUTH[0])) > 0 && b.p.length > i + 6) b.p = b.p.slice(0, i + 2); if (b.k === 'fence' && b.p.length > 4 && Math.hypot(b.p.at(-2) - 539.2, b.p.at(-1) + 156.2) < .2) b.p = b.p.slice(0, -4); }
}
// Granite posts with iron railings on a low base along the points P; `up`: the base holds back higher ground on the right
export function railed(B, W, c, P, up) {
  for (let i = 1; i < P.length; i++) {
    const [p, q] = [P[i - 1], P[i]], L = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = Math.round(L / 2.8), y = k => { const x = p[0] + t[0] * L * k / n, z = p[1] + t[1] * L * k / n; return Math.max(W.ground(x, z), up ? W.ground(x + t[1] * 2.5, z - t[0] * 2.5) : -1e9); };
    for (let k = 0; k < n; k++) {
      const a = y(k), b = y(k + 1), l = L / n, x = p[0] + t[0] * l * k, z = p[1] + t[1] * l * k, v = Math.max(a, b), f = Frame.wall(B, x, z, x + t[0] * l, z + t[1] * l, v), post = u => { f.box('ashlar', u - .2, -.6, -.2, u + .2, 1.15, .2, c, ''); f.box('trim', u - .25, 1.15, -.25, u + .25, 1.27, .25, c, ''); };
      f.box('rubble', 0, up ? -3 : -1, -.2, l, .38, .2, [.25, .25, .245, 1], ''); f.box('trim', 0, .38, -.25, l, .48, .25, c, ''); post(0); if (k === n - 1) post(l);
      for (const h of [.58, 1]) f.box('iron', .2, h, -.02, l - .2, h + .035, .02, RAIL, ''); for (let u = .32; u < l - .22; u += .13) f.box('iron', u - .009, .5, -.009, u + .009, 1.02, .009, RAIL, '');
    }
  }
}
export function rowBonaval(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F);
  railed(B, W, c, SOUTH, 1); railed(B, W, c, NORTH, 0);
  // Blind wall of no. 3 above the lower house to the east: bare reddish render
  { const b = W.buildings.find(b => b.id === 96960065), o = b.r[0], p = [o[2], o[3]], q = [o.at(-2), o.at(-1)], g = Math.max(W.ground(...p), W.ground(...q)), e = Frame.wall(B, 553, -151.8, 555.6, -162.5, g); e.rect('plaster', 0, -1, e.length, b.y + b.h - g, .03, lin('#7d625a')); }
  // Enamelled sign of the leather shop between its door and its window
  const { e: [p, q] } = W.buildings.find(b => b.id === 96960065).terrace[0], f = Frame.wall(B, ...p, ...q, Math.max(W.ground(...p), W.ground(...q))), u = f.length * .27; f.box('paint', u, 2.35, 0, u + .85, 3.15, .05, lin('#d9cdb6'), ''); text(K, f, 'JEMI', u + .14, 2.45, .25, { w: .06, r: .02, c: lin('#a04a38') }); text(K, f, 'CURTIDOS', u + .14, 2.85, .11, { w: .06, r: .007, c: lin('#a04a38') });
}
