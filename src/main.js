import { garden } from './world/fonseca.js';
import { forecourts } from './world/chapels.js';
import * as THREE from 'three/webgpu';
import { Stage, LEVELS, MOODS } from './engine/renderer.js';
import { loadSurfaces, loadSky, noiseTexture, SKIES } from './engine/assets.js';
import { World } from './world/world.js';
import { clock, makeMaterials } from './world/materials.js';
import { Ground } from './world/ground.js';
import { StreetLight } from './world/streetlight.js';
import { openArcades } from './world/houses.js';
import { City } from './world/city.js';
import { Plants } from './world/plants.js';
import { Dressing } from './world/dressing.js';
import { palaces } from './world/palaces.js';
import { landmarks, plan } from './world/landmarks.js';
import { level, sides, squares } from './world/quintana.js';
import { pave, valino } from './world/valino.js';
import { Draft, checked } from './world/draft.js';
import { cathedral } from './world/cathedral.js';
import { loadPeople } from './actors/people.js';
import { loadHorse } from './actors/horse.js';
import { Game, save, UI } from './game/game.js';
const Q = new URLSearchParams(location.search), pause = () => new Promise(r => setTimeout(r));
(async () => {
  let game; const ui = new UI({ preview: (c, k) => { if (k === 'mood') mood(c.mood); else { game.show(c); settle(game.t.x, game.t.z); } }, blocks: () => game.blocks(!draft.on), help: () => game.act('help'), report: () => game.act('report'), photo: () => game.act('photo'), start: c => { mood(c.mood); game.begin(c); settle(game.t.x, game.t.z); } }), q = Q.get('q') || save.get('q') || 'high';
  const lost = () => { const d = document.createElement('div'); d.id = 'lost'; d.style.cssText = 'position:fixed;inset:0;z-index:99;display:grid;place-content:center;justify-items:center;gap:16px;background:#14181c;color:#f3ead6;font:18px system-ui;text-align:center;padding:24px'; d.innerHTML = '<div>The graphics card stopped answering, so the picture is gone.</div><button style="font:inherit;padding:10px 22px">Load the game again</button>'; d.querySelector('button').onclick = () => location.reload(); document.body.append(d); };
  if (!navigator.gpu) console.warn('WebGPU is not available; using WebGL 2'); const stage = new Stage(), t0 = performance.now(), noise = noiseTexture(); await stage.init(document.getElementById('view'), LEVELS[q] ? q : 'high', noise); { const r = stage.renderer, told = r.onDeviceLost.bind(r); r.onDeviceLost = i => { told(i); if (i.reason !== 'destroyed') lost(); }; } stage.quality = LEVELS[q] ? q : 'high'; ui.progress(.1);
  // Only the sky of the first light is needed to start; the other three are fetched once the game runs
  const first = MOODS[Q.get('mood')] ? Q.get('mood') : 'morning', coming = {}, fetchSky = n => coming[n] ||= loadSky(n).then(t => stage.addSky(n, t), e => { delete coming[n]; throw e; }); let wanted = first;
  const [W, T, lib, horse] = await Promise.all([World.load(), loadSurfaces(), loadPeople(), loadHorse(), fetchSky(MOODS[first].sky)]); ui.progress(.45); await pause();
  level(W); pave(W); garden(W); forecourts(W); const street = new StreetLight(W, stage), M = makeMaterials(T, noise, W, street); stage.mood(first); const church = cathedral(stage.scene, W, M); ui.progress(.55); await pause();
  const ground = new Ground(stage.scene, W, M, noise), special = (plan(W), squares(W), palaces(stage.scene, W, M)), marks = landmarks(stage.scene, W, M), flanks = sides(stage.scene, W, M, church.y0), modern = valino(stage.scene, W, M), city = (openArcades(W), new City(stage.scene, W, M, special, b => !checked(b))), known = new City(stage.scene, W, M, special, checked), draft = new Draft(stage.scene, W, city, special, church); let i = 0; for (const set of [city, known]) for (const _ of set.far()) if (++i % 40 === 0) { ui.progress(.55 + .2 * i / city.chunks.size); await pause(); }
  city.join(); known.join(); street.begin(); const dressing = new Dressing(stage.scene, W, M), green = (x, z) => ground.green(x, z); street.lamps(dressing.lights); ui.progress(.82); await pause(); const plants = await Plants.load(stage.scene, W, M), cam = stage.camera, mood = async m => { wanted = m; try { await fetchSky(MOODS[m].sky); } catch (e) { return console.warn('sky not loaded: ' + e.message); } if (wanted === m) { stage.mood(m); dressing.update(); } }; // the light changes together with its sky
  // Copy of the present view, at most 1920 pixels wide; the canvas can be read only right after drawing
  const still = () => { stage.render(); const v = stage.renderer.domElement, k = Math.min(1, 1920 / v.width), c = document.createElement('canvas'); c.width = Math.round(v.width * k); c.height = Math.round(v.height * k); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); return c; };
  let beat = 0; const gaze = new THREE.Vector3(), follow = (x, z, all) => { if (all || !(++beat % 20)) dressing.near(x, z); street.update(x, z, all); church.update(x, z); marks.update(x, z); flanks.update(x, z); modern.update(x, z); ground.update(x, z, all); cam.getWorldDirection(gaze); plants.update(x, z, green, all, gaze.x, gaze.z); const ms = game?.turbo ? 7 : 3; for (const set of draft.on ? [known] : [known, city]) if (all) while (set.update(x, z, 1e9)); else if (set.update(x, z, ms)) break; }, settle = (x = cam.position.x, z = cam.position.z) => follow(x, z, true);
  game = new Game(stage, W, lib, horse, ui, { draft, settle, still, taps: dressing.taps, green, mood, quality: k => stage.setLevel(k) }); let free = false; const view = (x, y, z, tx, ty, tz) => { free = true; cam.fov = 58; cam.updateProjectionMatrix(); cam.position.set(x, W.height(x, z) + y, z); cam.lookAt(tx, W.height(tx, tz) + ty, tz); }; settle(game.t.x, game.t.z); ui.progress(.95); await pause();
  let last = performance.now(), ms = 16; const tick = dt => { clock.value += dt; if (!free) game.update(dt); follow(cam.position.x, cam.position.z); stage.adapt(W.openness(cam.position.x, cam.position.z), dt); };
  tick(.016); stage.render(); stage.renderer.setAnimationLoop(now => { const d = now - last; last = now; ms += (d - ms) * .05; if (!window.game.hold) tick(Math.min(.05, d / 1000)); stage.render(); });
  W.both = false; window.game = { street, game, tick, dressing, plants, church, stage, W, M, ground, city, known, view, settle, THREE, mood, ui, set free(v) { free = v; }, get ms() { return ms; }, get info() { return stage.renderer.info; } }; ui.progress(1); game.blocks(Q.has('blocks')); // ?at=x,z,lx,lz starts at a place, looking at another: the link in reports of mistakes
  const at = (Q.get('at') || '').split(',').map(Number); if (at.length === 4 && at.every(Number.isFinite)) { game.begin({ ...ui.choice, mood: first }); game.go({ x: at[0], z: at[1], look: [at[2], at[3]] }); } else if (!Q.has('mood')) ui.title(true); console.log('ready', Math.round(performance.now() - t0)); document.body.dataset.ready = '1'; for (const n of SKIES) await fetchSky(n).catch(() => {}); document.body.dataset.skies = '1';
})().catch(e => { console.error(e); document.body.dataset.error = e.message; const l = document.querySelector('#load h1'); if (l) l.textContent = 'The game could not start: ' + e.message; });
