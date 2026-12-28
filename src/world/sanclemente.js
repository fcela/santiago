// Two buildings on Praza de San Clemente with flat-arched openings in granite frames, from photographs of 2025 and 2026 on Wikimedia Commons:
// the corner house with Avenida de Raxoi (four windows, cut-off corner, two doors under a balcony) and the row of seven openings facing the square.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, level, on } from './chapels.js';
import { balcony, door, railing, random, sash, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WALL = lin('#e6e4de'), FRAME = lin('#efede6'), DOOR = lin('#1d1e1d'), CLOTH = lin('#d3c8b8');
// Sides [left end, right end, upper openings, ground openings]: w window with a low rail, d door, g wide door, c part of the balcony; '' is a plain wall.
const SIDES = {
  1248684847: [[[-65.4, 153.8], [-52, 157.1], 'wwww', 'wwww'], [[-52, 157.1], [-50.8, 156], '', ''], [[-50.8, 156], [-51.5, 149.5], 'cc', 'dd']],
  586412565: [[[-96.8, 152.2], [-87.5, 148], 'wwww', 'dwwd']],
  586412564: [[[-87.5, 148], [-80.4, 144.8], 'www', 'wwd'], [[-80.4, 144.8], [-80.4, 137.3], 'www', 'wdg']],
  586412563: [[[-80.4, 137.3], [-80.3, 129.3], 'ww', 'dw']],
};
const EAVES = { 1248684847: 249.05, 586412565: 247.3, 586412564: 247.3, 586412563: 246.9 }; // metres above sea level, from the map of the city
export function planClemente(W) {
  for (const b of W.buildings) { const s = SIDES[b.id]; if (!s) continue; b.fit = b.done = 1; b.h = EAVES[b.id] - b.y; const e = s.map(q => on([q[0], q[1]])); b.skip = q => e.some(t => t(q)); }
}
// Granite frame around an opening with a flat arch.
function frame(f, h, c, k = .24, out = .035) {
  const a = h.u, b = a + h.w, m = a + h.w / 2, t = h.v + h.h, s = t - h.arch, N = 10; f.box('trim', a - k, h.v, -.02, a, s, out, c, 'btd'); f.box('trim', b, h.v, -.02, b + k, s, out, c, 'btd');
  const q = (i, d) => { const x = Math.PI * (1 - i / N); return [m + Math.cos(x) * (h.w / 2 + d), s + Math.sin(x) * (h.arch + d)]; };
  for (let i = 0; i < N; i++) { const p = [q(i, 0), q(i + 1, 0), q(i + 1, k), q(i, k)]; f.B.poly('trim', p.map(([u, v]) => f.p(u, v, out)), p, c, f.n); }
}
export function clemente(B, K, W, c) {
  K.c = c;
  for (const id in SIDES) {
    const b = W.buildings.find(b => b.id === +id), top = b.y + b.h, base = level(W, SIDES[id][0].slice(0, 2)), mid = base + (top - base) * .49, R = random(+id);
    for (const [p, q, up, low] of SIDES[id]) {
      const y = level(W, [p, q]), f = Frame.wall(B, ...p, ...q, y), L = Math.hypot(q[0] - p[0], q[1] - p[1]), T = top - y, M = mid - y, n = up.length, at = i => L * (i + .5) / n, g = u => { const o = f.p(u, 0, .5); return W.ground(o[0], o[2]) - y; };
      const high = [...up].map((_, i) => H(at(i), M + .16, 1.12, Math.min(2.5, T - M - .75), .2)), under = [...low].map((k, i) => { const v = k !== 'w' ? g(at(i)) + .06 : Math.max(M - 2.6, g(at(i)) + .35); return H(at(i), v, k === 'g' ? 1.95 : k === 'd' ? 1.25 : 1.12, M - .42 - v, .2); });
      wall(f, 'plaster', 0, L, -1.5, M, under, WALL, { depth: .32 }); wall(f, 'plaster', 0, L, M, T, high, WALL, { depth: .28 });
      let u = 0; for (const h of [...under.filter((_, i) => low[i] !== 'w'), { u: L, w: 0 }]) { if (h.u - .24 > u) f.box('ashlar', u, -1.5, 0, h.u - (h.w ? .24 : 0), Math.min(.55, M), .03, c); u = h.u + h.w + .24; }
      f.box('trim', 0, M - .2, 0, L, M + .06, .045, c); f.mould('trim', [[.05, -.42], [.1, -.3], [.24, -.14], [.3, 0], [0, 0]], 0, L, T, c); for (const e of [0, L - .42]) f.box('ashlar', Math.max(0, e), -1.5, 0, Math.min(L, e + .42), T - .3, .035, c);
      high.forEach((h, i) => { sash(f, h, FRAME, R, { rows: 4 }); frame(f, h, c); if (up[i] === 'w') railing(f, h.u + .03, h.u + h.w - .03, h.v + .02, -.1, -.03, .82); });
      if (up[0] === 'c') balcony(f, high[0].u - .35, high[n - 1].u + high[n - 1].w + .35, M + .1, c, .7);
      under.forEach((h, i) => { frame(f, h, c); if (low[i] !== 'w') return door(f, h, DOOR, R); sash(f, h, FRAME, R, { rows: 4 }); railing(f, h.u + .03, h.u + h.w - .03, h.v + .02, -.1, -.03, .45); });
      if (+id === 586412564 && low === 'wwd') { // awning of the bar over the two windows
        const a = .1, e = under[1].u + under[1].w + .45, v = M - .25, d = 2, w = v - .75, Q = [[a, w, d], [e, w, d], [e, v, .06], [a, v, .06]].map(t => f.p(...t)); B.quad('paint', ...Q, 0, 0, e, d, CLOTH, [0, 1, 0]); B.quad('paint', ...[Q[3], Q[2], Q[1], Q[0]].map(t => [t[0], t[1] - .02, t[2]]), 0, 0, e, d, CLOTH, [0, -1, 0]); f.box('paint', a, w - .25, d - .02, e, w, d, CLOTH, '');
      }
    }
  }
}
