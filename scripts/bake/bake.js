// Runs in a browser, driven by bake.mjs: converts Rocketbox models and clips, and ez-tree trees, to files for the game.
import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { TGALoader } from 'three/addons/loaders/TGALoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import * as EZ from '@dgreenheck/ez-tree';
const b64 = b => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
const fbx = async u => new FBXLoader().parse(await (await fetch(u)).arrayBuffer(), '');
async function image(url, size, alpha, f) { const t = await new TGALoader().loadAsync(url), i = t.image, a = document.createElement('canvas'); a.width = i.width; a.height = i.height; const x = a.getContext('2d'), d = x.createImageData(i.width, i.height); d.data.set(i.data); if (!alpha) for (let k = 3; k < d.data.length; k += 4) d.data[k] = 255; x.putImageData(d, 0, 0); const c = document.createElement('canvas'); c.width = c.height = size; const y = c.getContext('2d'); if (t.flipY === false) { y.translate(0, size); y.scale(1, -1); } y.imageSmoothingQuality = 'high'; y.drawImage(a, 0, 0, size, size); if (f) { const e = y.getImageData(0, 0, size, size); f(e.data); y.putImageData(e, 0, 0); } const o = new THREE.CanvasTexture(c); o.userData.mimeType = 'image/webp'; return o; }
const glb = o => new Promise((ok, no) => new GLTFExporter().parse(o, ok, no, { binary: true }));
function indexed(m) { const g = m.geometry; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'skinIndex', 'skinWeight'].includes(k)) g.deleteAttribute(k); const groups = g.groups; const n = mergeVertices(g, 1e-4); n.clearGroups(); for (const q of groups) n.addGroup(q.start, q.count, q.materialIndex); m.geometry = n; }
window.bakeModel = async (file, maps) => { // maps: material name part -> { c, n, alpha, size }
  const o = await fbx('/rbx/' + file); o.animations = []; const made = {}; let mesh; o.traverse(x => { if (x.isSkinnedMesh) mesh = x; }); indexed(mesh); const mats = [].concat(mesh.material);
  mesh.material = await Promise.all(mats.map(async m => { const k = Object.keys(maps).find(k => new RegExp(k).test(m.name)) || Object.keys(maps)[0], s = maps[k]; return made[k] ||= new THREE.MeshStandardMaterial({ name: k.replace(/\W/g, ''), roughness: .8, map: await image('/rbx/' + s.c, s.size || 1024, s.alpha), ...(s.n && { normalMap: await image('/rbx/' + s.n, 512) }), ...(s.alpha && { alphaTest: .4, side: THREE.DoubleSide }) }); }));
  const g = new THREE.Group(); g.add(...o.children.slice()); g.scale.copy(o.scale); g.rotation.copy(o.rotation); g.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(g); return { glb: b64(await glb(g)), v: mesh.geometry.attributes.position.count, t: mesh.geometry.index.count / 3, box: [box.min.toArray(), box.max.toArray()], rot: g.rotation.toArray() };
};
// Clips are sampled as world rotations and rewritten for the hierarchy of the avatars, 20 times a second.
window.bakeClips = async (model, clips) => {
  const A = await fbx('/rbx/' + model), bones = []; A.traverse(b => { if (b.isBone && !/Finger(0|1|2|3|4)\d|Nub|Toe/.test(b.name)) bones.push([b.name, b.parent.isBone ? b.parent.name : '']); }); const out = { fps: 20, bones: bones.map(b => b[0]), clips: {} };
  for (const [name, file] of clips) {
    const o = await fbx('/rbx/' + file), a = o.animations[0], mix = new THREE.AnimationMixer(o), act = mix.clipAction(a); act.play(); const n = Math.max(2, Math.round(a.duration * out.fps)), q = [], p = [], w = new THREE.Quaternion(), pw = new THREE.Quaternion(), v = new THREE.Vector3(); let first, last;
    for (let i = 0; i < n; i++) { mix.setTime(a.duration * i / n); o.updateMatrixWorld(true); for (const [b, parent] of bones) { const x = o.getObjectByName(b); if (!x) throw new Error(name + ' lacks ' + b); x.getWorldQuaternion(w); if (parent) { o.getObjectByName(parent).getWorldQuaternion(pw); w.premultiply(pw.invert()); } q.push(...w.toArray().map(k => Math.round(k * 32767))); } o.getObjectByName('Bip01').getWorldPosition(v); if (!i) first = v.clone(); last = v.clone(); p.push(...v.toArray().map(k => +k.toFixed(2))); }
    out.clips[name] = { n, dur: +a.duration.toFixed(3), q: b64(new Int16Array(q).buffer), p, move: +(first.distanceTo(last) / (a.duration * (n - 1) / n) / 100).toFixed(3) };
  } return out;
};
window.bakeTree = async (preset, seed, height, leaves, size, tint) => {
  const make = async (cut, count, scale) => { const t = new EZ.Tree(); t.loadPreset(preset); const o = t.options; o.seed = seed; for (const k in o.branch.sections) o.branch.sections[k] = Math.max(2, Math.round(o.branch.sections[k] * (cut ? .35 : .6))); for (const k in o.branch.segments) o.branch.segments[k] = cut ? [5, 3, 3, 3][k] : [9, 6, 4, 3][k]; o.leaves.count = count; o.leaves.size *= scale; o.leaves.billboard = 'double'; t.generate(); await new Promise(r => setTimeout(r, 400)); return t; };
  const out = {}; let k = 0, img = null; const g = new THREE.Group();
  for (const [name, cut, n, s] of [['near', 0, leaves, size], ['mid', 1, Math.max(3, Math.round(leaves * .35)), size * 1.75]]) {
    const t = await make(cut, n, s), T = t.branchesMesh, L = t.leavesMesh, box = new THREE.Box3().setFromObject(t); k ||= height / box.max.y; const c = new THREE.Vector3(); L.geometry.computeBoundingBox(); L.geometry.boundingBox.getCenter(c); img ||= L.material.map;
    for (const [part, m] of [['wood', T], ['leaf', L]]) { const e = m.geometry.clone(); for (const a of Object.keys(e.attributes)) if (!['position', 'normal', 'uv'].includes(a)) e.deleteAttribute(a); if (part === 'leaf') { const P = e.attributes.position, N = e.attributes.normal; for (let i = 0; i < P.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(P, i).sub(c); v.y = v.y * .8 + c.y * .35; v.normalize(); N.setXYZ(i, v.x, v.y, v.z); } } e.scale(k, k, k); const x = new THREE.Mesh(e, new THREE.MeshBasicMaterial({ name: part })); x.name = name + '_' + part; g.add(x); out[x.name] = e.index.count / 3; }
  }
  const c = document.createElement('canvas'); c.width = c.height = 512; c.getContext('2d').drawImage(img.image, 0, 0, 512, 512); return { glb: b64(await glb(g)), leaf: c.toDataURL('image/webp', .9), out, size: new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()).toArray().map(v => +v.toFixed(1)) };
};
window.presets = Object.keys(EZ.TreePreset || {}); document.body.dataset.ready = '1';
