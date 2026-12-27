// Bakes public/skyvis.bin: for every 2 m of ground, how much of the sky is visible between the buildings (byte 1)
// and the mean height of what hides it, in quarter metres (byte 2). The materials use it to darken narrow streets.
import fs from 'node:fs';
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import os from 'node:os';
import { inside, box } from './geo.mjs';
const PUB = f => new URL('../public/' + f, import.meta.url), CELL = 2, DIRS = 16, REACH = 70;
if (isMainThread) {
  const w = JSON.parse(fs.readFileSync(PUB('world.json'))), B = w.bounds, T = w.terrain, h = new Int16Array(fs.readFileSync(PUB('terrain.bin')).buffer.slice(0));
  const nx = Math.round((B.x1 - B.x0) / CELL), nz = Math.round((B.z1 - B.z0) / CELL), ground = new Float32Array(new SharedArrayBuffer(nx * nz * 4)), top = new Float32Array(new SharedArrayBuffer(nx * nz * 4)), out = new Uint8Array(new SharedArrayBuffer(nx * nz * 2)), near = new Uint8Array(new SharedArrayBuffer(nx * nz));
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const u = Math.min(T.nx - 1.001, (i + .5) * CELL / T.step), v = Math.min(T.nz - 1.001, (j + .5) * CELL / T.step), a = u | 0, b = v | 0, f = u - a, g = v - b, k = b * T.nx + a; ground[j * nx + i] = top[j * nx + i] = ((h[k] * (1 - f) + h[k + 1] * f) * (1 - g) + (h[k + T.nx] * (1 - f) + h[k + T.nx + 1] * f) * g) / 100 + T.zero; }
  const fill = (flat, y) => { const r = []; for (let i = 0; i < flat.length; i += 2) r.push([flat[i], flat[i + 1]]); const [a, b, c, d] = box(r); for (let z = Math.floor((b - B.z0) / CELL); z <= (d - B.z0) / CELL; z++) for (let x = Math.floor((a - B.x0) / CELL); x <= (c - B.x0) / CELL; x++) if (x >= 0 && z >= 0 && x < nx && z < nz && inside(B.x0 + (x + .5) * CELL, B.z0 + (z + .5) * CELL, r)) top[z * nx + x] = Math.max(top[z * nx + x], y); };
  for (const b of w.buildings) fill(b.r[0], b.y + b.h + (b.roof ? 1.5 : 0)); for (const c of w.cathedral) if (!c.m) fill(c.r, 252 + c.h);
  for (const [x, z] of w.route) for (let j = Math.floor((z - 320 - B.z0) / CELL); j < (z + 320 - B.z0) / CELL; j++) for (let i = Math.floor((x - 320 - B.x0) / CELL); i < (x + 320 - B.x0) / CELL; i++) if (i >= 0 && j >= 0 && i < nx && j < nz) near[j * nx + i] = 1;
  const n = Math.max(2, os.cpus().length - 2); let row = new Int32Array(new SharedArrayBuffer(4));
  await Promise.all(Array.from({ length: n }, () => new Promise((ok, no) => { const k = new Worker(new URL(import.meta.url), { workerData: { ground, top, out, near, nx, nz, row } }); k.on('exit', ok); k.on('error', no); })));
  fs.writeFileSync(PUB('skyvis.bin'), out); console.log('skyvis', nx, nz);
} else {
  const { ground, top, out, near, nx, nz, row } = workerData;
  for (let j; (j = Atomics.add(row, 0, 1)) < nz;) for (let i = 0; i < nx; i++) {
    const k = j * nx + i; if (!near[k]) { out[k * 2] = 235; out[k * 2 + 1] = 0; continue; }
    const y = ground[k] + 1; let open = 0, hide = 0, hidden = 0;
    for (let d = 0; d < DIRS; d++) { const a = (d + .37) / DIRS * Math.PI * 2, dx = Math.cos(a), dz = Math.sin(a); let best = 0, bh = 0; for (let s = 1.2, step = 1; s < REACH / CELL; s += step, step = s < 8 ? 1 : 2.2) { const x = Math.round(i + dx * s), z = Math.round(j + dz * s); if (x < 0 || z < 0 || x >= nx || z >= nz) break; const t = top[z * nx + x] - y; if (t > 0) { const e = t / (s * CELL); if (e > best) { best = e; bh = t; } } } open += 1 / (1 + best * best); if (bh > 2) { hide += bh; hidden++; } }
    out[k * 2] = Math.round(open / DIRS * 255); out[k * 2 + 1] = Math.min(255, hidden ? hide / hidden * 4 : 0);
  }
}
