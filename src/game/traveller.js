// Movement on foot, by bicycle and on horseback (no rendering, usable in tests), and the figure shown for each.
export const WAYS = {
  foot: { name: 'On foot', cruise: 2, fast: 4.6, up: 3.2, down: 5.5, turn: 2.6, grip: 0, r: .3, nose: 0, effort: .05, slope: 2.2 },
  bike: { name: 'By bicycle', cruise: 6, fast: 10, up: 2.3, down: 5, turn: 1.9, grip: .115, side: 4, r: .34, nose: .85, effort: .06, slope: 5.4, roll: true },
  horse: { name: 'On horseback', cruise: 3.7, fast: 8, up: 2.4, down: 4, turn: 1.6, grip: .09, side: 3.4, r: .45, nose: 1.15, effort: .045, slope: 2.4 },
};
export class Traveller {
  constructor(W, way = 'foot') { this.W = W; this.set(way); this.place(0, 0, 0); this.stamina = 1; this.dist = 0; this.others = []; }
  set(way) { this.way = way; this.k = WAYS[way]; }
  place(x, z, dir) { Object.assign(this, { x, z, dir, y: this.W.height(x, z), v: 0, steer: 0, slope: 0, air: 0, vy: 0, bump: false, pedal: 0, lean: 0, tip: 0, spin: 0, push: 0 }); }
  onStairs(x, z) { return this.W.floors.some(f => f(x, z) !== null); }
  open(x, z, dir) {
    const k = this.k, s = Math.sin(dir), c = Math.cos(dir); for (const n of k.nose ? [k.nose, 0, -k.nose * .6] : [0]) if (!this.W.fits(x + s * n, z + c * n, k.r)) return false;
    if (this.way !== 'foot' && this.onStairs(x + s * k.nose, z + c * k.nose)) return false; if (this.way === 'foot' && Math.abs(this.W.height(x, z) - this.y) > .55) return false; return true;
  }
  // Turbo: three times the speed without tiring. Long steps are divided so that no wall is skipped.
  step(dt, i) { const n = Math.min(12, Math.max(1, Math.ceil(Math.abs(this.v) * dt / .3))); for (let k = 0; k < n; k++) this.part(dt / n, i); }
  part(dt, i) { // i: { go -1..1, turn -1..1, fast, hop }
    const T = i.turbo ? 3 : 1, k = T > 1 ? { ...this.k, cruise: this.k.cruise * T, fast: this.k.fast * T, up: this.k.up * T, down: this.k.down * T, grip: this.k.grip / 2, effort: 0 } : this.k; this.fast = i.fast && this.stamina > .02 && i.go > 0 && !this.tired; if (this.stamina < .02) this.tired = true; if (this.stamina > .3) this.tired = false; const goal = i.go > 0 ? (this.fast ? k.fast : k.cruise) * i.go * Math.max(.45, 1 - Math.max(0, this.slope) * k.slope) : i.go * 1.2; const g = k.roll ? -9.8 * this.slope * .55 : 0;
    if (i.go > .05) { if (this.v < goal) this.v = Math.min(goal, this.v + (k.up * (1 - .6 * this.v / k.fast) + g) * dt); else this.v = Math.max(goal, this.v - (k.roll ? .5 : k.down * .5) * dt + Math.max(0, g) * dt); } else if (i.go < -.05) this.v = this.v > .05 ? Math.max(0, this.v - k.down * dt) : Math.max(goal, this.v - 2 * dt); else if (k.roll) { this.v += g * (Math.abs(this.v) > .3 ? 1 : 0) * dt; this.v -= Math.sign(this.v) * Math.min(Math.abs(this.v), (.35 + .012 * this.v * this.v) * dt); } else this.v -= Math.sign(this.v) * Math.min(Math.abs(this.v), k.down * .7 * dt);
    if (i.turbo === false && this.v > this.k.fast * 1.35) this.v = Math.max(this.k.fast, this.v - 20 * dt); else this.v = Math.min(this.v, k.fast * 1.35); this.stamina = Math.max(0, Math.min(1, this.stamina + (this.fast ? -k.effort * (1 + Math.max(0, this.slope) * 6) : .03) * dt)); this.steer += (i.turn - this.steer) * Math.min(1, dt * (k.grip ? 6 : 12));
    const a = Math.abs(this.v), bend = this.steer * k.turn / (1 + a * k.grip * 1.3) * (k.grip ? Math.min(1, Math.max(a / 1.4, i.go || i.turn ? .35 : 0)) : 1), most = k.side && T === 1 ? k.side / Math.max(1, a) : 9, yaw = Math.max(-most, Math.min(most, bend)); const nd = this.dir + yaw * dt * (this.v < -.05 && k.grip ? -1 : 1); if (!k.nose || this.open(this.x, this.z, nd) || !this.open(this.x, this.z, this.dir)) this.dir = nd; // The lean that balances the turn, reached like a weight on a spring
    { const want = Math.max(-.6, Math.min(.6, Math.atan(yaw * this.v / 9.8))); this.tip += ((want - this.lean) * 60 - this.tip * 13) * dt; this.lean += this.tip * dt; }
    if (i.hop && !this.air) { this.vy = this.way === 'horse' ? 4.4 : 3.4; this.air = .001; } if (this.air) { this.air += this.vy * dt; this.vy -= 9.8 * dt; if (this.air <= 0) { this.air = this.vy = 0; this.landed = true; } }
    const len = this.v * dt; this.bump = false; if (Math.abs(len) < 1e-6) { this.y += (this.W.height(this.x, this.z) - this.y) * Math.min(1, dt * 12); return; }
    let d = this.dir, ok = false; const inside = !this.open(this.x, this.z, this.dir); for (let o = 0; o < 1.45 && !ok; o += .12) for (const s of o ? [1, -1] : [1]) { const x = this.x + Math.sin(this.dir + o * s) * len * Math.cos(o), z = this.z + Math.cos(this.dir + o * s) * len * Math.cos(o); if (this.open(x, z, this.dir + (k.nose ? o * s * .5 : 0)) || (inside && !this.W.blocked(x, z))) { ok = true; d = this.dir + o * s; if (o) { this.v *= 1 - Math.min(.9, o * 1.6 * dt); if (k.nose) this.dir += s * Math.min(o, 2.4 * dt); } this.x = x; this.z = z; break; } }
    if (!ok) { this.bump = a > 2; this.v *= Math.max(0, 1 - 14 * dt); if (Math.abs(this.v) < .3) this.v = 0; return; }
    const y = this.W.height(this.x, this.z), e = .8, s = Math.sin(d), c = Math.cos(d), sl = (this.W.height(this.x + s * e, this.z + c * e) - this.W.height(this.x - s * e, this.z - c * e)) / (2 * e); this.slope += (Math.max(-.5, Math.min(.5, sl)) - this.slope) * Math.min(1, dt * 6); this.y += (y - this.y) * Math.min(1, dt * 16); this.dist += Math.abs(len); // Gears keep the pedals between about 60 and 85 turns a minute
    this.spin += ((i.go > 0 ? Math.min(6.2 + a * .27, a * 2.6) : 0) - this.spin) * Math.min(1, dt * 5); this.push += ((i.go > 0 ? 1 : 0) - this.push) * Math.min(1, dt * 4); this.pedal += this.spin * dt;
  }
}
