import assert from 'node:assert/strict';
import test from 'node:test';
import { moodForTime, sunTimes } from '../src/game/clock.js';
import { FRAME_STEPS, FrameBudget } from '../src/engine/frame-budget.js';
import { bearing, latLon, photoName, recoveryURL } from '../src/game/photo.js';
import { adaptExposure, exposureTarget, openSkyAt } from '../src/engine/exposure.js';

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
