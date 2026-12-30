// Other pilgrims: they walk the route around the player, answer greetings, and gather in the square.
import { Person } from '../actors/people.js'; import { Figure } from './figure.js'; import { WAYS } from './traveller.js'; import { contactShadow, placeContact } from '../actors/contact.js';
const pick = a => a[Math.random() * a.length | 0];
export class Crowd {
  constructor(scene, W, lib, horse, n = 16) {
    this.W = W; this.list = []; this.scene = scene; for (let i = 0; i < n; i++) { const p = new Person(lib, i % 8, { pack: i * 5 % 6, hat: pick([null, 'straw', 'felt', null]), staff: i % 3 === 0 }); scene.add(p.group); const contact = contactShadow(.55); scene.add(contact); this.list.push({ p, contact, g: p.group, s: -999, side: 0, v: 1.1 + Math.random() * .45, i }); }
    for (const way of ['bike', 'horse']) { const f = new Figure(lib, horse, way, way === 'bike' ? 5 : 2, { hat: 'straw', far: true }); scene.add(f.group); const contact = contactShadow(way === 'horse' ? 1.25 : .85, 1.5); scene.add(contact); this.list.push({ f, contact, g: f.group, s: -999, side: 0, v: way === 'bike' ? 4.4 : 1.7, state: { x: 0, y: 0, z: 0, dir: 0, air: 0, slope: 0, lean: 0, dist: 0, pedal: 0, steer: 0, v: 0 }, i: n }); }
    this.gather = []; for (let i = 0; i < 14; i++) { const p = new Person(lib, (i * 3 + 1) % 8, { pack: i % 2 ? i % 6 : -1, hat: null }), a = i * 2.4, r = 9 + i * 1.7, x = -4 + Math.cos(a) * r, z = 6 + Math.sin(a) * r * 1.1; if (W.blocked(x, z)) { continue; } p.group.position.set(x, W.height(x, z), z); p.group.rotation.y = Math.atan2(38 - x, 7 - z) + (i % 3 - 1) * .7; p.clip = ['look', 'cheer', 'idle', 'wave', 'idle'][i % 5]; scene.add(p.group); const contact = contactShadow(.55); placeContact(contact, x, W.height(x, z), z, p.group.rotation.y); scene.add(contact); this.gather.push(Object.assign(p, { contact })); }
  }
  reset() { for (const c of this.list) c.s = -999; }
  update(dt, me, s0, eye) {
    const W = this.W, end = W.length - 30;
    for (const c of this.list) {
      if (c.s < s0 - 70 || c.s > Math.min(end, s0 + 150)) { const ahead = Math.random() < .8 || s0 < 60; let s = c.s < -900 ? s0 - 40 + Math.random() * 170 : ahead ? s0 + 95 + Math.random() * 50 : s0 - 55; if (s > end || s < 2) { c.g.visible = false; if (c.contact) c.contact.visible = false; continue; } c.s = s; c.side = (Math.random() - .5) * 2.6; c.fresh = true; c.hello = undefined; } c.g.visible = true; if (c.contact) c.contact.visible = true;
      const wait = c.hello > 0; if (wait) c.hello -= dt; const near = Math.hypot(me.x - c.g.position.x, me.z - c.g.position.z), v = wait && c.p ? 0 : c.v; c.s += v * dt; const p = W.at(c.s), q = W.at(c.s + 2.5), d = Math.atan2(q.x - p.x, q.z - p.z); let side = c.side; for (let t = 0; t < 6 && !W.fits(p.x + Math.cos(d) * side, p.z - Math.sin(d) * side, .35); t++) side *= .5; c.off = c.fresh ? side : c.off + (side - c.off) * Math.min(1, dt * 1.5); const x = p.x + Math.cos(d) * c.off, z = p.z - Math.sin(d) * c.off, G = c.g.position; if (c.fresh) { G.set(x, 0, z); c.g.rotation.y = d; } G.x += (x - G.x) * Math.min(1, dt * 4); G.z += (z - G.z) * Math.min(1, dt * 4); G.y = W.height(G.x, G.z); c.fresh = false;
      if (eye && Math.hypot(eye.x - G.x, eye.z - G.z) < 1.1) c.g.visible = false; // would block the view
      if (c.contact) { placeContact(c.contact, G.x, G.y, G.z, c.g.rotation.y); c.contact.visible = c.g.visible; }
      if (near < 1.6) { const a = Math.atan2(G.x - me.x, G.z - me.z); G.x += Math.sin(a) * dt * 2; G.z += Math.cos(a) * dt * 2; c.side += (c.side >= 0 ? 1 : -1) * dt; }
      const cast = near < 28; if (cast !== c.cast) { c.cast = cast; c.g.traverse(m => m.layers[cast ? 'enable' : 'disable'](1)); }
      let turn = (wait && c.p ? Math.atan2(me.x - G.x, me.z - G.z) : d) - c.g.rotation.y; turn = Math.atan2(Math.sin(turn), Math.cos(turn)); if (c.p) { c.g.rotation.y += turn * Math.min(1, dt * 4); if (near < 75) { if (wait) { c.p.play('wave'); c.p.tick(dt); } else c.p.move(v, dt); } }
      else if (near < 90) { const S = c.state; Object.assign(S, { x: G.x, y: G.y, z: G.z, v, dist: S.dist + v * dt, pedal: S.pedal + v * dt * 1.5, dir: S.dir + Math.atan2(Math.sin(d - S.dir), Math.cos(d - S.dir)) * Math.min(1, dt * 4) }); c.f.update(S, dt); }
    }
    for (const p of this.gather) { const d = Math.hypot(me.x - p.group.position.x, me.z - p.group.position.z); p.group.visible = d < 150; if (p.contact) p.contact.visible = p.group.visible; if (d < 80) { p.play(p.clip); p.tick(dt); } }
  }
  // Greets everyone within reach who has not been greeted yet; returns how many answered.
  greet(me, r = 9) { let n = 0; for (const c of this.list) if (c.g.visible && !(c.hello > -20) && Math.hypot(me.x - c.g.position.x, me.z - c.g.position.z) < r) { c.hello = 2.6; n++; } return n; }
}
