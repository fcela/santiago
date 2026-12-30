import assert from 'node:assert/strict';
import test from 'node:test';
import { moodForTime, sunTimes } from '../src/game/clock.js';
import { FRAME_STEPS, FrameBudget } from '../src/engine/frame-budget.js';
import { bearing, latLon, photoName, recoveryURL } from '../src/game/photo.js';
import { adaptExposure, exposureTarget, openSkyAt } from '../src/engine/exposure.js';
import { buildProbeGrid, facadeColour } from '../src/world/probes.js';
import { buildOccluderGrid, occludedChunks, rayBlocked } from '../src/engine/occlusion.js';

const near = (a, b, within, label) => assert.ok(Math.abs(a - b) <= within, `${label}: ${a} not within ${within} of ${b}`);

test('sun times for Santiago in midwinter and midsummer', () => {
  // 30 December: sunrise about 09:05 and sunset about 18:08 in Santiago,
  // which is UTC+1 then, so 08:05 and 17:08 UTC.
  const winter = sunTimes(new Date('2026-12-30T12:00:00Z'));
  near(winter.sunrise, 8 * 60 + 5, 6, 'winter sunrise');
  near(winter.sunset, 17 * 60 + 8, 6, 'winter sunset');
  // 21 June: sunrise about 06:55 and sunset about 22:16, UTC+2.
  const summer = sunTimes(new Date('2026-06-21T12:00:00Z'));
  near(summer.sunrise, 4 * 60 + 55, 6, 'summer sunrise');
  near(summer.sunset, 20 * 60 + 16, 6, 'summer sunset');
});

test('the default mood follows the Santiago sun, never the rain', () => {
  assert.equal(moodForTime(new Date('2026-12-30T08:30:00Z')).mood, 'morning'); // 09:30 there
  assert.equal(moodForTime(new Date('2026-12-30T12:00:00Z')).mood, 'day');
  assert.equal(moodForTime(new Date('2026-12-30T16:45:00Z')).mood, 'golden'); // before sunset
  const night = moodForTime(new Date('2026-12-30T23:30:00Z'));
  assert.equal(night.mood, 'golden'); // lamps lit; there is no night mood yet
  assert.equal(night.phase, 'night');
  assert.equal(night.local, '00:30');
  for (let h = 0; h < 24; h++) assert.notEqual(moodForTime(new Date(Date.UTC(2026, 5, 21, h))).mood, 'rain');
});

test('frame budget degrades under sustained load and recovers slowly', () => {
  const budget = new FrameBudget();
  const feed = (ms, seconds) => {
    let changed = null;
    for (let t = 0; t < seconds * 1000; t += ms) changed = budget.observe(ms) || changed;
    return changed;
  };
  assert.equal(feed(16.7, 5), null, 'a steady 60 fps changes nothing');
  assert.equal(budget.step, 0);
  feed(33, 8);
  assert.ok(budget.step >= 1, 'sustained 30 fps steps down');
  const lowered = budget.step;
  feed(33, 20);
  assert.equal(budget.step, FRAME_STEPS.length - 1, 'it stops at the last step');
  feed(8, 30);
  assert.ok(budget.step < FRAME_STEPS.length - 1, 'fast frames recover');
  assert.ok(lowered >= 1);
  assert.equal(budget.observe(10000), null, 'a tab switch is not a slow frame');
  budget.reset();
  assert.equal(budget.step, 0, 'reset returns to the chosen level');
});

test('photograph names carry place, bearing and route distance', () => {
  const at = latLon(0, 0);
  near(at.lat, 42.8806, 1e-9, 'origin latitude');
  near(at.lon, -8.5456, 1e-9, 'origin longitude');
  near(bearing(Math.PI), 0, 1e-9, 'heading north'); // vector (0, -1) in game coordinates
  near(bearing(Math.PI / 2), 90, 1e-9, 'heading east');
  near(bearing(0), 180, 1e-9, 'heading south');
  const name = photoName({
    x: 120, z: -340, dir: Math.PI / 2, metres: 4312.6,
    street: 'Rúa de San Pedro', mood: 'golden', date: new Date('2026-12-30T17:04:05Z'),
  });
  assert.match(name, /^camino-rua-de-san-pedro-4313m-42\.88366_-8\.54413-090deg-golden-20261230-170405\.png$/);
});

test('the recovery address reopens the game where it stopped', () => {
  const url = new URL(recoveryURL('https://example.test/santiago/?blocks', { metres: 4312.6, mood: 'rain' }));
  assert.equal(url.searchParams.get('at'), '4313');
  assert.equal(url.searchParams.get('mood'), 'rain');
  assert.ok(url.searchParams.has('blocks'), 'other parameters survive');
});

test('eye adaptation eases between a shaded street and an open square', () => {
  assert.ok(exposureTarget(.84, 0) > exposureTarget(.84, 1), 'shade is exposed more');
  near(exposureTarget(.84, 1), .84 * .87, 1e-9, 'open square target');
  let exposure = exposureTarget(.84, 0);
  for (let t = 0; t < 3; t += 1 / 60) exposure = adaptExposure(exposure, .84, 1, 1 / 60);
  assert.ok(Math.abs(exposure - exposureTarget(.84, 1)) < .02, 'three seconds is most of the way');
  const oneFrame = adaptExposure(exposureTarget(.84, 0), .84, 1, 1 / 60);
  assert.ok(Math.abs(oneFrame - exposureTarget(.84, 0)) < .01, 'one frame barely moves it');
  const sky = new Uint8Array([0, 0, 128, 0, 255, 0, 64, 0]);
  const bounds = { x0: 0, z0: 0 };
  assert.equal(openSkyAt(sky, bounds, 4, .5, .5), 0);
  near(openSkyAt(sky, bounds, 4, 2.5, .5), 128 / 255, 1e-9, 'second cell');
  assert.equal(openSkyAt(sky, bounds, 4, 99, 99), 1, 'outside the map is open sky');
});

test('the probe grid takes the colour of the facades around a cell', () => {
  assert.deepEqual(facadeColour({ look: { m: 'p#ff0000' } }), [1, 0, 0]);
  assert.deepEqual(facadeColour({ k: 'church' }), [.62, .57, .49]);
  const W = {
    bounds: { x0: 0, z0: 0, x1: 160, z1: 160 }, width: 160, depth: 160,
    sky: new Uint8Array(80 * 80 * 2).fill(128),
    buildings: [
      { id: 1, k: 'house', h: 10, y: 0, look: { m: 'p#ff0000' }, r: [[8, 8, 40, 8, 40, 40, 8, 40]] },
      { id: 2, k: 'house', h: 10, y: 0, look: { m: 'p#0000ff' }, r: [[120, 120, 152, 120, 152, 152, 120, 152]] },
    ],
  };
  const grid = buildProbeGrid(W, 16);
  assert.equal(grid.nx, 10); assert.equal(grid.nz, 10);
  const cell = (i, j) => [...grid.data.slice((j * grid.nx + i) * 4, (j * grid.nx + i) * 4 + 4)];
  assert.ok(cell(1, 1)[0] > 200 && cell(1, 1)[2] < 60, 'red house cell is red');
  assert.ok(cell(8, 8)[2] > 200 && cell(8, 8)[0] < 60, 'blue house cell is blue');
  assert.equal(cell(5, 5)[3], 128, 'openness comes from the sky visibility');
  assert.ok(cell(5, 5)[0] + cell(5, 5)[2] > 80, 'empty cells take a diffused colour, not a default');
});

test('occlusion hides only distant chunks certainly behind buildings', () => {
  const wall = { id: 1, k: 'block', h: 30, y: 0, r: [[200, -200, 216, -200, 216, 200, 200, 200]] };
  const W = { bounds: { x0: -400, z0: -400, x1: 1200, z1: 400 }, width: 1600, depth: 800, buildings: [wall] };
  const grid = buildOccluderGrid(W, 8);
  const camera = { x: 0, y: 2, z: 0 };
  assert.equal(rayBlocked(grid, camera, { x: 600, y: 10, z: 0 }), true, 'behind the wall');
  assert.equal(rayBlocked(grid, camera, { x: 600, y: 120, z: 0 }), false, 'above the wall');
  assert.equal(rayBlocked(grid, camera, { x: 100, y: 10, z: 0 }), false, 'in front of the wall');
  const chunks = [
    { key: 'behind', x: 600, z: 0, y: 12, radius: 40 },
    { key: 'near', x: 150, z: 0, y: 12, radius: 40 },
    { key: 'beside', x: 600, z: 700, y: 12, radius: 40 },
    { key: 'tall', x: 600, z: 0, y: 80, radius: 40 },
  ];
  assert.deepEqual(occludedChunks(grid, chunks, camera), ['behind']);
});
