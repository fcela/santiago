// Eye adaptation, approximated from how much sky is visible where the
// camera stands. Emerging from a shaded street into Praza do Obradoiro
// should feel like emerging: exposure eases down over about a second,
// and eases back up in a narrow street. A luminance readback would be
// exact and would stall the frame; the baked sky visibility is already
// the quantity the materials use, and it is free to read.

// skyvis.bin: two bytes per 2 m cell, the first how much sky is visible.
export function openSkyAt(sky, bounds, width, x, z) {
  const nx = Math.round(width / 2);
  const i = Math.max(0, Math.min(nx - 1, Math.floor((x - bounds.x0) / 2)));
  const j = Math.max(0, Math.floor((z - bounds.z0) / 2));
  const k = (j * nx + i) * 2;
  return k < sky.length ? sky[k] / 255 : 1;
}

export function exposureTarget(base, open) {
  const o = Math.max(0, Math.min(1, open));
  return base * (1.17 - .3 * o);
}

export function adaptExposure(current, base, open, dt) {
  const target = exposureTarget(base, open);
  const k = 1 - Math.exp(-Math.max(0, dt) / 1.1);
  return current + (target - current) * k;
}
