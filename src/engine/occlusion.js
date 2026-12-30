// Conservative occlusion for distant city chunks.
//
// A chunk is hidden only when every sample point on it is behind
// buildings taller than the sight line, by a margin, and it is far
// enough away that its detailed model is not in use. Anything doubtful
// stays visible: a chunk wrongly hidden is a hole in the city, a chunk
// wrongly shown is only a few triangles.
//
// The occluder grid holds the tallest building top in each 8 m cell,
// from the same footprints and heights the city is built from.

export const OCCLUSION_CELL = 8;
export const OCCLUSION_MIN_DISTANCE = 260;

function insideRing(x, z, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const xi = ring[i], zi = ring[i + 1], xj = ring[j], zj = ring[j + 1];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

export function buildOccluderGrid(W, cell = OCCLUSION_CELL) {
  const nx = Math.max(1, Math.ceil(W.width / cell));
  const nz = Math.max(1, Math.ceil(W.depth / cell));
  const top = new Float32Array(nx * nz).fill(-1e9);
  for (const building of W.buildings || []) {
    const ring = building.r?.[0];
    if (!ring || ring.length < 6) continue;
    const height = (building.y || 0) + Math.max(2, building.h || 6);
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (let k = 0; k < ring.length; k += 2) {
      x0 = Math.min(x0, ring[k]); x1 = Math.max(x1, ring[k]);
      z0 = Math.min(z0, ring[k + 1]); z1 = Math.max(z1, ring[k + 1]);
    }
    const i0 = Math.max(0, Math.floor((x0 - W.bounds.x0) / cell));
    const i1 = Math.min(nx - 1, Math.floor((x1 - W.bounds.x0) / cell));
    const j0 = Math.max(0, Math.floor((z0 - W.bounds.z0) / cell));
    const j1 = Math.min(nz - 1, Math.floor((z1 - W.bounds.z0) / cell));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = W.bounds.x0 + (i + .5) * cell;
      const z = W.bounds.z0 + (j + .5) * cell;
      if (insideRing(x, z, ring)) {
        const index = j * nx + i;
        if (height > top[index]) top[index] = height;
      }
    }
  }
  return { top, nx, nz, cell, bounds: W.bounds };
}

export function rayBlocked(grid, from, to, margin = 1.5) {
  const dx = to.x - from.x, dz = to.z - from.z;
  const distance = Math.hypot(dx, dz);
  if (distance < 1) return false;
  const step = grid.cell / 2;
  // Ignore occluders near the camera (the building the player stands
  // beside) and near the target (the chunk's own buildings).
  for (let travelled = 36; travelled < distance - 72; travelled += step) {
    const t = travelled / distance;
    const x = from.x + dx * t;
    const z = from.z + dz * t;
    const i = Math.floor((x - grid.bounds.x0) / grid.cell);
    const j = Math.floor((z - grid.bounds.z0) / grid.cell);
    if (i < 0 || j < 0 || i >= grid.nx || j >= grid.nz) continue;
    const sightHeight = from.y + (to.y - from.y) * t;
    if (grid.top[j * grid.nx + i] > sightHeight + margin) return true;
  }
  return false;
}

// chunks: [{ key, x, z, y, radius }]. Returns the keys to hide.
export function occludedChunks(grid, chunks, camera) {
  const hidden = [];
  for (const chunk of chunks) {
    const distance = Math.hypot(chunk.x - camera.x, chunk.z - camera.z);
    if (distance < OCCLUSION_MIN_DISTANCE + chunk.radius) continue;
    const samples = [
      [0, 0], [-chunk.radius, 0], [chunk.radius, 0],
      [0, -chunk.radius], [0, chunk.radius],
    ];
    const allBlocked = samples.every(([ox, oz]) =>
      rayBlocked(grid, camera, { x: chunk.x + ox, y: chunk.y + 9, z: chunk.z + oz }));
    if (allBlocked) hidden.push(chunk.key);
  }
  return hidden;
}
