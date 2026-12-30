// All surfaces. UVs of walls are metres: u along the wall, v up. `tint` holds a colour and a seed (alpha).
import * as THREE from 'three/webgpu';
import { buildProbeGrid } from './probes.js';
import { Fn, abs, attribute, bool, fwidth, screenSize, cameraPosition, clamp, cos, cross, dFdx, dFdy, dot, faceDirection, float, floor, fract, hash, length, max, min, mix, mod, normalLocal, normalize, normalView, positionLocal, normalWorldGeometry, positionView, positionWorld, pow, select, sin, smoothstep, sqrt, step, texture, transformNormalToView, uniform, uv, varying, vec2, vec3, vec4 } from 'three/tsl';
export const wet = uniform(0), lamps = uniform(0), clock = uniform(0), cloud = uniform(0), bounce = uniform(.3), sunward = uniform(new THREE.Vector3(0, 1, 0)); // rain on surfaces, light in windows, seconds, moving cloud shadow, bounced light strength, direction of the sun
export const tex = (s, p) => texture(s.map, p).depth(s.layer); // one surface of a texture array
export const rgb = h => { const c = new THREE.Color(h); return vec3(c.r, c.g, c.b); };
export function makeMaterials(T, noise, W) {
  const N = p => texture(noise, p), tint = attribute('tint', 'vec4');
  const skyTex = new THREE.DataTexture((() => { const n = W.sky.length / 2, a = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { a[i * 4] = W.sky[i * 2]; a[i * 4 + 1] = W.sky[i * 2 + 1]; a[i * 4 + 3] = 255; } return a; })(), Math.round(W.width / 2), Math.round(W.depth / 2)); skyTex.minFilter = skyTex.magFilter = THREE.LinearFilter; skyTex.needsUpdate = true;
  const probes = buildProbeGrid(W);
  const probeTex = new THREE.DataTexture(probes.data, probes.nx, probes.nz);
  probeTex.colorSpace = THREE.SRGBColorSpace;
  probeTex.minFilter = probeTex.magFilter = THREE.LinearFilter;
  probeTex.needsUpdate = true;
  const probeAt = () => texture(probeTex, positionWorld.xz.sub(vec2(W.bounds.x0, W.bounds.z0)).div(vec2(W.width, W.depth)));
  const T0 = W.terrain, hTex = new THREE.DataTexture(Float32Array.from(W.heights), T0.nx, T0.nz, THREE.RedFormat, THREE.FloatType); hTex.minFilter = hTex.magFilter = THREE.LinearFilter; hTex.needsUpdate = true;
  const groundAt = p => texture(hTex, p.sub(vec2(W.bounds.x0, W.bounds.z0)).div(T0.step).add(.5).div(vec2(T0.nx, T0.nz))).r;
  // Share of the sky that light can come from at this point. A slow field of
  // cloud shadow, projected along the sun, moves over it: the day mood
  // stops looking frozen, and narrow streets darken as a cloud crosses.
  const openSky = Fn(() => {
    const p = positionWorld.xz.add(normalWorldGeometry.xz.mul(2.2));
    const s = texture(skyTex, p.sub(vec2(W.bounds.x0, W.bounds.z0)).div(vec2(W.width, W.depth)));
    const up = positionWorld.y.sub(groundAt(p));
    const open = mix(clamp(pow(s.r, 1.25), .1, 1), 1, clamp(up.div(max(s.g.mul(63), 3)), 0, 1).pow(1.4));
    const drift = positionWorld.xz.add(sunward.xz.mul(up.mul(.7))).mul(.0035).add(vec2(clock.mul(.0016), clock.mul(.0007)));
    const shade = mix(float(1), N(drift).r.mul(.38).add(.62), cloud);
    return open.mul(shade);
  })().toVar('openSky');
  // Specular anti-aliasing: where one pixel covers a lot of surface, the
  // normal detail inside it widens the highlight instead of sparkling.
  const roughen = (r, p, k = 1.6) => {
    const spread = clamp(length(vec2(length(dFdx(p)), length(dFdy(p)))).mul(k), 0, .22);
    return sqrt(r.mul(r).add(spread.mul(spread)));
  };
  const grad = (t, p, q) => tex(t, p).grad(dFdx(q), dFdy(q));
  // Normal in view space from a slope along the two texture axes.
  const slope = (su, sv, k = 1) => Fn(() => { const p = positionView, dx = dFdx(p), dy = dFdy(p), a = dFdx(uv()), b = dFdy(uv()), n = normalView, r1 = cross(dy, n), r2 = cross(n, dx), t = r1.mul(a.x).add(r2.mul(b.x)), s = r1.mul(a.y).add(r2.mul(b.y)), q = float(1).div(max(max(dot(t, t), dot(s, s)), 1e-12).sqrt()); return normalize(n.sub(t.mul(q).mul(su).mul(k).mul(faceDirection)).sub(s.mul(q).mul(sv).mul(k).mul(faceDirection))); })();
  const make = (o, f) => {
    const { reflect, ...options } = o;
    const m = new THREE.MeshStandardNodeMaterial(options), r = f(m);
    m.colorNode = r.color; m.roughnessNode = r.rough ?? float(.9); m.metalnessNode = r.metal ?? float(0);
    if (r.normal) m.normalNode = r.normal;
    // Bounced light: enclosed places take the colour of the facades
    // around them from the probe grid. Glass also reflects that colour,
    // strongest at a grazing angle, instead of only the sky.
    const probe = probeAt();
    const enclosed = probe.a.oneMinus();
    let glow = probe.rgb.mul(r.color.rgb).mul(enclosed).mul(bounce);
    if (reflect) {
      const view = cameraPosition.sub(positionWorld).normalize();
      const fresnel = pow(float(1).sub(abs(dot(view, normalWorldGeometry))), 3).mul(.85).add(.04);
      glow = glow.add(probe.rgb.mul(fresnel).mul(bounce).mul(1.6));
    }
    m.emissiveNode = r.glow ? r.glow.add(glow) : glow;
    if (r.alpha) m.opacityNode = r.alpha;
    m.aoNode = r.ao ?? openSky; m.envMapIntensity = 1; return m;
  };
  // Water darkens porous surfaces and makes them smoother; upward faces hold more of it.
  const rained = (c, r, hold = 1) => { const up = clamp(normalWorldGeometry.y.mul(.65).add(.35), 0, 1).mul(wet).mul(hold); return [c.mul(mix(float(1), float(.52), up)), mix(r, float(.24), up.mul(.85))]; };
  // Dark streaks below ledges, moss on ledges and at the foot, ochre lichen on open faces.
  const age = (c, amount = 1) => { const w = positionWorld, a = w.x.add(w.z), up = w.y.sub(groundAt(w.xz)), streak = N(vec2(a.mul(.21), w.y.mul(.016))).r.mul(N(vec2(a.mul(.06), w.y.mul(.045))).g), big = N(vec2(a.mul(.021), w.y.mul(.024))), flatTop = smoothstep(.45, .9, normalWorldGeometry.y), foot = smoothstep(1.5, 0, up);
    let o = c.mul(mix(float(1), float(.46), smoothstep(.27, .62, streak).mul(.85 * amount))); o = mix(o, o.mul(vec3(1.22, .98, .52)), smoothstep(.55, .85, big.b).mul(.6 * amount)); o = mix(o, rgb('#3c4222'), flatTop.mul(smoothstep(.35, .7, big.a)).mul(.7 * amount)); return mix(o, o.mul(vec3(.52, .55, .44)), foot.mul(N(vec2(a.mul(.16), w.y.mul(.2))).b.mul(.95)).mul(amount)); };
  // Blocks in courses. Returns a stable number per block, distance to the nearest joint and position in the block.
  const courses = (p, h, l, wild = .34) => { const y = p.y.div(h), row = floor(y), o = hash(row.add(311)).mul(7.3), x = p.x.div(l).add(o), i = floor(x), J = k => hash(k.mul(57.31).add(row.mul(19.7)).add(1000)).sub(.5).mul(wild * 2), b0 = i.add(J(i)), b1 = i.add(1).add(J(i.add(1))), id = select(x.lessThan(b0), i.sub(1), select(x.greaterThan(b1), i.add(1), i)), a = id.add(J(id)), b = id.add(1).add(J(id.add(1))), left = x.sub(a).mul(l), right = b.sub(x).mul(l), fy = fract(y), dn = fy.mul(h), upD = float(1).sub(fy).mul(h); return { seed: hash(id.mul(13.7).add(row.mul(101.3)).add(5000)), seed2: hash(id.mul(91.1).add(row.mul(7.7)).add(9000)), left, right, dn, upD, d: min(min(left, right), min(dn, upD)) }; };
  const stone = (h, l, opt = {}) => make({}, () => {
    const p = uv(), q = courses(p, h, l, opt.wild), far = smoothstep(.004, .035, length(vec2(length(dFdx(p)), length(dFdy(p))))), gap = opt.gap ?? .007, e = opt.edge ?? .016;
    const s = p.mul(opt.scale ?? .42).add(vec2(q.seed.mul(9.1), q.seed2.mul(5.3))), g = grad(T.grain.c, s, p.mul(opt.scale ?? .42)).rgb, m = grad(T.grain.n, s.mul(1.3), p.mul(.55)), lum = dot(g, vec3(.33)).div(.115), speck = mix(float(1), clamp(lum, .45, 1.6), .62);
    const joint = smoothstep(gap, gap + .006, q.d).oneMinus().mul(mix(float(1), float(.35), far)), tone = q.seed.sub(.5).mul(opt.spread ?? .3).add(1), hue = q.seed2.sub(.5).mul(.12);
    let c = tint.rgb.mul(speck).mul(tone).mul(vec3(hue.add(1), 1, hue.oneMinus())); c = mix(c, c.mul(vec3(.6, .57, .52)), joint.mul(.8)); c = age(c, opt.age ?? 1);
    const bevel = v => smoothstep(gap + e, gap, v), n = m.xy.mul(2).sub(1).mul(opt.rough ?? .5), soft = float(1).sub(far), su = bevel(q.left).sub(bevel(q.right)).mul(-.9).mul(soft), sv = bevel(q.dn).sub(bevel(q.upD)).mul(-.9).mul(soft); const [col, r0] = rained(c, float(.86).sub(joint.mul(-.1))); const r = roughen(r0, p, 1.1);
    return { color: col, rough: r, normal: slope(su.add(n.x), sv.add(n.y).add(q.seed.sub(.5).mul(.05)), opt.k ?? 1), ao: openSky.mul(mix(float(1), float(.55), joint)) };
  });
  const mapped = (S, scale, f = c => c, k = 1, aged = .7) => make({}, () => {
    const p = uv().mul(scale), n = tex(S.n, p);
    // A second, much larger variation over the tiling, so a long wall or
    // roof does not repeat at one obvious period.
    const macro = N(positionWorld.xz.mul(.016).add(positionWorld.y.mul(.011))).g.mul(.2).add(.9);
    const c = tex(S.c, p).rgb.mul(macro);
    const [col, r0] = rained(age(f(c), aged), n.b);
    return { color: col, rough: roughen(r0, p), normal: slope(n.x.mul(2).sub(1), n.y.mul(2).sub(1), k) };
  });
  // Bars thinner than a pixel would come and go as the camera moves. From the distance where that begins, flat stand-ins show the share of each pixel that the bars cover.
  const pixel = length(positionView).mul(1.1086).div(screenSize.y), thin = .016; // metres per pixel; bars are 1.6 cm wide
  const lines = (x, w, h) => { const F = q => { const i = floor(q.add(.5)); return i.mul(h * 2).add(clamp(q.add(.5).sub(i).sub(.5 - h), 0, h * 2)); }; return F(x.add(w.mul(.5))).sub(F(x.sub(w.mul(.5)))).div(w); }; // bars at every whole number, h to each side
  const band = (x, w, a, b) => clamp(min(x.add(w.mul(.5)), b).sub(max(x.sub(w.mul(.5)), a)).div(w), 0, 1), either = (a, b) => a.oneMinus().mul(b.oneMinus()).oneMinus(), wide = x => max(fwidth(x).mul(1.2), 1e-4);
  const M = {
    ashlar: stone(.42, .82), slabs: stone(.62, 1.05, { age: .12, edge: .008, spread: .2 }), fine: stone(.36, 1.1, { gap: .003, edge: .006, spread: .2, rough: .3 }), trim: stone(3.2, 1.35, { gap: .003, edge: .006, spread: .16, rough: .34 }), carved: stone(9, 9, { gap: .0005, edge: .001, spread: .1, rough: .55, age: 1.1 }),
    rubble: mapped(T.rubble, .42, c => c.mul(tint.rgb).mul(3.1), 1),
    plaster: make({}, () => { const p = uv(), n = tex(T.plaster.n, p.mul(.36)), big = N(p.mul(.045).add(tint.a.mul(7))); let c = tint.rgb.mul(mix(float(.86), float(1.05), big.r)); const [col, r] = rained(age(c, .62), float(.93), .6); return { color: col, rough: r, normal: slope(n.x.mul(2).sub(1), n.y.mul(2).sub(1), .3) }; }),
    // Curved clay tiles: one tile is 20 cm across and 38 cm long.
    roof: make({}, () => { const p = uv(), a = p.x.div(.205), i = floor(a), f = fract(a), v = p.y.div(.38).add(hash(i.add(500)).mul(.12)), j = floor(v), t = fract(v), far = smoothstep(.015, .11, length(vec2(length(dFdx(p)), length(dFdy(p))))), s = hash(i.mul(17.3).add(j.mul(91.7)).add(2000)), s2 = hash(i.mul(3.1).add(j.mul(37.7)).add(7000)), wave = cos(f.mul(6.2832)), big = N(p.mul(.033).add(tint.a.mul(5))), g = tex(T.grain.c, p.mul(.8)).g.div(.12);
      const crest = wave.mul(.5).add(.5), base = mix(rgb('#8f4a2d'), rgb('#bb7f57'), s).mul(mix(float(.72), float(1.12), s2)).mul(tint.rgb); let c = base.mul(clamp(g, .6, 1.3)); c = c.mul(mix(mix(float(.3), float(1.12), crest.pow(.6)), float(.76), far)).mul(mix(mix(float(.5), float(1), smoothstep(0, .16, t)), float(.94), far)); c = mix(c, rgb('#565331'), smoothstep(.45, .9, big.r).mul(.5).mul(mix(float(1), crest.oneMinus().mul(.7).add(.5), .6))); c = mix(c, rgb('#8d8468'), smoothstep(.6, .95, big.g).mul(.4)); const [col, r0] = rained(c, float(.88)); return { color: col, rough: roughen(r0, p, 1.2), normal: slope(sin(f.mul(6.2832)).mul(.85).mul(float(1).sub(far.mul(.8))), smoothstep(.14, 0, t).mul(-.7).mul(float(1).sub(far)), 1), ao: openSky.mul(mix(mix(float(.45), float(1), crest), float(.85), far)) }; }),
    slate: mapped(T.slate, .4, c => c.mul(tint.rgb), 1, .4),
    paint: make({}, () => { const [c, r] = rained(tint.rgb.mul(N(uv().mul(.3)).r.mul(.16).add(.9)), float(.52), .5); return { color: c, rough: r }; }),
    wood: make({}, () => { const p = uv(), n = tex(T.wood.n, p.mul(vec2(1.4, .5))), g = tex(T.wood.c, p.mul(vec2(1.4, .5))).rgb.mul(6); const [c, r] = rained(tint.rgb.mul(clamp(g, .4, 1.6)), float(.66), .5); return { color: c, rough: r, normal: slope(n.x.mul(2).sub(1), n.y.mul(2).sub(1), .4) }; }),
    // Clear glass seen from both sides; tint alpha is its opacity.
    clear: make({ transparent: true, depthWrite: false, reflect: 1 }, () => ({ color: tint.rgb, rough: float(.06), alpha: tint.a })),
    iron: make({}, () => ({ color: tint.rgb, rough: float(.5), metal: float(.45) })),
    bars: make({}, () => ({ color: tint.rgb, rough: float(.5), metal: float(.45) })),
    // Railing or window grille from afar: u counts the bars, v is the height below the handrail, tint alpha half the height of the railing.
    grille: make({ transparent: true, depthWrite: false }, () => { const p = uv(), wx = wide(p.x), wy = wide(p.y), h = tint.a.mul(2), rails = band(p.y, wy, float(-.018), float(.018)).add(band(p.y, wy, h.negate().add(.042), h.negate().add(.078))).mul(step(.02, h)); return { color: tint.rgb, rough: float(.5), metal: float(.45), alpha: either(lines(p.x, wx, .077), clamp(rails, 0, 1)) }; }),
    // Window from afar, one quad for each leaf: uv from casement() in houses.js, tint the colour of the frame and the seed of the pane.
    casement: make({ reflect: 1 }, () => { const p = uv(), cu = floor(p.x.div(4)), cv = floor(p.y.div(16)), u = p.x.sub(cu.mul(4)).sub(1), v = p.y.sub(cv.mul(16)).sub(1), wx = wide(p.x), wy = wide(p.y), tv = floor(cv.div(10)), rows = cv.sub(tv.mul(10)), a = cu.div(100), b = tv.div(100), s = tint.a;
      const side = band(u, wx, float(-1), a).add(band(u, wx, a.oneMinus(), float(2))), ends = band(v, wy, float(-1), b).add(band(v, wy, rows.sub(b), rows.add(1))), k = either(clamp(side.add(ends), 0, 1), lines(v, wy, .03)), drawn = step(hash(s.mul(255).add(77)), .5), on = step(hash(s.mul(255).add(13)), .42), room = mix(rgb('#14130f'), mix(rgb('#8d887c'), rgb('#d8d3c6'), .5).mul(.42), drawn.mul(.75));
      return { color: mix(room, tint.rgb.mul(.95), k), rough: roughen(mix(float(.045), float(.52), k), p, .8), ao: mix(mix(openSky, float(1), .55), openSky, k), glow: rgb('#ffb45e').mul(.85).mul(on).mul(lamps).mul(1.7).mul(k.oneMinus()) }; }),
    metal: make({}, () => ({ color: tint.rgb, rough: float(.28), metal: float(.9) })),
    // Panes: dark rooms with curtains behind a reflecting surface; some are lit in the evening.
    glass: make({ reflect: 1 }, () => { const p = uv(), s = tint.a, room = mix(rgb('#0b0d10'), rgb('#1d1a16'), N(p.mul(.2).add(s.mul(9))).r), fold = sin(p.x.mul(46).add(s.mul(30))).mul(smoothstep(.07, .02, fwidth(p.x))).mul(.5).add(.5), cloth = mix(rgb('#8d887c'), rgb('#d8d3c6'), fold).mul(.42), drawn = step(hash(s.mul(255).add(77)), .5), c = mix(room, cloth, drawn.mul(.75)), on = step(hash(s.mul(255).add(13)), .42); return { color: c, rough: roughen(float(.045), p, .8), metal: float(0), normal: slope(N(p.mul(.33).add(s)).r.sub(.5).mul(.05), N(p.mul(.33).add(s)).g.sub(.5).mul(.05), 1), glow: rgb('#ffb45e').mul(mix(float(.5), float(1.2), fold)).mul(on).mul(lamps).mul(1.7), ao: mix(openSky, float(1), .55) }; }),
    // Dark panes without curtains: cars, offices and modern shops.
    pane: make({ reflect: 1 }, () => { const p = uv(), n = N(p.mul(.21)); return { color: mix(rgb('#0c0f12'), rgb('#20262a'), n.r), rough: roughen(float(.05), p, .8), metal: float(0), normal: slope(n.r.sub(.5).mul(.03), n.g.sub(.5).mul(.03), 1), ao: mix(openSky, float(1), .55) }; }),
    // Shop windows: shelves and goods behind the pane, shifted with the viewing direction.
    display: make({ reflect: 1 }, () => { const p = uv(), s = tint.a, v = positionWorld.sub(cameraPosition).normalize(), n = normalWorldGeometry, k = float(.55).div(max(dot(v, n).negate(), .25)), q = p.add(vec2(v.x.mul(n.z).sub(v.z.mul(n.x)).mul(k), v.y.mul(k))), kind = step(.2, hash(s.mul(255).floor().add(311))), rh = mix(float(.42), float(1.15), kind), cw = mix(float(.13), float(.46), kind), row = floor(q.y.div(rh)), f = fract(q.y.div(rh)), i = floor(q.x.div(cw).add(row.mul(3.7))), h = hash(i.mul(17.1).add(row.mul(53.3)).add(s.mul(255).floor().mul(7)).add(4000)), good = step(f, h.mul(.55).add(.25)).mul(step(.1, fract(q.x.div(cw).add(row.mul(3.7))))).mul(step(.12, f)).mul(mix(float(1), step(.55, hash(i.mul(5.3).add(row.mul(11)).add(1700))), kind)), col = mix(mix(rgb('#7a5a38'), rgb('#b9ab8d'), h), mix(rgb('#6d2f28'), rgb('#38553f'), hash(i.add(900))), step(.6, hash(i.add(80)))), warm = smoothstep(.0, 2.4, q.y).mul(.6).add(.4), c = mix(mix(rgb('#17120d'), rgb('#54402a'), step(f, mix(float(.1), float(.04), kind))), col, good.mul(mix(float(.8), float(.55), kind))).mul(mix(float(.4), float(.26), kind)); return { color: c, rough: float(.05), glow: c.mul(rgb('#ffd29a')).mul(warm).mul(lamps.mul(4.5).add(.35)), ao: mix(openSky, float(1), .55) }; }),
    // Distant buildings: one wall with painted windows; tint alpha = 1 where a wall has openings.
    far: make({}, () => { const p = uv(), a = p.div(vec2(2.35, 3.05)), i = floor(a), f = fract(a), inX = step(.29, f.x).mul(step(f.x, .71)), inY = step(.24, f.y).mul(step(f.y, .8)), w = inX.mul(inY).mul(step(.5, tint.a)), s = hash(i.x.mul(31.7).add(i.y.mul(7.3)).add(3000)), fade = smoothstep(.25, .9, length(vec2(length(dFdx(a)), length(dFdy(a))))), k = mix(w, step(.5, tint.a).mul(.22), fade), frame = step(.25, f.x).mul(step(f.x, .75)).mul(step(.2, f.y)).mul(step(f.y, .84)).sub(inX.mul(inY)).mul(step(.5, tint.a)).mul(float(1).sub(fade)); let c = age(tint.rgb.mul(N(p.mul(.06)).r.mul(.24).add(.86)), .6); c = mix(c, c.mul(.72), frame); c = mix(c, vec3(.035, .042, .05), k); return { color: c, rough: mix(float(.9), float(.12), k), glow: rgb('#ffb45e').mul(w).mul(step(s, .3)).mul(lamps).mul(float(1).sub(fade)) }; }),
  };
  M.far.castShadowPositionNode = positionLocal.sub(normalLocal.mul(.4)); // stands behind the recessed windows of the detailed model
  M.casement.maskNode = pixel.greaterThan(.028); M.bars.maskNode = pixel.lessThanEqual(thin); M.grille.maskNode = pixel.greaterThan(thin); M.bars.maskShadowNode = bool(true); M.casement.userData.shadow = M.grille.userData.shadow = false;
  for (const [k, m] of Object.entries(M)) m.name = k; for (const k of ['roof', 'paint', 'iron', 'wood', 'bars', 'grille']) M[k].side = THREE.DoubleSide;
  return Object.assign(M, { shared: { N, tint, openSky, groundAt, slope, rained, age, make, courses, grad, T, skyTex, hTex, probeTex } });
}
