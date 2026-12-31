import * as THREE from 'three/webgpu';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
export const SURFACES = ['granite', 'grain', 'rubble', 'plaster', 'roof', 'slate', 'cobble', 'asphalt', 'gravel', 'path', 'grass', 'leaves', 'bark', 'moss', 'wood'];
export const SKIES = ['morning', 'cloudy', 'rain', 'golden'];
// All surfaces share two texture arrays (colours, normals with roughness): shaders may only use 16 textures.
export async function loadSurfaces(size = 1024) {
  const array = async (kind, srgb) => {
    const data = new Uint8Array(size * size * 4 * SURFACES.length);
    await Promise.all(SURFACES.map(async (n, i) => { const r = await fetch(`./tex/${n}_${kind}.webp`); if (!r.ok) throw new Error('missing surface ' + n); const b = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), c = new OffscreenCanvas(size, size).getContext('2d', { willReadFrequently: true }); c.drawImage(b, 0, 0, size, size); data.set(c.getImageData(0, 0, size, size).data, i * size * size * 4); }));
    const t = new THREE.DataArrayTexture(data, size, size, SURFACES.length); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 16; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
  };
  const [c, n] = await Promise.all([array('c', true), array('n')]); return Object.fromEntries(SURFACES.map((k, i) => [k, { c: { map: c, layer: i }, n: { map: n, layer: i } }]));
}
export const loadSky = n => new Promise((ok, no) => new HDRLoader().load(`./tex/sky_${n}.hdr`, t => { t.mapping = THREE.EquirectangularReflectionMapping; ok(t); }, undefined, no));
// Tiling noise: four independent fields, each three octaves.
export function noiseTexture(size = 256) {
  const d = new Uint8Array(size * size * 4); let seed = 11; const rnd = () => ((seed = seed * 16807 % 2147483647) / 2147483647), s = t => t * t * (3 - 2 * t);
  for (let ch = 0; ch < 4; ch++) { const f = new Float32Array(size * size); let amp = 1; for (const n of [8, 16, 32, 64]) { const g = Float32Array.from({ length: n * n }, rnd); for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const u = x / size * n, v = y / size * n, i = u | 0, j = v | 0, a = s(u - i), b = s(v - j), q = (p, r) => g[(r % n) * n + p % n]; f[y * size + x] += amp * ((q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b); } amp *= .5; }
    let lo = 1e9, hi = -1e9; for (const v of f) { lo = Math.min(lo, v); hi = Math.max(hi, v); } for (let i = 0; i < f.length; i++) d[i * 4 + ch] = (f[i] - lo) / (hi - lo) * 255; }
  const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
