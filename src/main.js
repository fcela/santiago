import * as THREE from 'three/webgpu';
import { Stage, LEVELS } from './engine/renderer.js';
import { loadSurfaces, loadSky, noiseTexture, SKIES } from './engine/assets.js';
import { World } from './world/world.js';
import { clock, makeMaterials } from './world/materials.js';
import { Ground } from './world/ground.js';
import { City } from './world/city.js';
import { Plants } from './world/plants.js';
import { Dressing } from './world/dressing.js';
import { palaces } from './world/palaces.js';
import { Draft } from './world/draft.js';
import { cathedral } from './world/cathedral.js';
import { loadPeople } from './actors/people.js';
import { loadHorse } from './actors/horse.js';
import { Game, save, UI } from './game/game.js';
const Q = new URLSearchParams(location.search), pause = () => new Promise(r => setTimeout(r));
(async () => {
  let game; const ui = new UI({ preview: (c, k) => { if (k === 'mood') mood(c.mood); else { game.show(c); settle(game.t.x, game.t.z); } }, start: c => { mood(c.mood); game.begin(c); settle(game.t.x, game.t.z); } }), q = Q.get('q') || save.get('q') || 'high';
  if (!navigator.gpu) console.warn('WebGPU is not available; using WebGL 2'); const stage = new Stage(), t0 = performance.now(); await stage.init(document.getElementById('view'), LEVELS[q] ? q : 'high'); stage.quality = LEVELS[q] ? q : 'high'; ui.progress(.1);
  const [W, T, lib, horse] = await Promise.all([World.load(), loadSurfaces(), loadPeople(), loadHorse(), ...SKIES.map(async n => stage.addSky(n, await loadSky(n)))]); ui.progress(.45); await pause();
  const noise = noiseTexture(), M = makeMaterials(T, noise, W); stage.mood(Q.get('mood') || 'morning'); const church = cathedral(stage.scene, W, M); ui.progress(.55); await pause();
  const ground = new Ground(stage.scene, W, M, noise), special = palaces(stage.scene, W, M), city = new City(stage.scene, W, M, special), draft = new Draft(stage.scene, W, city, special, church); let i = 0; for (const _ of city.far()) if (++i % 40 === 0) { ui.progress(.55 + .2 * i / city.chunks.size); await pause(); }
  city.join(); const dressing = new Dressing(stage.scene, W, M), green = (x, z) => ground.green(x, z); ui.progress(.82); await pause(); const plants = await Plants.load(stage.scene, W, M), cam = stage.camera, mood = m => { stage.mood(m); dressing.update(); };
  let beat = 0; const follow = (x, z, all) => { if (all || !(++beat % 20)) dressing.near(x, z); church.update(x, z); ground.update(x, z, all); plants.update(x, z, green, all); if (all) while (city.update(x, z, 1e9)); else if (!draft.on) city.update(x, z, game?.turbo ? 7 : 3); }, settle = (x = cam.position.x, z = cam.position.z) => follow(x, z, true);
  game = new Game(stage, W, lib, horse, ui, { draft, settle, taps: dressing.taps, green, mood, quality: k => stage.setLevel(k) }); let free = false; const view = (x, y, z, tx, ty, tz) => { free = true; cam.fov = 58; cam.updateProjectionMatrix(); cam.position.set(x, W.height(x, z) + y, z); cam.lookAt(tx, W.height(tx, tz) + ty, tz); }; settle(game.t.x, game.t.z); ui.progress(.95); await pause();
  let last = performance.now(), ms = 16; const tick = dt => { clock.value += dt; if (!free) game.update(dt); follow(cam.position.x, cam.position.z); };
  tick(.016); stage.render(); stage.renderer.setAnimationLoop(now => { const d = now - last; last = now; ms += (d - ms) * .05; if (!window.game.hold) tick(Math.min(.05, d / 1000)); stage.render(); });
  window.game = { game, tick, dressing, plants, church, stage, W, M, ground, city, view, settle, THREE, mood, ui, set free(v) { free = v; }, get ms() { return ms; }, get info() { return stage.renderer.info; } }; ui.progress(1); if (Q.has('blocks')) game.blocks(true); if (!Q.has('mood')) ui.title(true); console.log('ready', Math.round(performance.now() - t0)); document.body.dataset.ready = '1';
})().catch(e => { console.error(e); document.body.dataset.error = e.message; const l = document.querySelector('#load h1'); if (l) l.textContent = 'The game could not start: ' + e.message; });
