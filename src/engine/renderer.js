// Renderer, light, sky and the image pipeline.
import * as THREE from 'three/webgpu';
import { pass, mrt, output, normalView, velocity, vec2, vec3, vec4, float, mix, clamp, dot, smoothstep, length, screenUV, uniform, packNormalToRGB, unpackRGBToNormal, sample, positionWorld, cameraPosition, exp, normalize, max, min, pow, hash, texture, renderOutput, fog, metalness, roughness, viewportSafeUV } from 'three/tsl';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { traa } from './steady.js';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { sharpen } from 'three/addons/tsl/display/SharpenNode.js';
import { CSMShadowNode } from 'three/addons/csm/CSMShadowNode.js';
import { wet, lamps, sunward, clock } from '../world/materials.js';
export const LEVELS = { high: { name: 'High', ratio: 1.25, shadow: 2048, far: 240, ao: true }, medium: { name: 'Medium', ratio: 1, shadow: 1536, far: 150, ao: true }, low: { name: 'Low', ratio: .75, shadow: 1024, far: 90, ao: false } };
// sky, sun height and compass direction in degrees, sun colour and strength, sky light, exposure, fog colour, fog density, lamps, rain, and how much of the sun passing clouds take
export const MOODS = {
  morning: { name: 'Early morning', sky: 'morning', el: 17, az: 112, sun: '#ffd3a1', power: 6, env: .75, ex: 1.12, fog: '#c9c3b8', density: .0011, lamps: 0, wet: .12, back: .95, cloud: 0.3 },
  day: { name: 'Clear day', sky: 'cloudy', el: 46, az: 215, sun: '#fff0dc', power: 7, env: .8, ex: 1.12, fog: '#b9c8d8', density: .00045, lamps: 0, wet: 0, back: 1, cloud: 0.6 },
  golden: { name: 'Golden evening', sky: 'golden', el: 13, az: 263, sun: '#ffae62', power: 4.6, env: .8, ex: 1.2, fog: '#d9b48e', density: .00045, lamps: .35, wet: 0, back: 1, cloud: 0.2 },
  rain: { name: 'Galician rain', sky: 'rain', el: 42, az: 205, sun: '#dfe7ee', power: .55, env: 1.15, ex: 1.3, fog: '#9aa4ab', density: .0017, lamps: .5, wet: 1, back: .9, cloud: 0 },
};
export class Stage {
  constructor() { this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, .2, 6500); this.skies = {}; this.level = LEVELS.high; }
  async init(holder, level = 'high', noise) {
    this.level = LEVELS[level] || LEVELS.high; const r = this.renderer = new THREE.WebGPURenderer({ antialias: false, powerPreference: 'high-performance' }); await r.init(); r.shadowMap.enabled = true; r.toneMapping = THREE.AgXToneMapping; holder.append(r.domElement); this.resize();
    addEventListener('resize', () => this.resize());
    const s = this.sun = new THREE.DirectionalLight('#fff', 5); s.castShadow = true; s.shadow.mapSize.setScalar(this.level.shadow); Object.assign(s.shadow.camera, { near: 1, far: 900, left: -100, right: 100, top: 100, bottom: -100 }); s.shadow.camera.layers.set(1); s.shadow.bias = -.0004; s.shadow.normalBias = .05; this.scene.add(s, s.target);
    // Clouds pass before the sun: a slow pattern, followed along the sun's direction, takes part of its light
    this.sunlight = uniform(new THREE.Color('#fff')); this.skylight = uniform(new THREE.Color(.5, .55, .6)); this.sunray = sunward; this.cloud = uniform(0); const over = positionWorld.xz.sub(sunward.xz.mul(positionWorld.y).div(max(sunward.y, .2))); s.colorNode = this.sunlight.mul(float(1).sub(smoothstep(.5, .66, texture(noise, over.mul(.0017).add(vec2(clock.mul(.0022), clock.mul(.0009)))).r).mul(this.cloud)));
     this.bounce = new THREE.HemisphereLight('#cfd8e2', '#a08a68', .5); this.scene.add(this.bounce); // light returned by paving and walls to people, animals and plants
    this.csm = new CSMShadowNode(s, { cascades: 3, maxFar: this.level.far, mode: 'custom', customSplitsCallback: (n, near, far, out) => out.push(14 / far, 62 / far, 1), lightMargin: 220 }); s.shadow.shadowNode = this.csm;
    this.density = uniform(.001); this.fogColor = uniform(new THREE.Color('#ccc')); this.sunColor = uniform(new THREE.Color('#fff')); this.grade = { warm: uniform(1), sat: uniform(1.12), contrast: uniform(.55), vignette: uniform(.32), flash: uniform(0) };
    // Haze thickens with distance and in low places, and glows towards the sun.
    const v = positionWorld.sub(cameraPosition), d = length(v), low = exp(max(positionWorld.y.sub(252), 0).mul(-.012)), amount = float(1).sub(exp(d.mul(this.density).mul(mix(float(.55), float(1.3), low)).negate())), glow = pow(max(dot(normalize(v), sunward), 0), 6);
    this.scene.fogNode = fog(mix(this.fogColor, this.sunColor, glow.mul(.3)), clamp(amount, 0, .94)); this.pipeline();
  }
  pipeline() {
    const p = this.post = new THREE.RenderPipeline(this.renderer), scene = this.pass = pass(this.scene, this.camera, { samples: 0 }); scene.setMRT(mrt({ output, normal: packNormalToRGB(normalView), velocity }));
    scene.getTexture('normal').type = THREE.UnsignedByteType; const color = scene.getTextureNode('output'), depth = scene.getTextureNode('depth'), normal = sample(u => unpackRGBToNormal(scene.getTextureNode('normal').sample(u))); let c = color;
    if (this.level.ao) { this.ao = ao(depth, normal, this.camera); this.ao.resolutionScale = .5; this.ao.radius.value = .9; this.ao.thickness.value = 1.4; this.ao.samples.value = 12; this.ao.scale.value = 1.15; const a = this.ao.getTextureNode().sample(screenUV).r, lum = dot(color.rgb, vec3(.3, .6, .1)); c = vec4(color.rgb.mul(mix(a, float(1), clamp(lum.mul(.32), 0, .62))), 1); }
    // The disc of the sun is thousands of times brighter than the stones; held down here, it stays white without veiling everything below it
    c = vec4(min(c.rgb, vec3(9)), 1);
    const steady = traa(c, depth, scene.getTextureNode('velocity'), this.camera), glow = bloom(steady, .2, .75, 1.35), G = this.grade; let o = steady.rgb.add(glow.rgb);
    const q = screenUV.sub(.5), l = dot(o, vec3(.2126, .7152, .0722)); o = mix(vec3(l), o, G.sat); o = o.mul(mix(vec3(1), vec3(1.01, 1, .99), G.warm)); o = o.mul(float(1).sub(dot(q, q).mul(G.vignette).mul(1.5))); o = mix(o, vec3(1, .97, .9).mul(3), G.flash);
    // AgX keeps bright colours from burning out but leaves the picture flat; a curve through the middle greys gives back the contrast of a photograph
    const shown = renderOutput(vec4(max(o, vec3(0)), 1)), s = shown.rgb, l0 = dot(s, vec3(.2126, .7152, .0722)), curve = x => mix(x, x.mul(x).mul(x.mul(-2).add(3)), G.contrast), curved = mix(curve(s), s.mul(curve(l0).div(max(l0, .001))), .6);
    p.outputColorTransform = false; p.outputNode = sharpen(vec4(clamp(curved, 0, 1), 1), .8, true);
  }
  setLevel(k) { this.quality = k; this.level = LEVELS[k]; const s = this.sun.shadow; this.csm.maxFar = this.level.far; if (this.csm.camera) this.csm.updateFrustums(); s.needsUpdate = true; this.post.dispose?.(); this.pipeline(); this.resize(); }
  resize() { const r = this.renderer; r.setPixelRatio(Math.min(devicePixelRatio, this.level.ratio)); r.setSize(innerWidth, innerHeight); this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); if (this.csm?.camera) this.csm.updateFrustums(); }
  mood(id) {
    const m = MOODS[id]; this.moodId = id; const e = m.el * Math.PI / 180, a = m.az * Math.PI / 180, d = this.dir = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); sunward.value.copy(d); this.sun.color.set(m.sun); this.sun.intensity = m.power; this.sunlight.value.set(m.sun).multiplyScalar(m.power); this.cloud.value = m.cloud;
    const s = this.skies[m.sky]; this.scene.background = s.map; this.scene.environment = s.map; this.scene.environmentIntensity = m.env; this.scene.backgroundIntensity = m.back; const turn = s.azimuth - a; this.scene.backgroundRotation.y = this.scene.environmentRotation.y = turn;
    this.density.value = m.density; this.fogColor.value.set(m.fog); this.sunColor.value.set(m.sun); this.skylight.value.copy(s.mean).multiplyScalar(m.env); lamps.value = m.lamps; wet.value = m.wet; this.exposure = m.ex; this.eye = null; this.grade.warm.value = id === 'rain' ? -.4 : 1; return m.name;
  }
  // The eye opens in narrow streets and closes in open squares, over about a second. `open` is the share of the sky in view, 0 to 1.
  adapt(open, dt) { const t = 1.14 - .46 * open; this.eye = this.eye === null ? t : this.eye + (t - this.eye) * (1 - Math.exp(-dt / 1.2)); this.renderer.toneMappingExposure = this.exposure * this.eye; }
  // Colour of the light that the streets nearby send back, for what is not a building
  returned([r, g, b]) { const k = Math.PI; this.bounce.intensity = 1; this.bounce.color.setRGB(r * k * .75, g * k * .75, b * k * .75); this.bounce.groundColor.setRGB(r * k * 1.35, g * k * 1.35, b * k * 1.35); }
  // Remembers where the sun is in a sky picture, as a compass angle, and the mean colour of its upper half without the sun.
  addSky(name, map) { const { data, width: w, height: h } = map.image; let best = -1, at = 0; for (let y = 0; y < h / 2; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, v = THREE.DataUtils.fromHalfFloat(data[i]) + THREE.DataUtils.fromHalfFloat(data[i + 1]); if (v > best) { best = v; at = x; } } const phi = (at + .5) / w * Math.PI * 2 - Math.PI, dir = [Math.cos(phi), Math.sin(phi)]; const mean = new THREE.Color(0, 0, 0); let sum = 0; for (let y = 0; y < h / 2; y += 4) { const k = Math.cos((y + .5) / h * Math.PI) * Math.sin((y + .5) / h * Math.PI); for (let x = 0; x < w; x += 4) { const i = (y * w + x) * 4, c = [0, 1, 2].map(j => Math.min(6, THREE.DataUtils.fromHalfFloat(data[i + j]))); mean.r += c[0] * k; mean.g += c[1] * k; mean.b += c[2] * k; sum += k; } } mean.multiplyScalar(1 / sum); this.skies[name] = { map, mean, azimuth: Math.atan2(dir[0], -dir[1]) }; }
  // Shadow maps farther away are redrawn every second and every fourth frame.
  render() { const s = this.sun, c = this.camera.position; s.target.position.copy(c); s.position.copy(c).addScaledVector(this.dir, 300); s.target.updateMatrixWorld(); const n = this.frame = (this.frame || 0) + 1; this.csm.lights.forEach((l, i) => { l.shadow.autoUpdate = false; if (i === 0 || n < 9 || (i === 1 ? n % 2 : n % 4 === 2)) l.shadow.needsUpdate = true; }); this.post.render(); }
}
