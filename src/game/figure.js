// The player's figure: a pilgrim walking, cycling or riding.
import * as THREE from 'three/webgpu';
import { Person } from '../actors/people.js'; import { Horse } from '../actors/horse.js'; import { Bicycle } from '../actors/bicycle.js';
export class Figure {
  constructor(lib, horse, way, who, o = {}) { this.way = way; this.stand = 1; this.acc = this.v = 0; this.group = new THREE.Group(); this.body = new THREE.Group(); this.group.add(this.body); this.man = new Person(lib, who, { pack: way === 'bike' ? -1 : o.pack ?? 0, hat: way === 'bike' ? null : o.hat ?? 'felt', staff: way === 'foot' }); if (way === 'bike') { this.bike = new Bicycle(); this.body.add(this.bike.group); } if (way === 'horse') { this.horse = new Horse(horse, o.far); this.body.add(this.horse.group); } this.body.add(this.man.group); }
  // `height(x, z)`: height of the street, for feet and hooves
  update(t, dt, height = null) {
    const turning = dt > 0 ? Math.atan2(Math.sin(t.dir - (this.dir ?? t.dir)), Math.cos(t.dir - (this.dir ?? t.dir))) / dt : 0; this.dir = t.dir; this.yaw = (this.yaw || 0) + (Math.max(-3, Math.min(3, turning)) - (this.yaw || 0)) * Math.min(1, dt * 10); if (dt > 0) this.acc += (Math.max(-6, Math.min(6, (t.v - this.v) / dt)) - this.acc) * Math.min(1, dt * 6); this.v = t.v;
    const g = this.group; g.position.set(t.x, t.y + t.air, t.z); g.rotation.set(this.way === 'foot' ? 0 : -Math.atan(t.slope), t.dir, -t.lean * { foot: .5, bike: 1, horse: .3 }[this.way], 'YXZ'); this.man.t += this.way === 'foot' ? 0 : dt;
    if (this.way === 'foot') { if (this.act) { this.man.play(this.act); this.man.tick(dt); if (this.man.t > this.actFor || Math.abs(t.v) > .4) this.act = null; } else { g.rotation.x = Math.max(-.05, Math.min(.07, this.acc * .014)) + Math.max(-.05, Math.min(.09, t.slope * .28)); this.man.move(t.v, dt, height); } }
    else if (this.way === 'bike') {
      // Standing still, the rider comes off the saddle, puts the left foot on the street and leans the bicycle to that side; riding hard, the bicycle sways under each push on the pedals
      this.stand += ((Math.abs(t.v) < .7 ? 1 : 0) - this.stand) * Math.min(1, dt * 6); const o = this.stand, k = Math.min(1, Math.abs(t.v) / 6), s = t.steer * .42 / (1 + Math.abs(t.v) * .25) + o * .12, b = this.bike, push = t.push || 0, sway = Math.sin(t.pedal) * (t.fast ? .05 : .014) * push; g.rotation.z += sway - .1 * o;
      b.update({ dist: t.dist, pedal: t.pedal, steer: s }); g.updateMatrixWorld(true); const f = b.pedals(), mix = (a, c) => a.map((v, i) => v + (c[i] - v) * o); f[0] = mix(f[0], [.3, .09 - (height ? Math.max(-.1, Math.min(.1, t.y - height(t.x + Math.cos(t.dir) * .33, t.z - Math.sin(t.dir) * .33))) : 0), .02]);
      this.man.seat({ y: 1.05 - .1 * o + Math.abs(Math.sin(t.pedal)) * .008 * push, z: -.27 + .2 * o, lean: .48 + (t.fast ? .16 : 0) + k * .05 - .16 * o - Math.min(0, this.acc) * -.012, hands: b.grips(s), feet: f, knee: [.05 + .2 * o, .2, 1] });
    }
    else {
      const h = this.horse, c = Math.cos(t.dir), n = Math.sin(t.dir), tilt = -t.slope; h.update(t.v, dt, t.steer, this.yaw, height && ((x, z) => height(t.x + c * x + n * z, t.z - n * x + c * z) - t.y + tilt * z)); g.updateMatrixWorld(true);
      // At the trot the rider rises every other beat; at the canter the hips follow the back of the horse
      const rise = h.mix.trot * h.amp * (.5 - .5 * Math.cos(h.phase * Math.PI * 2)) * .085, up = h.mix.canter * .05 + rise; this.man.seat({ y: 1.5 + h.bob + up, z: -.12 + h.bob * .4 + rise * .7, lean: .05 + h.mix.trot * .1 + h.mix.canter * .22 + rise * 1.2 + h.rock * .5 + this.acc * .02, hands: [[.1, 1.6 + h.bob * .7, .27]], feet: [[.37, .93 + h.bob * .8, .06], [.37, .93 + h.bob * .8, .06]], knee: [.6, .1, 1] });
    }
  }
  greet() { if (this.way === 'foot') { this.act = 'wave'; this.actFor = 2.4; this.man.t = 0; } }
}
