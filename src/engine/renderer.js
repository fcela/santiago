// Renderer, light, sky and the image pipeline.
import * as THREE from 'three/webgpu';
import { pass, mrt, output, normalView, velocity, vec2, vec3, vec4, float, mix, clamp, dot, smoothstep, length, screenUV, uniform, packNormalToRGB, unpackRGBToNormal, sample, positionWorld, cameraPosition, exp, normalize, max, pow, hash, renderOutput, fog, metalness, roughness, viewportSafeUV } from 'three/tsl';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { traa } from './steady.js';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { sharpen } from 'three/addons/tsl/display/SharpenNode.js';
import { CSMShadowNode } from 'three/addons/csm/CSMShadowNode.js';
import { wet, lamps, cloud, bounce, sunward } from '../world/materials.js';
import { loadSky } from './assets.js';
import { FRAME_STEPS, FrameBudget } from './frame-budget.js';
import { adaptExposure } from './exposure.js';
export const LEVELS = { high: { name: 'High', ratio: 1.25, shadow: 2048, far: 240, ao: true, tex: 1024 }, medium: { name: 'Medium', ratio: 1, shadow: 1536, far: 150, ao: true, tex: 768 }, low: { name: 'Low', ratio: .75, shadow: 1024, far: 90, ao: false, tex: 512 } };
// sky, sun height and compass direction in degrees, sun colour and strength, sky light, exposure, fog colour, fog density, lamps, rain,
// the colours of light bounced from sky and ground in a street canyon, and how much cloud shadow moves over it
export const MOODS = {
  morning: { name: 'Early morning', sky: 'morning', el: 17, az: 112, sun: '#ffd3a1', power: 6, env: .75, ex: .84, fog: '#c9c3b8', density: .0011, lamps: 0, wet: .12, back: .95, bounceSky: '#b9c9dc', bounceGround: '#9a7c58', cloud: .35, bounce: .16 },
  day: { name: 'Clear day', sky: 'cloudy', el: 46, az: 215, sun: '#fff0dc', power: 7, env: .8, ex: .78, fog: '#b9c8d8', density: .00045, lamps: 0, wet: 0, back: 1, bounceSky: '#c3d4e6', bounceGround: '#a58a66', cloud: .55, bounce: .2 },
  golden: { name: 'Golden evening', sky: 'golden', el: 13, az: 263, sun: '#ffae62', power: 4.6, env: .8, ex: .82, fog: '#d9b48e', density: .00045, lamps: .35, wet: 0, back: 1, bounceSky: '#c9b49a', bounceGround: '#8a6844', cloud: .25, bounce: .26 },
  rain: { name: 'Galician rain', sky: 'rain', el: 42, az: 205, sun: '#dfe7ee', power: .55, env: 1.15, ex: 1, fog: '#9aa4ab', density: .0026, lamps: .5, wet: 1, back: .9, bounceSky: '#aebbc2', bounceGround: '#6f6a5c', cloud: .8, bounce: .1 },
};
export class Stage {
  constructor() { this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, .2, 6500); this.skies = {}; this.skyLoads = new Map(); this.level = LEVELS.high; this.budget = new FrameBudget(); this.adaptive = FRAME_STEPS[0]; this.onDeviceLost = null; this.baseExposure = MOODS.morning.ex; this.exposure = this.baseExposure; }
  async init(holder, level = 'high') {
    this.level = LEVELS[level] || LEVELS.high; const r = this.renderer = new THREE.WebGPURenderer({ antialias: false, powerPreference: 'high-performance' }); await r.init(); r.backend?.device?.lost?.then(info => { if (info?.reason !== 'destroyed') this.onDeviceLost?.(info); }); r.shadowMap.enabled = true; r.toneMapping = THREE.AgXToneMapping; holder.append(r.domElement); this.resize();
    addEventListener('resize', () => this.resize());
    const s = this.sun = new THREE.DirectionalLight('#fff', 5); s.castShadow = true; s.shadow.mapSize.setScalar(this.level.shadow); Object.assign(s.shadow.camera, { near: 1, far: 900, left: -100, right: 100, top: 100, bottom: -100 }); s.shadow.camera.layers.set(1); s.shadow.bias = -.0004; s.shadow.normalBias = .05; this.scene.add(s, s.target); this.bounce = new THREE.HemisphereLight('#cfd8e2', '#a08a68', .5); this.scene.add(this.bounce); // light returned by paving and walls
    this.csm = new CSMShadowNode(s, { cascades: 3, maxFar: this.level.far, mode: 'custom', customSplitsCallback: (n, near, far, out) => out.push(14 / far, 62 / far, 1), lightMargin: 220 }); s.shadow.shadowNode = this.csm;
    this.density = uniform(.001); this.fogColor = uniform(new THREE.Color('#ccc')); this.sunColor = uniform(new THREE.Color('#fff')); this.grade = { warm: uniform(1), sat: uniform(1.12), vignette: uniform(.32), flash: uniform(0) };
    // Haze thickens with distance and in low places, and glows towards the sun.
    const v = positionWorld.sub(cameraPosition), d = length(v), low = exp(max(positionWorld.y.sub(252), 0).mul(-.012)), amount = float(1).sub(exp(d.mul(this.density).mul(mix(float(.55), float(1.3), low)).negate())), glow = pow(max(dot(normalize(v), sunward), 0), 6);
    this.scene.fogNode = fog(mix(this.fogColor, this.sunColor, glow.mul(.3)), clamp(amount, 0, .94)); this.pipeline();
  }
  pipeline() {
    const p = this.post = new THREE.RenderPipeline(this.renderer), scene = this.pass = pass(this.scene, this.camera, { samples: 0 }); scene.setMRT(mrt({ output, normal: packNormalToRGB(normalView), velocity }));
    scene.getTexture('normal').type = THREE.UnsignedByteType; const color = scene.getTextureNode('output'), depth = scene.getTextureNode('depth'), normal = sample(u => unpackRGBToNormal(scene.getTextureNode('normal').sample(u))); let c = color;
    if (this.level.ao) { this.ao = ao(depth, normal, this.camera); this.ao.resolutionScale = .5 * this.adaptive.ao; this.ao.radius.value = .9; this.ao.thickness.value = 1.4; this.ao.samples.value = 12; this.ao.scale.value = 1.15; const a = this.ao.getTextureNode().sample(screenUV).r, lum = dot(color.rgb, vec3(.3, .6, .1)); c = vec4(color.rgb.mul(mix(a, float(1), clamp(lum.mul(.32), 0, .62))), 1); }
    const steady = traa(c, depth, scene.getTextureNode('velocity'), this.camera), glow = bloom(steady, .2, .75, 1.35), G = this.grade; let o = steady.rgb.add(glow.rgb);
    const q = screenUV.sub(.5), l = dot(o, vec3(.2126, .7152, .0722)); o = mix(vec3(l), o, G.sat); o = o.mul(mix(vec3(1), vec3(1.035, 1, .955), G.warm)); o = o.mul(float(1).sub(dot(q, q).mul(G.vignette).mul(1.5))); o = mix(o, vec3(1, .97, .9).mul(3), G.flash);
    p.outputColorTransform = false; p.outputNode = sharpen(renderOutput(vec4(max(o, vec3(0)), 1)), .8, true);
  }
  // The level the player chose is a ceiling. Sustained slow frames step
  // pixel ratio and ambient occlusion down; fast frames step them back up.
  setLevel(k) { this.quality = k; this.level = LEVELS[k] || LEVELS.high; this.adaptive = this.budget.reset(); const s = this.sun.shadow; this.csm.maxFar = this.level.far; if (this.csm.camera) this.csm.updateFrustums(); s.needsUpdate = true; this.post.dispose?.(); this.pipeline(); this.resize(); }
  observeFrame(ms) { const step = this.budget.observe(ms); if (!step) return; this.adaptive = step; if (this.ao) this.ao.resolutionScale = .5 * step.ao; this.resize(); }
  resize() { const r = this.renderer; r.setPixelRatio(Math.min(devicePixelRatio, this.level.ratio) * this.adaptive.scale); r.setSize(innerWidth, innerHeight); this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); if (this.csm?.camera) this.csm.updateFrustums(); }
  applySky(m, sky) {
    this.scene.background = sky.map; this.scene.environment = sky.map;
    this.scene.environmentIntensity = m.env; this.scene.backgroundIntensity = m.back;
    const turn = sky.azimuth - m.az * Math.PI / 180;
    this.scene.backgroundRotation.y = this.scene.environmentRotation.y = turn;
  }
  // Only the starting sky is downloaded before the walk begins. The others
  // arrive when their mood is first chosen; until then the previous sky
  // stays up, so changing the light never blanks the scene.
  ensureSky(name) {
    if (this.skies[name]) return Promise.resolve(this.skies[name]);
    if (!this.skyLoads.has(name)) {
      const load = loadSky(name).then(map => {
        this.addSky(name, map);
        if (MOODS[this.moodId]?.sky === name) this.applySky(MOODS[this.moodId], this.skies[name]);
        return this.skies[name];
      }).catch(error => { this.skyLoads.delete(name); throw error; });
      this.skyLoads.set(name, load);
    }
    return this.skyLoads.get(name);
  }
  mood(id) {
    const m = MOODS[id] || MOODS.morning; id = MOODS[id] ? id : 'morning'; this.moodId = id;
    const e = m.el * Math.PI / 180, a = m.az * Math.PI / 180;
    const d = this.dir = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
    sunward.value.copy(d); this.sun.color.set(m.sun); this.sun.intensity = m.power;
    this.bounce.color.set(m.bounceSky); this.bounce.groundColor.set(m.bounceGround);
    this.bounce.intensity = .22 * m.power * Math.sin(e) + .16;
    if (this.skies[m.sky]) this.applySky(m, this.skies[m.sky]);
    else {
      if (!this.scene.background) this.scene.background = new THREE.Color(m.fog);
      this.ensureSky(m.sky).catch(error => console.warn('sky did not load', m.sky, error));
    }
    this.density.value = m.density; this.fogColor.value.set(m.fog); this.sunColor.value.set(m.sun);
    lamps.value = m.lamps; wet.value = m.wet; cloud.value = m.cloud; bounce.value = m.bounce;
    this.baseExposure = m.ex; this.exposure = m.ex; this.renderer.toneMappingExposure = m.ex; this.grade.warm.value = id === 'rain' ? -.4 : 1;
    return m.name;
  }
  // Remembers where the sun is in a sky picture, as a compass angle.
  addSky(name, map) { const { data, width: w, height: h } = map.image; let best = -1, at = 0; for (let y = 0; y < h / 2; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, v = THREE.DataUtils.fromHalfFloat(data[i]) + THREE.DataUtils.fromHalfFloat(data[i + 1]); if (v > best) { best = v; at = x; } } const phi = (at + .5) / w * Math.PI * 2 - Math.PI, dir = [Math.cos(phi), Math.sin(phi)]; this.skies[name] = { map, azimuth: Math.atan2(dir[0], -dir[1]) }; }
  // Compile the materials of the starting view while the loading screen
  // is still up, so the first streets do not hitch as shaders appear.
  // A slow device is not kept waiting: after the budget the walk starts
  // anyway and compilation finishes behind it.
  async warmup(onProgress, budgetMs = 6000) {
    if (!this.renderer.compileAsync) return false;
    let timer;
    const timeout = new Promise(resolve => { timer = setTimeout(() => resolve(false), budgetMs); });
    const compile = this.renderer.compileAsync(this.scene, this.camera, null, onProgress)
      .then(() => true).catch(error => { console.warn('shader warm-up did not finish', error); return false; });
    const done = await Promise.race([compile, timeout]);
    clearTimeout(timer);
    return done;
  }
  // Eye adaptation from baked sky visibility at the camera.
  adapt(open, dt) {
    this.exposure = adaptExposure(this.exposure, this.baseExposure, open, dt);
    this.renderer.toneMappingExposure = this.exposure;
  }
  // Shadow maps farther away are redrawn every second and every fourth frame.
  render() { const s = this.sun, c = this.camera.position; s.target.position.copy(c); s.position.copy(c).addScaledVector(this.dir, 300); s.target.updateMatrixWorld(); const n = this.frame = (this.frame || 0) + 1; this.csm.lights.forEach((l, i) => { l.shadow.autoUpdate = false; if (i === 0 || n < 9 || (i === 1 ? n % 2 : n % 4 === 2)) l.shadow.needsUpdate = true; }); this.post.render(); }
}
