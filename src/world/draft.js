// Buildings whose look has not been checked against a photograph can be shown as marked blocks.
// Their outline comes from the map; the height is measured, tagged or estimated in scripts/build-world.mjs.
import * as THREE from 'three/webgpu';
import { texture, uv } from 'three/tsl';
import { Builder, Frame } from '../engine/geometry.js';
import { pairs, wall } from './houses.js';
import { MINE, SEEN } from './cathedral.js';
import { freeze } from './city.js';
export const checked = b => CHECKED.has(b.own) || !!b.look || !!b.done;
// Walls of a checked building whose ground floor is still drawn by rule: nothing in its own module replaces them
export const guessed = b => !b.look || b.terrace || b.own || !b.sides || b.h < 0 ? [] : b.sides.filter(s => s.open && s.len >= 2.5 && s.street < 13 && !(b.skip && b.skip(s)) && !(s === b.arch && b.look.porch?.b));
const CHECKED = new Set(['raxoi', 'hostal', 'xelmirez']), TILE = 6, CELL = 384, GREY = [.6, .64, .68, .4];
function material(text) {
  const c = document.createElement('canvas'), N = c.width = c.height = 1024, x = c.getContext('2d'), m = N / TILE; x.fillStyle = '#ccd3d8'; x.fillRect(0, 0, N, N); x.fillStyle = '#aab5bd'; for (let i = 0; i < TILE; i++) { x.fillRect(i * m, 0, 4, N); x.fillRect(0, i * m, N, 4); }
  if (text) { const X = .6 * m, W = 4.8 * m, Y = 2.05 * m; x.fillStyle = '#ccd3d8'; x.fillRect(X, Y, W, 1.5 * m); x.save(); x.beginPath(); x.rect(X, Y + 1.12 * m, W, .26 * m); x.clip(); x.fillStyle = '#e39a2d'; x.fillRect(X, Y, W, 2 * m); x.strokeStyle = '#4b555c'; x.lineWidth = .17 * m; for (let i = -1; i < 16; i++) { x.beginPath(); x.moveTo(X + i * .4 * m, Y + 1.5 * m); x.lineTo(X + (i * .4 + .6) * m, Y + m); x.stroke(); } x.restore(); x.fillStyle = '#4b555c'; x.textAlign = 'center'; x.font = `700 ${.5 * m}px Helvetica, Arial, sans-serif`; x.fillText('IN PROGRESS', N / 2, Y + .47 * m, W); x.font = `400 ${.28 * m}px Helvetica, Arial, sans-serif`; x.fillText('not checked with photographs', N / 2, Y + .78 * m, W); x.font = `700 ${.3 * m}px Helvetica, Arial, sans-serif`; x.fillText('Have a photo? Press O to send it', N / 2, Y + 1.07 * m, W); }
  return finish(c, TILE * .75); // three quarters of its size, so that a narrow house shows the whole sign
}
// Sign on an estimated ground floor: 3 m wide, as narrow fronts must show all of it
function strip() {
  const c = document.createElement('canvas'), N = c.width = c.height = 1024, x = c.getContext('2d'), write = (t, y, s, w) => { x.font = `${w} ${s}px Helvetica, Arial, sans-serif`; x.fillText(t, N / 2, y, N * .9); }; x.fillStyle = '#e6c88f'; x.fillRect(0, 0, N, N); x.fillStyle = '#e39a2d'; x.fillRect(0, 0, N, 24); x.fillStyle = '#3d3423'; x.textAlign = 'center';
  write('IN PROGRESS', 380, 130, 700); write('ground floor not checked', 480, 72, 400); write('Have a photo?', 590, 88, 700); write('Press O to send it', 690, 88, 700); return finish(c, 3);
}
function finish(c, tile) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; const s = new THREE.MeshStandardNodeMaterial({ roughness: .95 }); s.colorNode = texture(t, uv().div(tile)).rgb.mul(.72); return s;
}
export class Draft {
  // city: the ordinary buildings that are estimates; special: the palaces by name; church: from cathedral()
  constructor(scene, W, city, special, church) { Object.assign(this, { scene, W, city, special, church, on: false }); this.todo = W.buildings.filter(b => !checked(b)).length; this.total = W.buildings.length; }
  // What is estimated at a point of a building: all of it, its ground floor, or nothing
  part(b, x, y, z) { if (!checked(b)) return 'building'; if (y > this.W.ground(x, z) + 3.6) return ''; return guessed(b).some(s => { const dx = s.bx - s.ax, dz = s.bz - s.az, t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / (dx * dx + dz * dz))); return Math.hypot(s.ax + dx * t - x, s.az + dz * t - z) < 1; }) ? 'ground floor' : ''; }
  pending(b) { return !checked(b); }
  set(on) {
    this.on = on; if (on && !this.blocks) this.build(); if (this.blocks) this.blocks.visible = on; this.city.group.visible = !on; for (const [k, g] of Object.entries(this.special)) if (!CHECKED.has(k)) g.visible = !on; for (const g of this.church.rest) g.visible = !on;
  }
  build() {
    const W = this.W, cells = new Map(), mats = { side: material(true), top: material(false), low: strip() }, G = this.blocks = new THREE.Group(), cell = (x, z) => { const i = Math.floor(x / CELL), j = Math.floor(z / CELL), k = i + ',' + j; return cells.get(k) || cells.set(k, new Builder((i + .5) * CELL, 250, (j + .5) * CELL)).get(k); };
    const block = (rings, top, low, gates = []) => {
      const B = cell(rings[0][0], rings[0][1]), P = rings.map(pairs); for (const r of P) for (let i = 0; i < r.length; i++) { const a = r[(i + 1) % r.length], b = r[i], y = low ?? Math.min(W.ground(...a), W.ground(...b)) - .4, f = Frame.wall(B, a[0], a[1], b[0], b[1], y); if (f.length < .05 || top <= y) continue; const holes = []; for (const g of gates) { const u = (g.x - a[0]) * f.t[0] + (g.z - a[1]) * f.t[2], w = (g.x - a[0]) * f.n[0] + (g.z - a[1]) * f.n[2]; if (Math.abs(w) < 1.5 && u > g.half && u < f.length - g.half) holes.push({ u: u - g.half, v: W.ground(g.x, g.z) - y, w: g.half * 2, h: g.h, arch: g.half }); } wall(f, 'side', 0, f.length, 0, top - y, holes, GREY, { reveal: 'top' }); }
      const V = P.map(r => r.map(p => new THREE.Vector2(...p))), all = P.flat(); for (const t of THREE.ShapeUtils.triangulateShape(V[0], V.slice(1))) { const q = t.map(i => [all[i][0], top, all[i][1]]); if ((q[1][0] - q[0][0]) * (q[2][2] - q[0][2]) - (q[2][0] - q[0][0]) * (q[1][2] - q[0][2]) > 0) q.reverse(); B.poly('top', q, q.map(p => [p[0], p[2]]), GREY, [0, 1, 0]); }
    };
    for (const b of W.buildings) if (!checked(b)) block(b.r, b.y + b.h, undefined, b.own === 'xelmirez' ? W.arch : []);
    // Estimated ground floors: a panel in front of the wall; over an arcade only a band, so that one can walk through
    for (const b of W.buildings) if (checked(b)) for (const s of guessed(b)) { const g0 = Math.min(W.ground(s.ax, s.az), W.ground(s.bx, s.bz)), f = Frame.wall(cell(s.ax, s.az), s.ax, s.az, s.bx, s.bz, g0), k = Math.max(1, Math.round(f.length / 3)) * 3 / f.length, lift = W.ground((s.ax + s.bx) / 2, (s.az + s.bz) / 2) - g0, v = s === b.arch ? 2.9 : -.3, B = f.B; B.quad('low', f.p(.05, v, .3), f.p(f.length - .05, v, .3), f.p(f.length - .05, 3.2 + lift, .3), f.p(.05, 3.2 + lift, .3), 0, v - lift, f.length * k, 3.2, GREY, f.n); }
    for (const c of W.cathedral) if (!MINE.has(c.id) && !SEEN.has(c.id)) block([c.r], this.church.y0 + c.h, c.m ? this.church.y0 + c.m : undefined); for (const B of cells.values()) G.add(B.build(mats)); this.scene.add(G); freeze(G);
  }
}
