// Light returned by walls and paving. The city is reduced to a grid of heights and colours; from points in the streets, rays are followed through
// it to the walls and the ground they meet, and each of those is lit by the sun (if nothing stands in the way) and by the sky.
// This file has no dependence on the browser or on three.js, so that the worker and the tests can use it.
export const STEP = 2, CELL = 4, SIZE = 64, FLOORS = 4; // metres per height cell, metres between points, points along each side, layers above the ground
export const layer = k => 1.5 * (2 ** (k + 1) - 1); // height of a layer above the ground: 1.5, 4.5, 10.5 and 22.5 m
const GRASS = [.1, .13, .045], PAVED = [.3, .285, .26], linear = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
export const albedo = hex => { const m = /#([0-9a-f]{6})/i.exec(hex || ''); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16, n >> 8 & 255, n & 255].map(v => linear(v / 255)); };
const STONE = albedo('#968c7a'), PLASTER = albedo('#d6d2c8');
// Colour of a building's walls: read from its model where it has one, stone or plaster otherwise
export function wallColour(b) {
  const T = b.terrace, t = T && albedo((Array.isArray(T[0]) ? T[0] : T)[3]); if (t) return t; const m = b.look?.m || '', c = albedo(m) || (typeof b.tint?.c === 'string' ? albedo(b.tint.c) : null); if (c) return c;
  return /^[sx]/.test(m) || b.k === 'church' || b.k === 'old' && !/^p/.test(m) ? STONE : PLASTER;
}
export function cityGrid(W) {
  const { x0, z0 } = W.bounds, nx = Math.ceil(W.width / STEP), nz = Math.ceil(W.depth / STEP), n = nx * nz, floor = new Float32Array(n), top = new Float32Array(n), rgb = new Uint8Array(n * 4), T = W.terrain;
  const put = (i, c) => { for (let k = 0; k < 3; k++) rgb[i * 4 + k] = Math.round(255 * Math.sqrt(c[k])); }; // stored as square roots, which keeps dark colours apart
  for (let j = 0, i = 0; j < nz; j++) for (let k = 0; k < nx; k++, i++) { const x = Math.min(T.nx - 1.001, (k + .5) * STEP / T.step), z = Math.min(T.nz - 1.001, (j + .5) * STEP / T.step), a = Math.floor(x), b = Math.floor(z), u = x - a, v = z - b, H = W.heights, q = b * T.nx + a; floor[i] = top[i] = (H[q] * (1 - u) + H[q + 1] * u) * (1 - v) + (H[q + T.nx] * (1 - u) + H[q + T.nx + 1] * u) * v; put(i, GRASS); rgb[i * 4 + 3] = 255; }
  const disc = (x, z, r) => { for (let j = Math.max(0, Math.floor((z - r - z0) / STEP)); j <= Math.min(nz - 1, (z + r - z0) / STEP); j++) for (let i = Math.max(0, Math.floor((x - r - x0) / STEP)); i <= Math.min(nx - 1, (x + r - x0) / STEP); i++) if (Math.hypot(x0 + (i + .5) * STEP - x, z0 + (j + .5) * STEP - z) <= r) put(j * nx + i, PAVED); };
  const fill = (ring, f) => { let a = 1e9, b = -1e9; for (let i = 1; i < ring.length; i += 2) { a = Math.min(a, ring[i]); b = Math.max(b, ring[i]); } for (let j = Math.max(0, Math.floor((a - z0) / STEP)); j <= Math.min(nz - 1, (b - z0) / STEP); j++) { const z = z0 + (j + .5) * STEP, X = []; for (let i = 0, k = ring.length - 2; i < ring.length; k = i, i += 2) if (ring[i + 1] > z !== ring[k + 1] > z) X.push(ring[i] + (z - ring[i + 1]) / (ring[k + 1] - ring[i + 1]) * (ring[k] - ring[i])); X.sort((p, q) => p - q); for (let k = 0; k + 1 < X.length; k += 2) for (let i = Math.max(0, Math.ceil((X[k] - x0) / STEP - .5)); i <= Math.min(nx - 1, Math.floor((X[k + 1] - x0) / STEP - .5)); i++) f(j * nx + i); } };
  for (const r of W.roads || []) if (!/path|track/.test(r.k)) for (let i = 2; i < r.p.length; i += 2) { const dx = r.p[i] - r.p[i - 2], dz = r.p[i + 1] - r.p[i - 1], m = Math.ceil(Math.hypot(dx, dz) / 2) || 1; for (let k = 0; k <= m; k++) disc(r.p[i - 2] + dx * k / m, r.p[i - 1] + dz * k / m, r.w / 2 + 2.5); }
  for (const a of W.areas || []) if (/square|parking/.test(a.k)) fill(a.r[0], i => put(i, PAVED));
  for (const b of W.buildings || []) { if (b.k === 'canopy' || !(b.h > 0)) continue; const c = wallColour(b), y = b.y + b.h + 1; fill(b.r[0], i => { top[i] = Math.max(top[i], y); put(i, c); }); for (const h of b.r.slice(1)) fill(h, i => { top[i] = floor[i]; put(i, PAVED); }); }
  return { x0, z0, nx, nz, floor, top, rgb };
}
// True where nothing in the grid stands between a point and the sun
export function sunlit(G, x, y, z, d) {
  const h = Math.hypot(d[0], d[2]); if (d[1] <= 0) return false; for (let t = 2; t * d[1] < 45; t += STEP / Math.max(h, .2) * (t > 40 ? 2 : 1)) { const i = Math.floor((x + d[0] * t - G.x0) / STEP), j = Math.floor((z + d[2] * t - G.z0) / STEP); if (i < 0 || j < 0 || i >= G.nx || j >= G.nz) return true; if (G.top[j * G.nx + i] > y + d[1] * t) return false; } return true;
}
const half = v => { if (!(Math.abs(v) > 6e-5)) return 0; const s = v < 0 ? 0x8000 : 0, a = Math.min(Math.abs(v), 65000), e = Math.floor(Math.log2(a)); return s | (e + 15 << 10) + Math.min(1023, Math.floor((a / 2 ** e - 1) * 1024)); };
// Rays spread evenly over the sphere
export const sphere = n => Array.from({ length: n }, (_, i) => { const y = 1 - (i + .5) * 2 / n, r = Math.sqrt(1 - y * y), a = i * 2.399963; return [Math.cos(a) * r, y, Math.sin(a) * r]; });
// Light arriving at a point from walls and ground: its mean over all directions (r, g, b), and the direction it mostly comes from, as a vector no longer than 1
export function gather(G, x, y, z, light, rays) {
  const { x0, z0, nx, nz, top, floor, rgb } = G, S = light.sun, d = light.dir, K = light.sky, out = [0, 0, 0, 0, 0, 0]; let sum = 0, hits = 0;
  for (const [rx, ry, rz] of rays) {
    const flat = Math.hypot(rx, rz), dt = STEP * .75 / Math.max(flat, .35); let i = -1, j = -1;
    for (let t = dt * .6; t < 90; t += t > 30 ? dt * 2 : dt) {
      const px = x + rx * t, py = y + ry * t, pz = z + rz * t, a = Math.floor((px - x0) / STEP), b = Math.floor((pz - z0) / STEP); if (a < 0 || b < 0 || a >= nx || b >= nz || py > y + 60) break; const q = b * nx + a; if (top[q] <= py) { i = a; j = b; continue; }
      // The surface met: ground, a roof, or a wall facing back along the step that crossed it
      let n; const wall = top[q] - floor[q] > 1.5 && top[q] - py > .8; if (!wall) n = [0, 1, 0]; else { const g = (e, f) => { const u = a + e, v = b + f; return u < 0 || v < 0 || u >= nx || v >= nz || top[v * nx + u] - floor[v * nx + u] < 1.5 ? 1 : 0; }; let gx = g(1, 0) - g(-1, 0) + .5 * (g(1, 1) + g(1, -1) - g(-1, 1) - g(-1, -1)), gz = g(0, 1) - g(0, -1) + .5 * (g(1, 1) + g(-1, 1) - g(1, -1) - g(-1, -1)); if (gx * rx + gz * rz >= 0) { gx = -rx; gz = -rz; } const l = Math.hypot(gx, gz) || 1; n = [gx / l, 0, gz / l]; }
      const facing = n[0] * d[0] + n[1] * d[1] + n[2] * d[2], hx = px + n[0] * 2.2 - rx * .5, hz = pz + n[2] * 2.2 - rz * .5, hy = wall ? py : Math.max(py, top[q]) + .3, lit = facing > 0 && sunlit(G, hx, hy, hz, d) ? facing / Math.PI : 0, open = wall ? .3 : .55;
      hits++; let m = 0; for (let k = 0; k < 3; k++) { const c = rgb[q * 4 + k] / 255, L = c * c * (S[k] * lit + K[k] * open); out[k] += L; m += L; } out[3] += rx * m; out[4] += ry * m; out[5] += rz * m; sum += m; break;
    }
  }
  // Light goes on between the walls after its first return: in proportion to the share of the view that they fill and to their brightness
  const n = rays.length, more = 1 / (1 - .42 * hits / n); for (let k = 0; k < 3; k++) out[k] *= more / n; if (sum > 0) for (let k = 3; k < 6; k++) out[k] /= sum; return out;
}
// Points around (x, z), written as two blocks of half floats: colour and direction, both multiplied by the fourth value, which is 0 inside buildings
export function bake(G, x, z, light, count = 72) {
  const ox = Math.round(x / CELL) - SIZE / 2, oz = Math.round(z / CELL) - SIZE / 2, n = SIZE * SIZE * FLOORS * 4, colour = new Uint16Array(n), from = new Uint16Array(n), rays = sphere(count), one = half(1), mean = [0, 0, 0]; let m = 0;
  for (let j = 0; j < SIZE; j++) for (let i = 0; i < SIZE; i++) {
    const px = (ox + i + .5) * CELL, pz = (oz + j + .5) * CELL, a = Math.floor((px - G.x0) / STEP), b = Math.floor((pz - G.z0) / STEP); if (a < 0 || b < 0 || a >= G.nx || b >= G.nz) continue; const q = b * G.nx + a;
    for (let k = 0; k < FLOORS; k++) { const y = G.floor[q] + layer(k), o = ((k * SIZE + j) * SIZE + i) * 4; if (G.top[q] > y) continue; const g = gather(G, px, y, pz, light, rays); for (let c = 0; c < 3; c++) { colour[o + c] = half(g[c]); from[o + c] = half(g[c + 3]); if (k < 2) mean[c] += g[c]; } if (k < 2) m++; colour[o + 3] = from[o + 3] = one; }
  }
  return { x: ox * CELL, z: oz * CELL, colour, from, mean: mean.map(v => v / Math.max(1, m)) };
}
