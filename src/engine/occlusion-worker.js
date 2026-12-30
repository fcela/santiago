// Occlusion tests for distant city chunks, off the main thread.
// The city sends its chunk list and the occluder grid once, then the
// camera position a few times a second; the worker answers with the
// keys of chunks that are certainly behind other buildings.
import { occludedChunks } from './occlusion.js';

let grid = null;
let chunks = [];

self.onmessage = event => {
  const message = event.data;
  if (message.kind === 'init') {
    grid = {
      top: new Float32Array(message.top),
      nx: message.nx, nz: message.nz,
      cell: message.cell, bounds: message.bounds,
    };
    chunks = message.chunks;
    return;
  }
  if (message.kind === 'camera' && grid) {
    self.postMessage({ kind: 'hidden', keys: occludedChunks(grid, chunks, message.camera) });
  }
};
