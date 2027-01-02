// The ground: 120 m tiles. Around the player each tile has painted maps of its surfaces; far tiles use one map of the whole area.
import { casetaSurface } from './casetamazarelos.js';
import { ensinanzaWest } from './ensinanzasul.js';
import { ensinanzaBay } from './rowensinanza.js';
import { estrelaSurface } from './campoestrela.js';
import { castroSurface } from './castro.js';
import { PAVED } from './rowborobo.js';
import { GARDENS } from './praza.js';
import { square as sanPedroSquare } from './sanpedro.js';
import { belvisCobbles } from './rowbelvis.js';
import { trompasPavement, trompasRoad } from './rowtrompas.js';
import { ensinanzaCorner } from './corners.js';
import { hortaSurface } from './hortasanmartino.js';
import { obradoiroSurface } from './costacristo.js';
import { xelmirezGardenSurface } from './xelmirezoeste.js';
import { ruaSanFranciscoSurface } from './ruasanfrancisco.js';
import { odontoloxiaSurface } from './odontoloxia.js';
import { fonteSurface } from './fontesanmiguel.js';
import { virxeSurface } from './residencia.js';
import { arzuaPavement, arzuaRoad } from './rowarzua.js';
import { lugoGrass } from './rowlugo.js';
import * as THREE from 'three/webgpu';
import { Fn, abs, clamp, cos, dFdx, dFdy, dot, float, floor, fract, hash, length, max, min, mix, mod, normalWorldGeometry, positionWorld, sin, smoothstep, step, texture, vec2, vec3, normalize, transformNormalToView, If, vec4, frameId, interleavedGradientNoise, screenCoordinate, select, sqrt, uniform } from 'three/tsl';
import { clock, lamps, rgb, tex, wet } from './materials.js';
import { fresnel, rings } from './streetlight.js';
import { pavement } from './rowconde.js';
import { claraPaving } from './santaclara.js';
import { pavePombal } from './pombal.js';
import { concheirosSulSurface } from './concheirossul.js';
import { concheirosSurface } from './concheirosground.js';
import { crossingSurface } from './lugocrossing.js';
import { pavillonSurface } from './pavillon.js';
import { valinoSurface } from './cancelas.js';
import { cuttingSurface } from './lazarocutting.js';
import { crossingsSurface } from './crossings.js';
import { templarioSurface } from './templario.js';
import { subidaSurface } from './subida.js';
import { gozoSurface } from './gozo.js';
import { portaSurface } from './portaitineris.js';
import { lazaroStreetSurface } from './lazarostreet.js';
import { aboutSurface } from './muinaroundabout.js';
import { streetSurface } from './valinostreet.js';
import { lazaroSurface } from './lazaro.js';
import { fontesSurface } from './fontes.js';
import { bonavalSurface } from './rowbonaval.js';
import { caminoSurface } from './portacamino.js';
import { rodasSurface } from './rowrodas.js';
import { pargaSurface } from './fondevila.js';
import { muinaSurface } from './muinacorners.js';
import { stripSurface } from './muinastrip.js';
import { vesadaSurface } from './vesada.js';
import { caetanoSurface } from './sancaetano.js';
import { altiboiaSurface } from './altiboia.js';
import { bombeirosSurface } from './bombeiros.js';
import { sanMartinSurface } from './sanmartin.js';
import { sanFranciscoSurface } from './sanfrancisco.js';
import { conservatorioSurface } from './conservatorio.js';
import { boxesSurface } from './fontinasboxes.js';
import { montePostesSurface } from './montepostes.js';
import { pamplonaSurface } from './pamplona.js';
import { triacastelaSurface } from './triacastela.js';
import { homeSantoSurface } from './homesanto.js';
import { rochasSurface } from './rochas.js';
import { pastorizaSurface } from './pastoriza.js';
import { esquinaSurface } from './santaclaraesquina.js';
import { santaClaraSurface } from './santaclaraalta.js';
import { altoSurface } from './sanroquealto.js';
import { hospitalinoCrossing, hospitalinoSurface } from './hospitalino.js';
import { campinoSurface } from './medicinerear.js';
import { roqueSurface } from './prazaroque.js';
import { atalaiaSurface } from './rowmazarelos.js';
import { muroSurface } from './murosquina.js';
import { parkSurface } from './parquelazaro.js';
import { gardenSurface } from './lazarogarden.js';
import { schoolSurface } from './rodascorner.js';
import { campoSurface } from './campoangustia.js';
import { cruzSurface } from './cruzsanpedro.js';
import { tendasSurface } from './viguritendas.js';
import { loureirosSurface } from './loureirosalta.js';
import { penasSurface } from './rualoureiros.js';
import { lagartosSurface } from './ruadoslagartos.js';
import { calzadaSurface } from './calzadasanpedro.js';
import { viguriArribaSurface } from './viguriarriba.js';
export const TILE = 120; const NEAR = 2, SIZE = 1024;
const OLD = [[-250, -20], [-70, -300], [60, -420], [250, -330], [330, -260], [440, -165], [455, -60], [420, 60], [360, 210], [270, 300], [120, 380], [-40, 380], [-110, 250], [-170, 120]]; // the old town, paved from wall to wall
export const oldTown = (x, z) => { let c = false; for (let i = 0, j = OLD.length - 1; i < OLD.length; j = i++) { const a = OLD[i], b = OLD[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
export const FONTE = [1118, -482.5, 1105, -486.5, 1087, -494.5, 1059, -508, 1041, -511.5, 1037, -520, 1050, -532, 1060, -531, 1103, -511, 1122, -509, 1127, -497]; // concrete from the houses of Fonte dos Concheiros to the street
const CAR = /trunk|primary|secondary|tertiary|residential|unclassified|busway/;
const WALLS = /^(R\u00faa (do Medio|do Castrón d'Ouro|da Carricova|do Campo do Forno|dos Lagartos|de Belvís|da Cruz de San Pedro|dos Loureiros|do Hospitaliño|do Espírito Santo)|Costa Vella|Travesa de San Pedro)$/;
// Pavement from housefronts to the street: a strip in front of every wall that has a street within 6 m and no garden wall, hedge or fence between. Returns [surface, polygon] pairs.
const aprons = W => {
  const out = [], G = 1.5, key = (x, z) => Math.floor(x / G) * 8192 + Math.floor(z / G), fence = new Set();
  for (const { p } of W.barriers) for (let i = 2; i < p.length; i += 2) { const dx = p[i] - p[i - 2], dz = p[i + 1] - p[i - 1], n = Math.ceil(Math.hypot(dx, dz)); for (let k = 0; k <= n; k++) fence.add(key(p[i - 2] + dx * k / (n || 1), p[i - 1] + dz * k / (n || 1))); }
  for (const b of W.buildings) {
    if (b.k === 'canopy' || b.k === 'shed') continue; const r = b.r[0], n = r.length; let A = 0; for (let i = 0; i < n; i += 2) A += r[i] * r[(i + 3) % n] - r[(i + 2) % n] * r[i + 1];
    for (let i = 0; i < n; i += 2) {
      const ax = r[i], az = r[i + 1], dx = r[(i + 2) % n] - ax, dz = r[(i + 3) % n] - az, l = Math.hypot(dx, dz), s = A > 0 ? 1 / l : -1 / l, nx = dz * s, nz = -dx * s, m = Math.ceil(l / 4); if (l < 1) continue;
      for (let k = 0; k < m; k++) {
        const x = ax + dx * (k + .5) / m, z = az + dz * (k + .5) / m; if (oldTown(x, z) || W.way(x, z, 7) > 6) continue;
        let q = .4; while (q < 6.4 && W.way(x + nx * q, z + nz * q, 7) > .1 && !W.blocked(x + nx * q, z + nz * q) && !fence.has(key(x + nx * q, z + nz * q))) q += .4;
        if (q >= 6.4 || W.way(x + nx * q, z + nz * q, 7) > .1) continue; q += .4;
        const X = ax + dx * k / m, Z = az + dz * k / m, U = ax + dx * (k + 1) / m, V = az + dz * (k + 1) / m; out.push([/sett|cobble|paving/.test(W.lane(x + nx * q, z + nz * q)?.s) ? 'slab' : 'paver', [X, Z, U, V, U + nx * q, V + nz * q, X + nx * q, Z + nz * q]]);
      }
    }
  }
  return out;
};
// Irregular polygons: { seed, seed2: random numbers of the stone at p, d: distance to its nearest edge }
function polygons(p) {
  const i = floor(p).toVar(), f = p.sub(i).toVar(), near = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const c = mod(i.add(vec2(a, b)), 512), k = c.x.add(c.y.mul(512)).toVar(), s = hash(k).toVar(), t = hash(k.add(300007)).toVar(); near.push({ s, t, v: vec2(a, b).add(vec2(s, t).mul(.84).add(.08)).sub(f).toVar() }); }
  let best = float(9), v = vec2(0), seed = float(0), seed2 = float(0); for (const n of near) { const q = dot(n.v, n.v).toVar(), closer = q.lessThan(best).toVar(); v = select(closer, n.v, v).toVar(); seed = select(closer, n.s, seed).toVar(); seed2 = select(closer, n.t, seed2).toVar(); best = min(best, q).toVar(); }
  let d = float(9); for (const n of near) { const e = n.v.sub(v).toVar(), l = dot(e, e).toVar(); d = min(d, select(l.greaterThan(1e-5), dot(v.add(n.v).mul(.5), e.div(sqrt(max(l, 1e-5)))), float(9))).toVar(); }
  return { seed, seed2, d };
}
export class Ground {
  constructor(scene, W, M, noise) {
    this.W = W; this.group = new THREE.Group(); scene.add(this.group); this.jobs = this.plan(); this.tiles = new Map(); this.pool = []; this.queue = [];
    const B = W.bounds; this.nx = Math.ceil(W.width / TILE); this.nz = Math.ceil(W.depth / TILE); this.index = new Map();
    for (const j of this.jobs) for (let a = Math.floor((j.b[0] - B.x0) / TILE); a <= (j.b[2] - B.x0) / TILE; a++) for (let b = Math.floor((j.b[1] - B.z0) / TILE); b <= (j.b[3] - B.z0) / TILE; b++) { const k = a + ',' + b; (this.index.get(k) || this.index.set(k, []).get(k)).push(j); }
    this.farMat = this.farMaterial(M, noise); this.far = new Map();
    for (let a = 0; a < this.nx; a++) for (let b = 0; b < this.nz; b++) { const m = new THREE.Mesh(this.geometry(a, b, 4), this.farMat); m.receiveShadow = true; this.group.add(m); this.far.set(a + ',' + b, m); }
    const base = document.createElement('canvas'); for (let i = 0; i < (NEAR * 2 + 1) ** 2; i++) this.pool.push(this.slot(M, noise));
  }
  // What to paint, in order: { b box, l layer, draw(ctx) }. Layers: a = asphalt/slabs/setts, b = gravel/concrete paving/flagstones (gravel and paving together = poured concrete), d = direction.
  plan() {
    const W = this.W, jobs = [], box = (p, m = 0) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); b = Math.min(b, p[i + 1]); c = Math.max(c, p[i]); d = Math.max(d, p[i + 1]); } return [a - m, b - m, c + m, d + m]; };
    const trace = (c, p, close) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); if (close) c.closePath(); }, C = { asphalt: ['#f00', '#000'], slab: ['#0f0', '#000'], sett: ['#00f', '#000'], gravel: ['#000', '#f00'], paver: ['#000', '#0f0'], concrete: ['#000', '#ff0'], flag: ['#000', '#00f'], resin: ['#000', '#f0f'], aggregate: ['#000', '#0ff'], grass: ['#000', '#000'] };
    const fill = (rs, k) => jobs.push({ b: box(rs[0]), a: c => { c.fillStyle = C[k][0]; c.beginPath(); for (const p of rs) { for (let i = 0; i < p.length; i += 2) c[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); c.closePath(); } c.fill('evenodd'); }, e: c => { c.fillStyle = C[k][1]; c.fill('evenodd'); }, rs });
    const line = (p, w, k, turn = true) => jobs.push({ b: box(p, w), a: c => { trace(c, p); c.lineWidth = w; c.strokeStyle = C[k][0]; c.stroke(); }, e: c => { c.lineWidth = w; c.strokeStyle = C[k][1]; c.stroke(); }, d: turn && (c => { for (let i = 2; i < p.length; i += 2) { const a = Math.atan2(p[i + 1] - p[i - 1], p[i] - p[i - 2]), v = Math.round(((a / Math.PI) % 1 + 1) % 1 * 255); c.strokeStyle = `rgb(${v},0,0)`; c.lineWidth = w + 3; c.lineCap = 'butt'; c.beginPath(); c.moveTo(p[i - 2], p[i - 1]); c.lineTo(p[i], p[i + 1]); c.stroke(); } }) });
    const NAME = { field: 'grass', wood: 'grass', grass: 'grass', parking: 'asphalt' }, surf = (s, d) => /sett|cobble|pebble/.test(s) ? 'sett' : /paving|granite|stone|tiles/.test(s) ? 'slab' : /concrete/.test(s) ? 'concrete' : /asphalt|paved/.test(s) ? 'asphalt' : /gravel|compacted|ground|dirt|earth|sand|unpaved/.test(s) ? 'gravel' : d;
    fill([OLD.flat()], 'slab');
    for (const a of W.areas) if (a.k === 'field' || a.k === 'wood') fill(a.r, 'grass');
    for (const b of W.buildings) if (b.k === 'block' || b.k === 'big') line([...b.r[0], b.r[0][0], b.r[0][1]], 9, 'paver', false); else if (b.k === 'house' && b.d < 300) line([...b.r[0], b.r[0][0], b.r[0][1]], 3, b.look && b.look.m[0] !== '#' && b.r[0][0] < 1000 ? 'slab' : 'gravel', false);
    fill([[353.7, 440.4, 366.1, 446.3, 385.3, 455.4, 380, 468, 372, 473, 357, 459, 344, 448]], 'slab'); // small square with the cross on Rúa do Castrón d'Ouro
    fill([FONTE], 'concrete');
    fill([claraPaving], 'slab'); fill([pavement], 'slab'); // Rúa da Carreira do Conde and the raised edge of the avenue
    fill([[2036, -683, 2054, -679, 2064.5, -675.5, 2075, -668, 2087.7, -656.6, 2097, -649, 2108, -640, 2110, -645, 2090.4, -665, 2091.6, -673.6, 2114, -670, 2124.8, -669, 2166, -665.8, 2166, -671, 2114, -676, 2095, -680, 2076, -683.5, 2050, -690, 2038, -692]], 'slab'); // square and pavement by the chapel of San Lázaro
    for (const k of ['asphalt', 'grass', 'slab', 'flag']) for (const p of PAVED[k]) fill([p], k); // parking bays, tree strip and pavements west of San Lázaro
    for (const [k, p] of aprons(W)) fill([p], k);
    for (const a of W.areas) if (NAME[a.k] && a.k !== 'field' && a.k !== 'wood') fill(a.r, NAME[a.k]);
    const mid = r => { const n = Math.floor(r.p.length / 4) * 2; return oldTown(r.p[n], r.p[n + 1]); }, order = r => /path|track/.test(r.k) ? 0 : /footway|steps|cycleway/.test(r.k) ? 1 : mid(r) ? 2 : /primary|secondary|tertiary/.test(r.k) ? 4 : /sett|cobble|paving|concrete/.test(r.s) ? 2 : 3; // outside the old town the asphalt of a main road runs on across the mouths of paved side streets
    for (const r of W.roads) if (CAR.test(r.k) && !mid(r)) line(r.p, r.w + 4.6, /sett|cobble|paving/.test(r.s) ? 'slab' : 'paver');
    for (const r of W.roads) if (r.n === 'Rúa do Castro' && r.w === 5 && r.p[0] < 271) r.s = 'sett'; else if (r.n === "Rúa do Castrón d'Ouro" && r.k === 'tertiary') r.s = 'sett'; // river cobbles between granite strips in the photographs
    // Paved from wall to wall: roadway, parking bays and pavements between the houses
    for (const r of W.roads) if (r.n === 'Rúa dos Basquiños') line(r.p, 21, 'paver'); else if (r.n === 'Rúa do Espírito Santo') line(r.p, 26, 'slab'); // pavement up to the housefronts in the photographs
    for (const r of W.roads) if (WALLS.test(r.n)) line(r.p, 13, 'slab');
    for (const r of [...W.roads].sort((a, b) => order(a) - order(b))) {
      if (r.s === 'grass') continue; // trodden lines on lawns do not show in the aerial photograph
      const old = mid(r); if (r.n === 'Rúa do Pombal') { pavePombal(r, line); continue; } if (r.n === 'Rúa de San Pedro' || r.n === 'Rúa dos Concheiros') { line(r.p, r.n[7] === 'S' ? 20 : 21, 'slab'); if (r.n[7] === 'S') line(r.p, 5.7, 'concrete'); /* smooth channel stone on both sides of the setts */ line(r.p, r.n[7] === 'S' ? 4.6 : 6, r.n[7] === 'S' ? 'sett' : 'paver'); continue; }
      line(r.p, r.w, old && !CAR.test(r.k) ? surf(r.s, 'slab') === 'sett' ? 'sett' : 'slab' : surf(r.s, /path|track/.test(r.k) ? 'gravel' : /footway|pedestrian|steps/.test(r.k) ? 'paver' : 'asphalt'));
    }
    for (const a of W.areas) if (a.k === 'square') fill(a.r, /Obradoiro/.test(a.n) ? 'flag' : surf(a.s, oldTown(a.r[0][0], a.r[0][1]) ? 'slab' : 'paver'));
    for (const p of GARDENS) fill([p.flat()], 'grass');
    // Rúa do Medio above Travesa de San Pedro: setts also under the parked cars on the north side, up to the houses, with a flush strip of granite between them and the roadway
    for (const r of W.roads) if (r.n === 'Rúa do Medio' && Math.max(...r.p.filter((_, i) => i % 2 === 0)) > 700) { const P = []; for (let i = 0; i < r.p.length; i += 2) if (r.p[i] < 745) P.push([r.p[i], r.p[i + 1]]); const north = d => P.flatMap(([x, z], i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [x + (b[1] - a[1]) / L * d, z - (b[0] - a[0]) / L * d]; }), s = north(1)[1] < P[0][1] ? 1 : -1; line(north(s * 4.3), 4.6, 'sett'); line(north(s * 1.95), .95, 'slab'); }
    concheirosSurface(line, fill); concheirosSulSurface(fill); crossingSurface(line, fill); pavillonSurface(W, line, fill); valinoSurface(line, fill); streetSurface(line, fill); lazaroSurface(line, fill); fontesSurface(line, fill); bonavalSurface(line, fill); caminoSurface(fill); rodasSurface(fill); pargaSurface(fill); muroSurface(fill); atalaiaSurface(fill); roqueSurface(fill); hospitalinoSurface(fill); altoSurface(fill); santaClaraSurface(fill); pastorizaSurface(fill); caetanoSurface(fill); homeSantoSurface(fill); triacastelaSurface(fill); pamplonaSurface(fill); montePostesSurface(fill); boxesSurface(fill); altiboiaSurface(fill); conservatorioSurface(fill); bombeirosSurface(fill); sanFranciscoSurface(fill); sanMartinSurface(fill); rochasSurface(fill); gardenSurface(line, fill); stripSurface(line, fill); vesadaSurface(line, fill); parkSurface(line, fill); muinaSurface(line, fill); aboutSurface(fill); lazaroStreetSurface(fill);
    fill([sanPedroSquare], 'sett'); fill([belvisCobbles], 'sett'); fill([trompasRoad], 'concrete'); fill([trompasPavement], 'slab'); virxeSurface(fill); fonteSurface(fill); odontoloxiaSurface(fill); ruaSanFranciscoSurface(fill); hortaSurface(fill); xelmirezGardenSurface(fill); fill([ensinanzaCorner], 'slab'); line(arzuaPavement, 4.4, 'slab'); line([502, -606, 505, -619, 507.5, -624, 516, -626], 4, 'slab'); line(arzuaRoad, 5.7, 'concrete'); for (const [p, w] of lugoGrass) line(p, w, 'grass');
    viguriArribaSurface(line, fill); calzadaSurface(line, fill); lagartosSurface(line); loureirosSurface(line, fill); tendasSurface(line, fill); cruzSurface(line); campoSurface(fill); schoolSurface(fill); penasSurface(fill); castroSurface(line, fill); estrelaSurface(line, fill); fill([ensinanzaBay], 'asphalt'); fill([ensinanzaWest], 'flag'); casetaSurface(fill); obradoiroSurface(fill);
    cuttingSurface(line, fill); portaSurface(line, fill); templarioSurface(line, fill); hospitalinoCrossing(fill); campinoSurface(fill); esquinaSurface(fill); gozoSurface(line, fill); subidaSurface(line, fill); crossingsSurface(line, fill);
    return jobs;
  }
  // Whether grass grows at a point (2 m map).
  green(x, z) { const i = Math.floor((x - this.W.bounds.x0) / 2), j = Math.floor((z - this.W.bounds.z0) / 2); return i >= 0 && j >= 0 && i < this.maskW && this.mask[j * this.maskW + i] > 0 && !this.W.blocked(x, z) && this.W.way(x, z) > .6; }
  geometry(a, b, step) {
    const W = this.W, T = W.terrain, x0 = W.bounds.x0 + a * TILE, z0 = W.bounds.z0 + b * TILE; let n = TILE / T.step / step, N = n + 1; const P = [], Q = [], I = [], h = (i, j) => W.heights[Math.min(T.nz - 1, Math.max(0, j)) * T.nx + Math.min(T.nx - 1, Math.max(0, i))];
    const cut = step === 1 ? W.cuts.filter(({ b: q }) => q[0] < x0 + TILE && q[2] > x0 && q[1] < z0 + TILE && q[3] > z0) : []; if (cut.length) { const k = Math.max(...cut.map(c => c.fine || 4)), e = T.step / k; n *= k; N = n + 1; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = x0 + i * e, z = z0 + j * e; P.push(i * e, W.bed(x, z), j * e); const v = new THREE.Vector3(W.bed(x - e, z) - W.bed(x + e, z), 2 * e, W.bed(x, z - e) - W.bed(x, z + e)).normalize(); Q.push(v.x, v.y, v.z); } } // a finer mesh where a street has an exact profile
    else for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const g = a * TILE / T.step + i * step, k = b * TILE / T.step + j * step; P.push(i * step * T.step, h(g, k), j * step * T.step); const v = new THREE.Vector3(h(g - 1, k) - h(g + 1, k), 2 * T.step, h(g, k - 1) - h(g, k + 1)).normalize(); Q.push(v.x, v.y, v.z); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * N + i; I.push(k, k + N, k + 1, k + 1, k + N, k + N + 1); }
    const edge = []; for (let i = 0; i <= n; i++) edge.push(i); for (let j = 1; j <= n; j++) edge.push(j * N + n); for (let i = n - 1; i >= 0; i--) edge.push(n * N + i); for (let j = n - 1; j >= 0; j--) edge.push(j * N); const s = P.length / 3; for (const e of edge) { P.push(P[e * 3], P[e * 3 + 1] - 4, P[e * 3 + 2]); Q.push(Q[e * 3], Q[e * 3 + 1], Q[e * 3 + 2]); } for (let i = 0; i < edge.length - 1; i++) I.push(edge[i], edge[i + 1], s + i, edge[i + 1], s + i + 1, s + i);
    // Roadway of bridges over a cut: a grid of its own at the height of `W.ground`, in the same material
    if (cut.length) for (const [ax, az, bx, bz, side] of W.decks || []) if (ax >= x0 && bx <= x0 + TILE && az >= z0 && bz <= z0 + TILE) { const u = Math.ceil(bx - ax), v = Math.ceil(bz - az), o = P.length / 3; for (let j = 0; j <= v; j++) for (let i = 0; i <= u; i++) { const x = ax + (bx - ax) * i / u, [n, m] = side ? side(x) : [az, bz], z = n + (m - n) * j / v; P.push(x - x0, W.ground(Math.min(bx - .01, Math.max(ax + .01, x)), Math.min(m - .01, Math.max(n + .01, z))), z - z0); Q.push(0, 1, 0); } for (let j = 0; j < v; j++) for (let i = 0; i < u; i++) { const k = o + j * (u + 1) + i; I.push(k, k + u + 1, k + 1, k + 1, k + u + 1, k + u + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Q, 3)); g.setIndex(I); g.translate(x0, 0, z0); g.computeBoundingSphere(); return g;
  }
  farMaterial(M, noise) {
    const W = this.W, k = .5, c = document.createElement('canvas'); c.width = W.width * k; c.height = W.depth * k; const x = c.getContext('2d'); x.fillStyle = '#5d6b38'; x.fillRect(0, 0, c.width, c.height); x.setTransform(k, 0, 0, k, -W.bounds.x0 * k, -W.bounds.z0 * k); x.lineJoin = x.lineCap = 'round';
    const col = { '#f00': '#55565a', '#0f0': '#8d8776', '#00f': '#6d6a62' }, two = { '#f00': '#85765c', '#0f0': '#8b8880', '#ff0': '#94928c', '#00f': '#857f6f', '#f0f': '#6f6351', '#0ff': '#5b5b59' };
    const px = { beginPath: () => x.beginPath(), moveTo: (...a) => x.moveTo(...a), lineTo: (...a) => x.lineTo(...a), closePath: () => x.closePath(), set lineWidth(v) { x.lineWidth = v; }, set strokeStyle(v) { this.s = v; }, set fillStyle(v) { this.s = v; } };
    for (const j of this.jobs) { const st = []; const p = Object.create(px); p.stroke = p.fill = () => st.push(p.s); Object.defineProperty(p, 'strokeStyle', { set(v) { p.s = v; } }); Object.defineProperty(p, 'fillStyle', { set(v) { p.s = v; } }); j.a(p); j.e(p); const f = col[st[0]] || two[st[1]] || '#5d6b38'; if (j.rs) { x.fillStyle = f; x.fill('evenodd'); } else { x.strokeStyle = f; x.stroke(); } }
    { const d = x.getImageData(0, 0, c.width, c.height).data, g = this.mask = new Uint8Array(c.width * c.height); for (let i = 0; i < g.length; i++) g[i] = d[i * 4 + 1] - d[i * 4] > 8 ? 1 : 0; this.maskW = c.width; } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; const { N, T } = M.shared;
    return M.shared.make({}, () => { const p = positionWorld.xz, a = texture(t, p.sub(vec2(W.bounds.x0, W.bounds.z0)).div(vec2(W.width, W.depth))).rgb, n = N(p.mul(.013)), green = smoothstep(.0, .05, a.g.sub(a.r)); let c = a.mul(mix(float(.75), float(1.25), n.r)); c = mix(c, c.mul(mix(vec3(.6, .72, .5), vec3(1.25, 1.12, .8), n.g)), green); return { color: c.mul(mix(float(1), float(.6), wet)), rough: float(.95) }; });
  }
  slot(M, noise) {
    const cv = n => { const c = document.createElement('canvas'); c.width = c.height = n; return c; }, a = cv(SIZE), b = cv(SIZE / 2), d = cv(256), tex = (c, near) => { const t = new THREE.CanvasTexture(c); t.flipY = false; t.anisotropy = 8; if (near) { t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; } return t; };
    const s = { a: a.getContext('2d'), b: b.getContext('2d'), d: d.getContext('2d'), ta: tex(a), tb: tex(b), td: tex(d, true) }; s.origin = new THREE.Vector2(); s.mat = this.nearMaterial(M, noise, s); s.mesh = new THREE.Mesh(new THREE.BufferGeometry(), s.mat); s.mesh.receiveShadow = true; s.mesh.visible = false; this.group.add(s.mesh); return s;
  }
  nearMaterial(M, noise, s) {
    const { N, T, grad, courses, rained, make, openSky, street, groundAt } = M.shared, W = this.W;
    return make({}, () => {
      const w = positionWorld.xz, local = w.sub(uniform(s.origin)).div(TILE).clamp(0, 1), jit = N(w.mul(.31)).rg.sub(.5), m1 = texture(s.ta, local), m2 = texture(s.tb, local), ang = texture(s.td, local).r.mul(255 / 255 * Math.PI), big = N(w.mul(.017)), mid = N(w.mul(.11));
      const soft = texture(s.tb, local.add(jit.mul(.011))), far = smoothstep(.006, .05, length(vec2(length(dFdx(w)), length(dFdy(w)))));
      const ca = cos(ang), sa = sin(ang), q = vec2(w.x.mul(ca).add(w.y.mul(sa)), w.y.mul(ca).sub(w.x.mul(sa))), across = mod(q.yx, 512); // positive, because the random numbers need it; slabs lie across the street
      const grain = (p, k) => clamp(dot(grad(T.grain.c, p, w).rgb, vec3(.33)).div(.115), .4, 1.7).mul(k).add(1 - k);
      const slab = courses(across, .62, 1.25, .3), sj = smoothstep(.006, .014, slab.d).oneMinus().mul(mix(float(1), float(.4), far)), sTone = slab.seed.mul(.36).add(.8), slabC = mix(rgb('#7a756b'), rgb('#968f82'), slab.seed2).mul(sTone).mul(grain(w.mul(.6).add(slab.seed.mul(7)), .55)).mul(mix(float(1), float(.5), sj));
      const sett = courses(across, .12, .23, .3), tj = smoothstep(.006, .02, sett.d).oneMinus(), tTone = sett.seed.mul(.34).add(.86), settC = mix(rgb('#646564'), rgb('#878683'), sett.seed2).mul(tTone).mul(mix(float(1), float(.7), tj.mul(mix(float(1), float(.35), far)))).mul(grain(w.mul(.9), .4));
      // Flagstones: irregular polygons, beige, grey and reddish with narrow uneven joints, and on Praza do Obradoiro rough stones of uneven size laid more or less in rows, grey, brown and pinkish
      const square = step(abs(w.x.add(18)), 64).mul(step(abs(w.y), 130)), bent = w.add(N(w.mul(.012).add(.37)).rg.sub(.5).mul(2.6)).add(N(w.mul(.06)).ba.sub(.5).mul(.5)).add(N(w.mul(.24)).rg.sub(.5).mul(.14)), rough0 = courses(mod(bent, 512), .31, .46, .62);
      // rows only in the north-east field of the square, polygons in the others
      const rows = step(w.y.mul(.22).sub(14), w.x).mul(step(w.y, N(w.mul(.03)).r.mul(8).sub(4))), stones = polygons(mix(w.mul(2.9).add(N(w.mul(.21)).rg.sub(.5).mul(.9)).add(N(w.mul(.9)).ba.sub(.5).mul(.3)), w.add(N(w.mul(.05)).rg.sub(.5).mul(1.2)).mul(vec2(2.4, 3.1)), square)), fjA = smoothstep(mix(float(.004), float(.02), square), mix(mix(float(.03), float(.075), N(w.mul(.5)).b), float(.055), square), stones.d).oneMinus(), fjB = smoothstep(.006, .022, rough0.d).oneMinus(), fj = mix(fjA, fjB, square.mul(rows)).mul(mix(float(1), float(.4), far)), cellTone = stones.seed;
      const stoneC = mix(mix(rgb('#716c64'), rgb('#8f8678'), rough0.seed), rgb('#7d6c62'), step(.7, rough0.seed2).mul(.6)).mul(rough0.seed2.mul(.3).add(.84)), polyC = mix(mix(rgb('#716c64'), rgb('#8f8678'), stones.seed), rgb('#7d6c62'), step(.7, stones.seed2).mul(.6)).mul(stones.seed2.mul(.3).add(.84)), wildC = mix(mix(rgb('#757067'), rgb('#94897a'), cellTone), mix(rgb('#8f7d66'), rgb('#6e6f6d'), step(.86, stones.seed2)), step(.72, stones.seed2).mul(.7)).mul(stones.seed2.mul(7).fract().mul(.26).add(.86)), flagC = mix(wildC, mix(polyC, stoneC, rows), square).mul(grain(w.mul(.5), .6)).mul(mid.r.mul(.4).add(.8)).mul(mix(float(1), mix(float(.52), float(.42), square), fj));
      const pav = courses(q, .3, .3, 0), pj = smoothstep(.003, .009, pav.d).oneMinus().mul(mix(float(1), float(.3), far)), pavC = rgb('#7d7c79').mul(pav.seed.mul(.14).add(.92)).mul(grain(w.mul(.8), .4)).mul(mix(float(1), float(.5), pj));
      const pour = courses(q, 4.6, 6, .5), oj = smoothstep(.008, .02, pour.d).oneMinus().mul(mix(float(1), float(.4), far)), pourC = rgb('#83827e').mul(pour.seed.mul(.12).add(.94)).mul(grain(w.mul(.45), .5)).mul(mix(float(1), float(.6), oj));
      const tx = (S, k) => tex(S.c, w.mul(k)).rgb, tn = (S, k) => tex(S.n, w.mul(k));
      const asC = tx(T.asphalt, .28).mul(vec3(.6, .6, .62)).mul(big.g.mul(.4).add(.8)), grC = mix(tx(T.path, .33).mul(1.7), tx(T.gravel, .5).mul(vec3(.95, .84, .66)), .55), dry = N(w.mul(.006)).b, lush = mix(vec3(.19, .38, .17), vec3(.3, .47, .24), mid.g.mul(.5).add(dry.mul(.5))), gsC = tx(T.grass, .4).mul(lush).mul(1.8).mul(big.r.mul(.6).add(.7));
      // Concrete with its small stones laid bare, and brown surfacing: flagstones with paving or with gravel in the second map
      const pebble = mod(floor(w.add(jit.mul(.05)).mul(42)), 4096), stone = hash(pebble.x.add(pebble.y.mul(4096))), chips = grain(w.mul(.47), .55).mul(mix(stone.mul(.5).add(.72), float(.99), far)), light = step(.86, stone).mul(far.oneMinus()).mul(.35).add(1), chipC = rgb('#454645').mul(chips).mul(light), resinC = rgb('#776a57').mul(chips);
      const edge = v => smoothstep(.42, .58, v), wAs = edge(m1.r), wSl = edge(m1.g), wSe = edge(m1.b), wGr = smoothstep(.3, .7, soft.r.add(mid.b.sub(.5).mul(.5))), wPa = edge(m2.g), wCo = edge(m2.r), wFl = edge(m2.b);
      const pick = (g, a) => mix(mix(mix(mix(mix(mix(g, a.gr, wGr), a.pa, wPa), a.fl, wFl), a.as, wAs), a.sl, wSl), a.se, wSe);
      const paved = smoothstep(.45, .85, m1.r.add(m1.g).add(m1.b).add(m2.r).add(m2.g).add(m2.b)); let c = pick(mix(gsC, slabC, paved), { gr: grC, pa: mix(pavC, pourC, wCo), fl: mix(mix(flagC, resinC, wCo), chipC, wPa), as: asC, sl: slabC, se: settC }); const n2 = (S, k) => tn(S, k).xy.mul(2).sub(1), fine = grad(T.moss.n, w.mul(.5).add(slab.seed.mul(3)), w).xy.mul(2).sub(1);
      const be = v => smoothstep(.034, .008, v), rot = (a, b) => vec2(b.mul(ca).sub(a.mul(sa)), b.mul(sa).add(a.mul(ca))), sN = rot(be(slab.left).sub(be(slab.right)).mul(-.5), be(slab.dn).sub(be(slab.upD)).mul(-.5)).add(fine.mul(.22)), eN = rot(smoothstep(.045, .0, sett.left).sub(smoothstep(.045, 0, sett.right)).mul(-1), smoothstep(.04, 0, sett.dn).sub(smoothstep(.04, 0, sett.upD)).mul(-1)).add(fine.mul(.2));
      const hard = max(max(wAs, wSl), max(wSe, max(wPa, wFl))), nn = pick(n2(T.grass, .4).mul(.8), { gr: n2(T.path, .33), pa: fine.mul(.16), fl: fine.mul(.6).add(vec2(be(rough0.left).sub(be(rough0.right)), be(rough0.dn).sub(be(rough0.upD))).mul(-.45).mul(square)), as: n2(T.asphalt, .28).mul(.6), sl: sN, se: eN }).mul(far.oneMinus().mul(.9).add(.1));
      const joints = max(max(sj.mul(wSl), tj.mul(wSe)), fj.mul(wFl).mul(max(wCo, wPa).oneMinus())), moss = joints.mul(smoothstep(.5, .75, big.b)); c = mix(c, rgb('#39431f'), moss.mul(.6)); c = c.mul(mix(float(1), mid.b.mul(.5).add(.72), hard));
      // Rain collects in the low parts of the paving.
      const pool = smoothstep(.5, .6, big.a.mul(.6).add(mid.a.mul(.4))).mul(hard).mul(wet).mul(smoothstep(.985, .998, normalWorldGeometry.y)).mul(wSe.mul(.6).oneMinus()), r0 = pick(float(.96), { gr: float(.95), pa: float(.8), fl: float(.74), as: float(.88), sl: mix(float(.4), float(.7), mid.g).sub(slab.seed.mul(.1)).add(sj.mul(.3)), se: float(.66) }), damp = wet.mul(mix(float(.45), float(1), hard));
      c = c.mul(mix(float(1), float(.5), damp)).mul(mix(float(1), float(.72), pool)); const rough = mix(mix(r0, r0.mul(.42), damp), float(.03), pool), g = normalWorldGeometry, flat = pool.oneMinus();
      const drops = rings(w, clock).mul(pool).mul(far.oneMinus()).mul(.16), N1 = normalize(vec3(g.x.sub(nn.x.mul(flat)).add(drops.x), g.y, g.z.sub(nn.y.mul(flat)).add(drops.y)));
      // The houses are reflected in standing water, and more faintly in wet stone; dry paving does not look for them
      // Wet stone scatters what it reflects: each pixel looks in a slightly different direction in every frame, and the averaging over frames makes a blur of it
      const turn = float(frameId.mod(61)), seed = floor(screenCoordinate.x).add(floor(screenCoordinate.y).mul(4099)), spin = hash(seed.add(turn.mul(7919))).mul(Math.PI * 2), reach = sqrt(fract(interleavedGradientNoise(screenCoordinate.xy).add(turn.mul(.618034)))).mul(flat.mul(.045).add(.004)), scatter = vec2(cos(spin), sin(spin)).mul(reach);
      const wetness = max(pool, damp.mul(hard).mul(mix(float(.75), float(.3), wSe))).toVar(), M1 = normalize(vec3(g.x.sub(nn.x.mul(flat).mul(.22)).add(drops.x).add(scatter.x), g.y, g.z.sub(nn.y.mul(flat).mul(.22)).add(drops.y).add(scatter.y))), seen = Fn(() => { const o = vec4(0).toVar(); If(wetness.greaterThan(.02), () => { o.assign(street.mirror(M1, groundAt, lamps, .17)); }); return o; })().toVar();
      return { color: c, rough, normal: transformNormalToView(N1), ao: openSky.mul(mix(float(1), float(.6), joints)), shut: mix(float(1), float(.6), joints), seen, shine: fresnel(M1, .045).mul(wetness).mul(1.5).min(1), hide: wetness };
    });
  }
  paint(s, a, b) {
    const x0 = this.W.bounds.x0 + a * TILE, z0 = this.W.bounds.z0 + b * TILE;
    for (const [c, n, bg] of [[s.a, SIZE, '#000'], [s.b, SIZE / 2, '#000'], [s.d, 256, '#000']]) { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = bg; c.fillRect(0, 0, n, n); const k = n / TILE; c.setTransform(k, 0, 0, k, -x0 * k, -z0 * k); c.lineJoin = c.lineCap = 'round'; }
    for (const j of this.index.get(a + ',' + b) || []) { j.a(s.a); j.a(s.b); s.b.globalCompositeOperation = 'source-over'; j.e(s.b); if (j.d) j.d(s.d); }
    s.ta.needsUpdate = s.tb.needsUpdate = s.td.needsUpdate = true; s.mesh.geometry.dispose(); s.mesh.geometry = this.geometry(a, b, 1); s.origin.set(this.W.bounds.x0 + a * TILE, this.W.bounds.z0 + b * TILE);
  }
  update(x, z, all = false) {
    const a = Math.floor((x - this.W.bounds.x0) / TILE), b = Math.floor((z - this.W.bounds.z0) / TILE);
    if (a !== this.a || b !== this.b) { this.a = a; this.b = b; for (const [k, s] of this.tiles) { const [i, j] = k.split(',').map(Number); if (Math.abs(i - a) > NEAR || Math.abs(j - b) > NEAR) { this.tiles.delete(k); s.mesh.visible = false; this.far.get(k).visible = true; this.pool.push(s); } } this.queue = []; for (let i = -NEAR; i <= NEAR; i++) for (let j = -NEAR; j <= NEAR; j++) { const k = (a + i) + ',' + (b + j); if (this.far.has(k) && !this.tiles.has(k)) this.queue.push([a + i, b + j, Math.hypot(i, j)]); } this.queue.sort((p, q) => p[2] - q[2]); }
    do { const t = this.queue.shift(); if (!t) return; const s = this.pool.pop(), k = t[0] + ',' + t[1]; this.paint(s, t[0], t[1]); s.mesh.visible = true; this.far.get(k).visible = false; this.tiles.set(k, s); } while (all);
  }
}
