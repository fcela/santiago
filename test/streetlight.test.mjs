// Run with: node --test test/*.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import { albedo, bake, cityGrid, gather, sphere, sunlit, wallColour } from '../src/engine/streetlight.js';
// A street running north to south, 8 m wide, between two rows of houses 12 m high: white on the east side, red on the west side
const row = (x0, x1, c) => ({ id: 1, k: 'house', y: 0, h: 11, r: [[x0, -60, x1, -60, x1, 60, x0, 60]], look: { m: 'p' + c } });
const W = { bounds: { x0: -100, z0: -100, x1: 100, z1: 100 }, width: 200, depth: 200, terrain: { nx: 41, nz: 41, step: 5 }, heights: new Float32Array(41 * 41), roads: [{ k: 'residential', w: 8, p: [0, -60, 0, 60] }], areas: [], buildings: [row(4, 20, '#ffffff'), row(-20, -4, '#a02010')] }, G = cityGrid(W), rays = sphere(400);
const light = (dir, sun = [6, 6, 6]) => { const l = Math.hypot(...dir); return { sun, dir: dir.map(v => v / l), sky: [.3, .3, .3] }; };
test('grid holds roofs, ground and colours', () => { const i = (x, z) => Math.floor((z + 100) / 2) * G.nx + Math.floor((x + 100) / 2); assert.equal(G.top[i(10, 0)], 12); assert.equal(G.top[i(0, 0)], 0); assert.ok(G.rgb[i(10, 0) * 4 + 2] > 250); assert.ok(G.rgb[i(-10, 0) * 4 + 2] < 100); });
test('sun is blocked by houses', () => { const low = light([1, .3, 0]).dir; assert.equal(sunlit(G, 0, 1, 0, low), false); assert.equal(sunlit(G, 0, 20, 0, low), true); assert.equal(sunlit(G, 0, 1, 0, light([0, 1, .1]).dir), true); });
test('a sunlit wall sends light across the street, from its own side', () => { const west = gather(G, 0, 6, 0, light([-1, 1, 0]), rays), dark = gather(G, 0, 6, 0, light([-1, 1, 0], [0, 0, 0]), rays); assert.ok(west[0] > dark[0] * 1.5); assert.ok(west[3] > .1, 'comes from the white wall in the east'); });
test('a red wall sends red light', () => { const g = gather(G, 0, 6, 0, light([1, 1, 0]), rays); assert.ok(g[0] > g[2] * 1.2); assert.ok(g[3] < 0); });
test('open country gets light only from below', () => { const g = gather(G, 80, 2, 0, light([0, 1, 0]), rays); assert.ok(g[4] < -.3); });
test('points inside houses are marked as empty', () => { const r = bake(G, 0, 0, light([0, 1, 0]), 16); let full = 0, empty = 0; for (let i = 3; i < r.colour.length; i += 4) r.colour[i] ? full++ : empty++; assert.ok(full > 0 && empty > 0); assert.ok(r.mean.every(v => v > 0 && v < 5)); });
test('wall colours', () => { assert.deepEqual(wallColour({ look: { m: 'p#ffffff' } }), [1, 1, 1]); assert.equal(albedo('w'), null); assert.ok(wallColour({ k: 'church' })[0] < wallColour({ k: 'house' })[0]); });
