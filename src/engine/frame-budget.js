// A slow controller for frame time. The chosen quality level is a ceiling:
// sustained slow frames step the pixel ratio and ambient occlusion down,
// sustained fast frames step them back up, and long pauses between steps
// keep the picture from breathing in and out.
export const FRAME_STEPS = [
  { scale: 1, ao: 1 },
  { scale: .88, ao: .8 },
  { scale: .76, ao: .62 },
  { scale: .64, ao: .45 },
  { scale: .54, ao: .32 },
];

export class FrameBudget {
  constructor({ slow = 21, fast = 17.4, degradeAfter = 1800, recoverAfter = 9000, cooldown = 3500 } = {}) {
    Object.assign(this, { slow, fast, degradeAfter, recoverAfter, cooldown });
    this.reset();
  }
  reset() {
    this.step = 0;
    this.average = null;
    this.slowFor = 0;
    this.fastFor = 0;
    this.wait = 2500; // let loading and shader compilation finish first
    return FRAME_STEPS[0];
  }
  // Returns the new step when it changes, otherwise null.
  observe(ms) {
    if (!Number.isFinite(ms) || ms <= 0 || ms > 250) return null; // tab switch, breakpoint, first frame
    this.average = this.average === null ? ms : this.average + (ms - this.average) * .045;
    if (this.wait > 0) { this.wait -= ms; return null; }
    if (this.average > this.slow) { this.slowFor += ms; this.fastFor = 0; }
    else if (this.average < this.fast) { this.fastFor += ms; this.slowFor = 0; }
    else { this.slowFor = 0; this.fastFor = 0; }
    if (this.slowFor >= this.degradeAfter && this.step < FRAME_STEPS.length - 1) {
      this.step++; this.slowFor = 0; this.wait = this.cooldown;
      return FRAME_STEPS[this.step];
    }
    if (this.fastFor >= this.recoverAfter && this.step > 0) {
      this.step--; this.fastFor = 0; this.wait = this.cooldown;
      return FRAME_STEPS[this.step];
    }
    return null;
  }
}
