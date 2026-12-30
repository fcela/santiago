// A grid of light probes, baked at load from the buildings themselves.
//
// Each 16 m cell holds the average colour of the facades around it,
// weighted by frontage and height, and how much sky is visible there.
// Materials read it two ways: enclosed places get that colour bounced
// back onto them (a white gallery wall lights the granite opposite, a
// granite canyon stays grey), and glass reflects the colour of what is
// actually across the street instead of only the sky.
//
// It is an approximation with the right inputs: measured facade colours
// where a front was checked, the same palette the estimates use where
// it was not, and the baked sky visibility. It is not ray tracing and
// does not pretend to be.

const hex = value => {
  const match = /#([0-9a-f]{6})/i.exec(value || '');
  if (!match) return null;
  const n = parseInt(match[1], 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export function facadeColour(building) {
  const look = building.look?.m;
  const measured = hex(look) || hex(building.tint?.c);
  if (measured) return measured;
  if (building.k === 'church' || building.k === 'old') return [.62, .57, .49]; // granite
  if (building.k === 'block' || building.k === 'big') return [.72, .68, .62];
  return [.8, .76, .68]; // white and warm plaster, the common case
}

export function buildProbeGrid(W, cell = 16) {
  const nx = Math.max(1, Math.ceil(W.width / cell));
  const nz = Math.max(1, Math.ceil(W.depth / cell));
  const sum = new Float64Array(nx * nz * 4); // r, g, b, weight
  const at = (x, z) => {
    const i = Math.floor((x - W.bounds.x0) / cell);
    const j = Math.floor((z - W.bounds.z0) / cell);
    return i < 0 || j < 0 || i >= nx || j >= nz ? -1 : j * nx + i;
  };
  for (const building of W.buildings || []) {
    const ring = building.r?.[0];
    if (!ring || ring.length < 6) continue;
    const colour = facadeColour(building);
    const height = Math.max(2, Math.min(30, building.h || 6));
    for (let k = 0; k < ring.length; k += 2) {
      const ax = ring[k], az = ring[k + 1];
      const bx = ring[(k + 2) % ring.length], bz = ring[(k + 3) % ring.length];
      const length = Math.hypot(bx - ax, bz - az);
      const steps = Math.max(1, Math.ceil(length / (cell / 2)));
      for (let s = 0; s < steps; s++) {
        const index = at(ax + (bx - ax) * (s + .5) / steps, az + (bz - az) * (s + .5) / steps);
        if (index < 0) continue;
        const weight = length / steps * height;
        sum[index * 4] += colour[0] * weight;
        sum[index * 4 + 1] += colour[1] * weight;
        sum[index * 4 + 2] += colour[2] * weight;
        sum[index * 4 + 3] += weight;
      }
    }
  }
  const rgb = new Float64Array(nx * nz * 3);
  const known = new Uint8Array(nx * nz);
  for (let i = 0; i < nx * nz; i++) {
    if (sum[i * 4 + 3] > 0) {
      known[i] = 1;
      for (let c = 0; c < 3; c++) rgb[i * 3 + c] = sum[i * 4 + c] / sum[i * 4 + 3];
    }
  }
  // Diffuse colour into cells with no facade, so a square takes the
  // colour of the fronts around it rather than a default.
  for (let pass = 0; pass < 40; pass++) {
    let filled = 0;
    const next = Float64Array.from(rgb);
    const nextKnown = Uint8Array.from(known);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const index = j * nx + i;
      if (known[index]) continue;
      let r = 0, g = 0, b = 0, n = 0;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const ii = i + di, jj = j + dj;
        if (ii < 0 || jj < 0 || ii >= nx || jj >= nz || !known[jj * nx + ii]) continue;
        const other = (jj * nx + ii) * 3;
        r += rgb[other]; g += rgb[other + 1]; b += rgb[other + 2]; n++;
      }
      if (n) {
        next[index * 3] = r / n; next[index * 3 + 1] = g / n; next[index * 3 + 2] = b / n;
        nextKnown[index] = 1; filled++;
      }
    }
    rgb.set(next); known.set(nextKnown);
    if (!filled) break;
  }
  const data = new Uint8Array(nx * nz * 4);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const index = j * nx + i;
    const colour = known[index] ? [rgb[index * 3], rgb[index * 3 + 1], rgb[index * 3 + 2]] : [.62, .6, .55];
    data[index * 4] = Math.round(Math.max(0, Math.min(1, colour[0])) * 255);
    data[index * 4 + 1] = Math.round(Math.max(0, Math.min(1, colour[1])) * 255);
    data[index * 4 + 2] = Math.round(Math.max(0, Math.min(1, colour[2])) * 255);
    data[index * 4 + 3] = Math.round(openness(W, W.bounds.x0 + (i + .5) * cell, W.bounds.z0 + (j + .5) * cell) * 255);
  }
  return { data, nx, nz, cell };
}

function openness(W, x, z) {
  if (!W.sky?.length) return 1;
  const nx = Math.round(W.width / 2);
  const i = Math.max(0, Math.min(nx - 1, Math.floor((x - W.bounds.x0) / 2)));
  const j = Math.max(0, Math.floor((z - W.bounds.z0) / 2));
  const k = (j * nx + i) * 2;
  return k < W.sky.length ? W.sky[k] / 255 : 1;
}
