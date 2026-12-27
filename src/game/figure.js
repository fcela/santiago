// The player's figure: a pilgrim walking, cycling or riding.
import * as THREE from 'three/webgpu';
import { Person } from '../actors/people.js'; import { Horse } from '../actors/horse.js'; import { Bicycle } from '../actors/bicycle.js';
export class Figure {
  constructor(lib, horse, way, who, o = {}) { this.way = way; this.group = new THREE.Group(); this.body = new THREE.Group(); this.group.add(this.body); this.man = new Person(lib, who, { pack: way === 'bike' ? -1 : o.pack ?? 0, hat: way === 'bike' ? null : o.hat ?? 'felt', staff: way === 'foot' }); if (way === 'bike') { this.bike = new Bicycle(); this.body.add(this.bike.group); } if (way === 'horse') { this.horse = new Horse(horse, o.far); this.body.add(this.horse.group); } this.body.add(this.man.group); }
  update(t, dt) {
    const g = this.group; g.position.set(t.x, t.y + t.air, t.z); g.rotation.set(this.way === 'foot' ? 0 : -Math.atan(t.slope), t.dir, this.way === 'bike' ? -t.lean : -t.lean * .35, 'YXZ'); this.man.t += this.way === 'foot' ? 0 : dt;
    if (this.way === 'foot') { if (this.act) { this.man.play(this.act); this.man.tick(dt); if (this.man.t > this.actFor || Math.abs(t.v) > .4) this.act = null; } else this.man.move(t.v, dt); }
    else if (this.way === 'bike') { const s = t.steer * .42 / (1 + Math.abs(t.v) * .25), b = this.bike; b.update({ dist: t.dist, pedal: t.pedal, steer: s }); g.updateMatrixWorld(true); this.man.seat({ y: 1.05, z: -.27, lean: .48 + (t.fast ? .14 : 0), hands: b.grips(s), feet: b.pedals(), knee: [.05, .2, 1] }); }
    else { const h = this.horse; h.update(t.v, dt, t.steer); g.updateMatrixWorld(true); const up = t.fast ? .05 : 0; this.man.seat({ y: 1.5 + h.bob + up, z: -.12 + h.bob * .4, lean: .04 + up * 4 + h.rock * .5, hands: [[.1, 1.6 + h.bob * .7, .27]], feet: [[.36, .82 + h.bob, .02], [.36, .82 + h.bob, .02]], knee: [.9, .2, 1] }); }
  }
  greet() { if (this.way === 'foot') { this.act = 'wave'; this.actFor = 2.4; this.man.t = 0; } }
}
