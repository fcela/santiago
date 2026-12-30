import { garden } from './world/fonseca.js';
import { forecourts } from './world/chapels.js';
import * as THREE from 'three/webgpu';
import { Stage, LEVELS, MOODS } from './engine/renderer.js';
import { loadSurfaces, noiseTexture } from './engine/assets.js';
import { World } from './world/world.js';
import { clock, makeMaterials } from './world/materials.js';
import { Ground } from './world/ground.js';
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
import { moodForTime } from './game/clock.js';
import { recoveryURL } from './game/photo.js';
import { openSkyAt } from './engine/exposure.js';

const Q = new URLSearchParams(location.search), pause = () => new Promise(r => setTimeout(r));
// The light starts as it is in Santiago now, unless the address says otherwise.
const now = moodForTime(), firstMood = MOODS[Q.get('mood')] ? Q.get('mood') : now.mood;

(async () => {
  let game, draft, settle, mood;
  const ui = new UI({
    preview: (c, k) => { if (k === 'mood') mood(c.mood); else { game.show(c); settle(game.t.x, game.t.z); } },
    blocks: () => game.blocks(!draft.on),
    help: () => game.act('help'),
    start: c => { mood(c.mood); game.begin(c); settle(game.t.x, game.t.z); },
  }, { mood: firstMood, local: Q.has('mood') ? '' : now.local });
  const q = Q.get('q') || save.get('q') || 'high';
  if (!navigator.gpu) console.warn('WebGPU is not available; using WebGL 2');
  const stage = new Stage(), t0 = performance.now();
  stage.onDeviceLost = () => ui.lost(recoveryURL(location.href, { metres: game?.s ?? 0, mood: stage.moodId }));
  await stage.init(document.getElementById('view'), LEVELS[q] ? q : 'high');
  stage.quality = LEVELS[q] ? q : 'high';
  ui.progress(.1, 'Streets and building outlines come from OpenStreetMap; heights from the Instituto Geográfico Nacional.');

  // Only the starting sky is downloaded now. The other three moods fetch
  // theirs when first chosen, which is about 3.8 MB not waited for here.
  const [W, T, lib, horse] = await Promise.all([
    World.load(), loadSurfaces(stage.level.tex), loadPeople(), loadHorse(),
    stage.ensureSky(MOODS[firstMood].sky),
  ]);
  ui.progress(.45, 'Buildings checked against photographs keep their look. The rest are estimates, and X shows them as grey blocks.');
  await pause();

  level(W); pave(W); garden(W); forecourts(W);
  const noise = noiseTexture(), M = makeMaterials(T, noise, W);
  stage.mood(firstMood);
  const church = cathedral(stage.scene, W, M);
  ui.progress(.55, 'Follow the yellow arrows. Ten places on the route stamp the credencial.');
  await pause();

  const ground = new Ground(stage.scene, W, M, noise);
  const special = (plan(W), squares(W), palaces(stage.scene, W, M));
  const marks = landmarks(stage.scene, W, M), flanks = sides(stage.scene, W, M, church.y0);
  const modern = valino(stage.scene, W, M);
  const city = (openArcades(W), new City(stage.scene, W, M, special, b => !checked(b)));
  const known = new City(stage.scene, W, M, special, checked);
  draft = new Draft(stage.scene, W, city, special, church);
  let i = 0;
  for (const set of [city, known]) for (const _ of set.far()) {
    if (++i % 40 === 0) { ui.progress(.55 + .2 * i / city.chunks.size); await pause(); }
  }
  city.join(); known.join(); city.startOcclusion(); known.startOcclusion();
  const dressing = new Dressing(stage.scene, W, M), green = (x, z) => ground.green(x, z);
  ui.progress(.82, 'P photographs a place. The file name carries the street, the bearing and the distance along the route.');
  await pause();
  const plants = await Plants.load(stage.scene, W, M), cam = stage.camera;
  mood = m => { stage.mood(m); dressing.update(); };
  const setMood = async m => { await stage.ensureSky(MOODS[m].sky); mood(m); };

  let beat = 0;
  const gaze = new THREE.Vector3();
  const follow = (x, z, all) => {
    if (all || !(++beat % 20)) dressing.near(x, z);
    church.update(x, z); marks.update(x, z); flanks.update(x, z); modern.update(x, z);
    ground.update(x, z, all);
    cam.getWorldDirection(gaze);
    plants.update(x, z, green, all, gaze.x, gaze.z);
    const ms = game?.turbo ? 7 : 3;
    for (const set of draft.on ? [known] : [known, city]) {
      if (all) while (set.update(x, z, 1e9, cam.position.y));
      else if (set.update(x, z, ms, cam.position.y)) break;
    }
  };
  settle = (x = cam.position.x, z = cam.position.z) => follow(x, z, true);

  let photograph = null;
  game = new Game(stage, W, lib, horse, ui, {
    draft, settle, taps: dressing.taps, green, mood,
    quality: k => stage.setLevel(k),
    photo: name => { photograph = name; },
  });
  let free = false;
  const view = (x, y, z, tx, ty, tz) => {
    free = true; cam.fov = 58; cam.updateProjectionMatrix();
    cam.position.set(x, W.height(x, z) + y, z);
    cam.lookAt(tx, W.height(tx, tz) + ty, tz);
  };
  settle(game.t.x, game.t.z);
  ui.progress(.93, 'Compiling the materials of the first streets, so they do not hitch as they appear.');
  await stage.warmup((done, total) => { if (total) ui.progress(.93 + .05 * done / total); });
  ui.progress(.98);
  await pause();

  let last = performance.now(), ms = 16;
  const tick = dt => {
    clock.value += dt;
    if (!free) game.update(dt);
    follow(cam.position.x, cam.position.z);
    stage.adapt(openSkyAt(W.sky, W.bounds, W.width, cam.position.x, cam.position.z), dt);
  };
  const download = () => {
    const name = photograph; photograph = null;
    stage.renderer.domElement.toBlob(blob => {
      if (!blob) { ui.say('The photograph could not be taken in this browser'); return; }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, 'image/png');
  };
  tick(.016); stage.render();
  stage.renderer.setAnimationLoop(nowMs => {
    const d = nowMs - last; last = nowMs;
    ms += (d - ms) * .05;
    stage.observeFrame(d);
    if (!window.game.hold) tick(Math.min(.05, d / 1000));
    stage.render();
    if (photograph) download(); // same frame, before the canvas is cleared
  });

  W.both = false;
  window.game = {
    game, tick, dressing, plants, church, stage, W, M, ground, city, known, view, settle,
    THREE, mood, setMood, ui,
    set free(v) { free = v; },
    get ms() { return ms; },
    get info() { return stage.renderer.info; },
  };
  ui.progress(1);
  game.blocks(Q.has('blocks'));
  // ?at=4313 reopens the walk at that many metres along the route. The
  // graphics-device recovery address uses it, and so can a report about a
  // particular front.
  if (Q.has('at')) {
    const at = Math.max(0, Math.min(W.length - 1, Number(Q.get('at')) || 0));
    game.begin({ ...ui.choice, mood: firstMood });
    const p = W.at(at);
    game.t.place(p.x, p.z, p.dir); game.s = at; game.arrived = at > W.length - 60;
    game.yaw = 0; game.cut = true; settle(p.x, p.z);
  } else if (!Q.has('mood')) ui.title(true);
  console.log('ready', Math.round(performance.now() - t0));
  document.body.dataset.ready = '1';
})().catch(e => {
  console.error(e);
  document.body.dataset.error = e.message;
  const l = document.querySelector('#load h1');
  if (l) l.textContent = 'The game could not start: ' + e.message;
});
