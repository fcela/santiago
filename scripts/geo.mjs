// Shared geometry: map projection, rasters and polygons.
// Game coordinates are metres from the middle of the Praza do Obradoiro: x east, z south, y altitude.
import fs from 'node:fs';
export const LAT0 = 42.8806, LON0 = -8.5456;
const KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KZ = 111100;
export const project = p => [(p.lon - LON0) * KX, -(p.lat - LAT0) * KZ];

// Longitude and latitude to UTM zone 29 (GRS80), the projection of the elevation files.
export function utm29(lon, lat) {
  const r = Math.PI / 180, a = 6378137, f = 1 / 298.257222101, e2 = f * (2 - f), ep = e2 / (1 - e2), k = .9996;
  const p = lat * r, l = (lon + 9) * r, N = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep * Math.cos(p) ** 2, A = Math.cos(p) * l;
  const M = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * p - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * Math.sin(2 * p) + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * Math.sin(4 * p) - 35 * e2 ** 3 / 3072 * Math.sin(6 * p));
  return [500000 + k * N * (A + (1 - T + C) * A ** 3 / 6), k * (M + N * Math.tan(p) * (A * A / 2 + (5 - T + 9 * C + 4 * C * C) * A ** 4 / 24))];
}
// Uncompressed single-band GeoTIFF with 16-bit values.
export function raster(file) {
  const b = fs.readFileSync(file); if (b.toString('latin1', 0, 2) !== 'II') throw new Error('expected a little-endian TIFF');
  const tags = {}, at = b.readUInt32LE(4), size = { 3: 2, 4: 4, 12: 8 };
  for (let i = 0; i < b.readUInt16LE(at); i++) {
    const o = at + 2 + i * 12, type = b.readUInt16LE(o + 2), n = b.readUInt32LE(o + 4), s = size[type]; if (!s) continue;
    const p = n * s <= 4 ? o + 8 : b.readUInt32LE(o + 8);
    tags[b.readUInt16LE(o)] = Array.from({ length: n }, (_, k) => type === 3 ? b.readUInt16LE(p + k * 2) : type === 4 ? b.readUInt32LE(p + k * 4) : b.readDoubleLE(p + k * 8));
  }
  const w = tags[256][0], h = tags[257][0], strips = tags[273], rows = tags[278]?.[0] ?? h, [sx, sy] = tags[33550], tie = tags[33922], v = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) v[y * w + x] = b.readInt16LE(strips[y / rows | 0] + ((y % rows) * w + x) * 2);
  const grid = (x, z) => { const [E, N] = utm29(LON0 + x / KX, LAT0 - z / KZ); return [(E - tie[3]) / sx - .5, (tie[4] - N) / sy - .5]; };
  const r = {
    w, h, v, sx, sy,
    nearest(x, z) { const [u, t] = grid(x, z), i = Math.round(u), j = Math.round(t); return i < 0 || j < 0 || i >= w || j >= h ? 0 : v[j * w + i]; },
    linear(x, z) {
      let [u, t] = grid(x, z); u = Math.max(0, Math.min(w - 1.001, u)); t = Math.max(0, Math.min(h - 1.001, t));
      const i = u | 0, j = t | 0, a = u - i, c = t - j, k = j * w + i; return (v[k] * (1 - a) + v[k + 1] * a) * (1 - c) + (v[k + w] * (1 - a) + v[k + w + 1] * a) * c;
    },
    blur(s) {
      const R = Math.ceil(s * 2.5); let q = v;
      for (const [dx, dy] of [[1, 0], [0, 1]]) { const o = new Float32Array(q.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 0, t = 0; for (let i = -R; i <= R; i++) { const X = x + dx * i, Y = y + dy * i; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const g = Math.exp(-i * i / (2 * s * s)); a += q[Y * w + X] * g; t += g; } o[y * w + x] = a / t; } q = o; }
      v.set(q); return r;
    },
  }; return r;
}
export const area = r => { let s = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
export const inside = (x, z, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
export const box = r => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const p of r) { a = Math.min(a, p[0]); b = Math.min(b, p[1]); c = Math.max(c, p[0]); d = Math.max(d, p[1]); } return [a, b, c, d]; };
export const segment = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return [Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z), t]; };
export const toLine = (x, z, l) => { let d = 1e9; for (let i = 1; i < l.length; i++) d = Math.min(d, segment(x, z, l[i - 1], l[i])[0]); return d; };
const near = (a, b, e = .02) => Math.hypot(a[0] - b[0], a[1] - b[1]) < e;
export const open = r => near(r[0], r.at(-1)) ? r.slice(0, -1) : r;
export const wind = (r, ccw) => (area(r) > 0) === ccw ? r : r.slice().reverse();
// Drops points closer than 25 cm to their neighbour or lying on a straight wall.
export function tidy(r) {
  let o = r.filter((p, i) => !near(p, r[(i + 1) % r.length], .25)), again = true;
  while (again && o.length > 3) { again = false; for (let i = 0; i < o.length; i++) { const a = o.at(i - 1), b = o[i], c = o[(i + 1) % o.length]; if (segment(b[0], b[1], a, c)[0] < .06) { o.splice(i, 1); again = true; break; } } }
  return o;
}
export function rings(members, role) { // joins the ways of a multipolygon
  const s = members.filter(m => (m.role || 'outer') === role && m.geometry).map(m => m.geometry.filter(Boolean).map(project)).filter(l => l.length > 1), out = [];
  while (s.length) { let c = s.shift(); while (!near(c[0], c.at(-1))) { const i = s.findIndex(l => near(l[0], c.at(-1)) || near(l.at(-1), c.at(-1))); if (i < 0) break; let l = s.splice(i, 1)[0]; if (!near(l[0], c.at(-1))) l = l.reverse(); c = c.concat(l.slice(1)); } if (near(c[0], c.at(-1)) && c.length > 3) out.push(open(c)); }
  return out;
}
