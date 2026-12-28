#!/usr/bin/env python3
"""Builds public/city.json from the 1:500 base map of the Concello de Santiago de Compostela.

    unzip -n data/carto/EdiPobCons.zip '*500.*' -d data/raw/city
    unzip -n data/carto/MobiUrbano.zip '*500.*' -d data/raw/city
    unzip -n data/carto/RedTransportes.zip '*500.*' -d data/raw/city
    unzip -n data/carto/Caminos_Santiago_trazados.zip -d data/raw/city   (rename its .shp and .dbf to cam.shp and cam.dbf)
    python3 scripts/build-city.py data/raw/city

Keeps what stands within 60 m of the route or in the old town, in metres from Praza do Obradoiro (x east, z south):
  eaves   measured height of the eaves above the base of each building of world.json, by OpenStreetMap number
  lamp, wall (lamps on house fronts), bollard, bin, pit (tree pits), round (sewer covers), cover (square covers): [x, z]
  bench   [x, z, angle, length]
  paint   lines painted on the roads: [x, z, x, z, ...]; the first point is repeated at the end of a closed shape
  zebra   the stripes of the zebra crossings, as closed shapes
  steps   flights of outdoor steps, from the lowest: the front edge of each step as [x, z, x, z, height above the lowest]
  mure, rail   garden walls and railings that OpenStreetMap lacks: [height, x, z, x, z, ...]
  ways    where the city's outline of the French Way leaves the route of world.json: [metres where it leaves, metres where it returns, [[x, z], ...]]
  chimney, skylight   by building: [x, z, height above the eaves, long side, short side, angle of the long side]
"""
import array, collections, heapq, json, math, mmap, os, statistics, struct, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1]
WORLD = json.load(open(ROOT + '/public/world.json'))
K = 111320 * math.cos(math.radians(42.8806))
CELL, REACH = 20, 3
LEAVES = [(1652, 2436), (3660, 4032)]  # metres along the route between which the city's outline takes other streets

def lonlat(E, N):
    """ETRS89 / UTM zone 29N to degrees."""
    a = 6378137.0; f = 1 / 298.257222101; e2 = f * (2 - f); k0 = .9996; ep = e2 / (1 - e2)
    mu = N / k0 / (a * (1 - e2 / 4 - 3 * e2**2 / 64 - 5 * e2**3 / 256)); e1 = (1 - math.sqrt(1 - e2)) / (1 + math.sqrt(1 - e2))
    p = mu + (3 * e1 / 2 - 27 * e1**3 / 32) * math.sin(2 * mu) + (21 * e1**2 / 16 - 55 * e1**4 / 32) * math.sin(4 * mu) + 151 * e1**3 / 96 * math.sin(6 * mu) + 1097 * e1**4 / 512 * math.sin(8 * mu)
    C = ep * math.cos(p)**2; T = math.tan(p)**2; s = 1 - e2 * math.sin(p)**2; n = a / math.sqrt(s); r = a * (1 - e2) / s**1.5; D = (E - 500000) / (n * k0)
    lat = p - n * math.tan(p) / r * (D * D / 2 - (5 + 3 * T + 10 * C - 4 * C * C - 9 * ep) * D**4 / 24 + (61 + 90 * T + 298 * C + 45 * T * T - 252 * ep - 3 * C * C) * D**6 / 720)
    lon = (D - (1 + 2 * T + C) * D**3 / 6 + (5 - 2 * C + 28 * T - 3 * C * C + 8 * ep + 24 * T * T) * D**5 / 120) / math.cos(p)
    return math.degrees(lon) - 9, math.degrees(lat)

def local(E, N):
    lon, lat = lonlat(E, N)
    return round((lon + 8.5456) * K, 2), round((42.8806 - lat) * 111100, 2)

# The city's outline of the French Way, and the streets of the map followed inside it where it leaves the route
def outline():
    path = next(os.path.join(d, f) for d, _, fs in os.walk(SRC) for f in fs if f == 'cam.shp'); B = open(path, 'rb').read(); D = open(path[:-3] + 'dbf', 'rb').read()
    head, size = struct.unpack('<HH', D[8:12]); p = 100; k = 0
    while p < len(B):
        n = struct.unpack('>i', B[p + 4:p + 8])[0] * 2; q = p + 8
        if b'FRANCES' in D[head + k * size:head + (k + 1) * size]:
            m, c = struct.unpack('<2i', B[q + 36:q + 44]); at = list(struct.unpack(f'<{m}i', B[q + 44:q + 44 + 4 * m])) + [c]; v = struct.unpack(f'<{2 * c}d', B[q + 44 + 4 * m:q + 44 + 4 * m + 16 * c]); pts = [local(v[i], v[i + 1]) for i in range(0, 2 * c, 2)]
            return [pts[a:b] for a, b in zip(at, at[1:])]
        p = q + n; k += 1
EDGES = collections.defaultdict(list)  # sides of the outline by 10 m bands of z
for r in outline():
    for a, b in zip(r, r[1:]):
        for v in range(int(min(a[1], b[1]) // 10), int(max(a[1], b[1]) // 10) + 1): EDGES[v].append((a, b))
def within(x, z):
    return sum((a[1] > z) != (b[1] > z) and x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0] for a, b in EDGES[int(z // 10)]) % 2 == 1
def follow(leave, back_at):
    start, end = at(leave), at(back_at); box = [min(start[0], end[0]) - 60, max(start[0], end[0]) + 60, min(start[1], end[1]) - 60, max(start[1], end[1]) + 260]; links = collections.defaultdict(list)
    for r in WORLD['roads']:
        p = r['p']
        for i in range(2, len(p), 2):
            a, b = (p[i - 2], p[i - 1]), (p[i], p[i + 1])
            if not (box[0] < a[0] < box[1] and box[2] < a[1] < box[3]): continue
            n = max(1, round(math.dist(a, b) / 8)); cost = sum(1 if within(a[0] + (b[0] - a[0]) * (t + .5) / n, a[1] + (b[1] - a[1]) * (t + .5) / n) else 5 for t in range(n)) / n * math.dist(a, b) + .01
            links[a].append((b, cost)); links[b].append((a, cost))
    names = list(links)
    for i, a in enumerate(names):  # paths that end a few metres from another street
        for b in names[i + 1:]:
            if abs(a[0] - b[0]) < 12 and math.dist(a, b) < 12: links[a].append((b, math.dist(a, b) * 2 + 2)); links[b].append((a, math.dist(a, b) * 2 + 2))
    on = [(q, n) for q in WORLD['route'] for n in names if abs(q[0] - n[0]) < .3 and abs(q[1] - n[1]) < .3]; (p, s), (q, e) = (min(on, key=lambda o: abs(o[0][2] - m)) for m in (leave, back_at)); best = {s: 0}; back = {}; todo = [(0, s)]
    while todo:
        c, n = heapq.heappop(todo)
        if n == e: break
        for m, w in links[n]:
            if c + w < best.get(m, 9e9): best[m] = c + w; back[m] = n; heapq.heappush(todo, (c + w, m))
    line = [e]
    while line[-1] != s: line.append(back[line[-1]])
    return [p[2], q[2], smooth(line[::-1])]
def smooth(l):
    """Drops corners that lie within 1.5 m of the straight line between their neighbours."""
    if len(l) < 3: return l
    a, b = l[0], l[-1]; L = math.dist(a, b) or 1; d, i = max((abs((q[0] - a[0]) * (b[1] - a[1]) - (q[1] - a[1]) * (b[0] - a[0])) / L, i) for i, q in enumerate(l[1:-1], 1))
    return [a, b] if d < 1.5 else smooth(l[:i + 1])[:-1] + smooth(l[i:])
def at(s):
    for a, b in zip(WORLD['route'], WORLD['route'][1:]):
        if b[2] >= s: t = (s - a[2]) / (b[2] - a[2]); return a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t
WAYS = [follow(a, b) for a, b in LEAVES]

cells = set()
for a, b in [q for line in (WORLD['route'], *(w[2] for w in WAYS)) for q in zip(line, line[1:])]:
    n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) // 10))
    for i in range(n + 1):
        cx, cz = int((a[0] + (b[0] - a[0]) * i / n) // CELL), int((a[1] + (b[1] - a[1]) * i / n) // CELL)
        cells.update((cx + u, cz + v) for u in range(-REACH, REACH + 1) for v in range(-REACH, REACH + 1))
# The old town, the same outline as in src/world/ground.js
OLD = [(-250, -20), (-70, -300), (60, -420), (250, -330), (330, -260), (440, -165), (455, -60), (420, 60), (360, 210), (270, 300), (120, 380), (-40, 380), (-110, 250), (-170, 120)]
def in_old(x, z): return sum((a[1] > z) != (b[1] > z) and x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0] for a, b in zip(OLD, OLD[1:] + OLD[:1])) % 2 == 1
cells.update((u, v) for u in range(-13, 24) for v in range(-22, 20) if in_old((u + .5) * CELL, (v + .5) * CELL))
near = lambda q: (int(q[0] // CELL), int(q[1] // CELL)) in cells

# The reach of the route as a box in UTM metres, for passing over features far from it
O = [537000.0, 4747500.0]
for _ in range(6): x, z = local(*O); O = [O[0] - x, O[1] + z]
X0, X1, Z0, Z1 = (f(c[i] for c in cells) * CELL + d for i, f, d in ((0, min, -120), (0, max, 140), (1, min, -120), (1, max, 140)))
def near_box(E0, N0, E1, N1): return E0 - O[0] < X1 and E1 - O[0] > X0 and O[1] - N1 < Z1 and O[1] - N0 > Z0

def layer(name, wanted):
    """Features of a shapefile whose DESCRIPCIO is wanted: (description, points, heights)."""
    path = next(os.path.join(d, f) for d, _, fs in os.walk(SRC) for f in fs if f == name + '.shp')
    files = [open(p, 'rb') for p in (path, path[:-3] + 'dbf')]
    B, D = (mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ) for f in files)
    _, head, size = struct.unpack('<IHH', D[4:12]); at = 1; field = None
    for i in range(32, head - 1, 32):
        if D[i] == 13: break
        if D[i:i + 11].split(b'\0')[0] == b'DESCRIPCIO': field = (at, D[i + 16])
        at += D[i + 16]
    p = 100; k = 0
    while p < len(B):
        size_b = struct.unpack('>i', B[p + 4:p + 8])[0] * 2; q = p + 8; t = struct.unpack('<i', B[q:q + 4])[0]
        o = head + k * size + field[0]; p = q + size_b; k += 1
        if t in (3, 5, 13, 15) and not near_box(*struct.unpack('<4d', B[q + 4:q + 36])): continue
        what = D[o:o + field[1]].decode('utf8', 'ignore').strip()
        if what not in wanted: continue
        if t in (1, 11, 21):
            w = local(*struct.unpack('<2d', B[q + 4:q + 20]))
            if near(w): yield what, [w], list(struct.unpack('<d', B[q + 20:q + 28])) if t == 11 else []
        elif t in (3, 5, 13, 15):
            parts, n = struct.unpack('<2i', B[q + 36:q + 44]); c = q + 44 + 4 * parts; v = struct.unpack(f'<{2 * n}d', B[c:c + 16 * n])
            if not n or not near(local(v[0], v[1])): continue
            pts = [local(v[i], v[i + 1]) for i in range(0, 2 * n, 2)]; c += 16 * n + 16
            yield what, pts, list(struct.unpack(f'<{n}d', B[c:c + 8 * n])) if t in (13, 15) else []

out = collections.defaultdict(list)
KIND = {'Farola': 'lamp', 'Farola múltiple': 'lamp', 'Farola adosada en fachada': 'wall', 'Bolardo': 'bollard', 'Pivote': 'bollard', 'Papelera': 'bin', 'Alcorque': 'pit',
        'Registro saneamiento': 'round', 'Registro alcant. con sumid.': 'round', 'Registro abastecimiento': 'cover', 'Registro red eléctrica': 'cover', 'Registro comunicaciones': 'cover', 'Registro conducción de gas': 'cover'}
for what, pts, _ in layer('MobiUrbano_pun500', KIND):
    out[KIND[what]].append(list(pts[0]))
for what, pts, _ in layer('MobiUrbano_pol500', {'Alcorque lineal', 'Banco, asiento (múltiple)'}):
    ring = pts[:-1] if pts[0] == pts[-1] else pts; x = sum(q[0] for q in ring) / len(ring); z = sum(q[1] for q in ring) / len(ring)
    if what.startswith('Alcorque'): out['pit'].append([round(x, 2), round(z, 2)]); continue
    a, b = max(zip(pts, pts[1:]), key=lambda s: math.dist(*s)); out['bench'].append([round(x, 2), round(z, 2), round(math.atan2(-(b[1] - a[1]), b[0] - a[0]), 3), round(math.dist(a, b), 2)])

# Height of the eaves: the front and eaves lines lying on the outline of a building, weighted by length
def gap(r, x, z):
    m = 9e9
    for i in range(0, len(r), 2):
        ax, az = r[i - 2], r[i - 1]; dx, dz = r[i] - ax, r[i + 1] - az; t = max(0, min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz or 1))); m = min(m, math.hypot(ax + dx * t - x, az + dz * t - z))
    return m
grid = collections.defaultdict(set)
for i, b in enumerate(WORLD['buildings']):
    r = b['r'][0]
    for u in range(int((min(r[::2]) - 1) // CELL), int((max(r[::2]) + 1) // CELL) + 1):
        for v in range(int((min(r[1::2]) - 1) // CELL), int((max(r[1::2]) + 1) // CELL) + 1): grid[u, v].add(i)
seen = collections.defaultdict(list)
for what, pts, hs in layer('EdiPobCons_lin500', {'L. de fachada en edificio', 'Línea de alero'}):
    for a, b, h, g in zip(pts, pts[1:], hs, hs[1:]):
        L = math.dist(a, b); x, z = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        if L < 1: continue
        for i in grid.get((int(x // CELL), int(z // CELL)), ()):
            B = WORLD['buildings'][i]; y = (h + g) / 2 - B['y']
            if 2 < y < 45 and gap(B['r'][0], x, z) < .7: seen[i].append((y, L, x, z))
route = WORLD['route']
def off(x, z): return min((math.hypot(q[0] - x, q[1] - z) for u in (-1, 0, 1) for v in (-1, 0, 1) for q in close.get((int(x // 80) + u, int(z // 80) + v), ())), default=99)
dense = [(a[0] + (b[0] - a[0]) * i / 20, a[1] + (b[1] - a[1]) * i / 20) for line in (route, *(w[2] for w in WAYS)) for a, b in zip(line, line[1:]) for i in range(20)]
close = collections.defaultdict(list)
for q in dense: close[int(q[0] // 80), int(q[1] // 80)].append(q)
eaves = {}
for i, s in seen.items():
    s = [(y, L, off(x, z)) for y, L, x, z in s]; m = min(q[2] for q in s); s = sorted(q for q in s if q[2] < m + 3); half = sum(q[1] for q in s) / 2; run = 0
    for y, L, _ in s:
        run += L
        if run >= half: eaves[WORLD['buildings'][i]['id']] = round(y, 1); break
out['eaves'] = eaves; out['ways'] = WAYS

# Road markings
for what, pts, _ in layer('RedTransporte_lin500', {'Señaliz. Horizo. de tráfico', 'Paso Cebra', 'Pintura de vial longitudinal', 'Línea de aparcamiento'}):
    line = [q for i, q in enumerate(pts) if not i or math.dist(q, pts[i - 1]) > .02]
    if len(line) > 1: out['zebra' if what == 'Paso Cebra' and len(line) > 3 else 'paint'].append([round(v, 2) for q in line for v in q])

def inside(r, x, z):
    k = False
    for i in range(0, len(r), 2):
        ax, az, bx, bz = r[i - 2], r[i - 1], r[i], r[i + 1]
        if (az > z) != (bz > z) and x < (bx - ax) * (z - az) / (bz - az) + ax: k = not k
    return k

# Flights of steps: each front edge is joined to the next one up, a tread away and parallel to it
def beside(q, w):
    """Distance from a point to the segment w."""
    dx, dz = w[2] - w[0], w[3] - w[1]; t = max(0, min(1, ((q[0] - w[0]) * dx + (q[1] - w[1]) * dz) / (dx * dx + dz * dz or 1))); return math.hypot(w[0] + dx * t - q[0], w[1] + dz * t - q[1])
class Near:
    """Segments by cell of 8 m."""
    def __init__(self): self.g = collections.defaultdict(list)
    def add(self, w, tag=None):
        n = int(math.dist(w[:2], w[2:4]) // 4) + 1
        for k in {(int((w[0] + (w[2] - w[0]) * i / n) // 8), int((w[1] + (w[3] - w[1]) * i / n) // 8)) for i in range(n + 1)}: self.g[k].append((w, tag))
    def gap(self, q): return min((beside(q, w) for u in (-1, 0, 1) for v in (-1, 0, 1) for w, _ in self.g.get((int(q[0] // 8) + u, int(q[1] // 8) + v), ())), default=9)
walked, outlines, mapped = Near(), Near(), Near()
for line in (route, *(w[2] for w in WAYS)):
    for a, b in zip(line, line[1:]): walked.add([a[0], a[1], b[0], b[1]])
for b in WORLD['buildings']:
    for r in b['r']:
        for i in range(0, len(r), 2): outlines.add([r[i - 2], r[i - 1], r[i], r[i + 1]])
for b in WORLD['barriers']:
    for i in range(2, len(b['p']), 2): mapped.add(b['p'][i - 2:i + 2])
indoors = lambda q: any(inside(WORLD['buildings'][i]['r'][0], *q) for i in grid.get((int(q[0] // CELL), int(q[1] // CELL)), ()))
edges = []
for what, pts, hs in layer('EdiPobCons_lin500', {'Peldaño de escaleras'}):
    a, b = pts[0], pts[-1]; m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    if math.dist(a, b) > .7 and hs and m[0] > 185 and walked.gap(m) > 1.6 and not indoors(m): edges.append((a, b, m, sum(hs) / len(hs)))
up = {}; below = set(); at_cell = collections.defaultdict(list)
for i, e in enumerate(edges): at_cell[int(e[2][0]), int(e[2][1])].append(i)
for i, (a, b, m, h) in enumerate(edges):
    best = None; L = math.dist(a, b)
    for u in range(-2, 3):
        for v in range(-2, 3):
            for j in at_cell.get((int(m[0]) + u, int(m[1]) + v), ()):
                c, d, n, k = edges[j]; D = math.dist(m, n)
                if j != i and .04 < k - h < .28 and .15 < D < .9 and abs((b[0] - a[0]) * (d[0] - c[0]) + (b[1] - a[1]) * (d[1] - c[1])) > .92 * L * math.dist(c, d) and (best is None or D < best[0]): best = (D, j)
    if best and best[1] not in below: up[i] = best[1]; below.add(best[1])
for i in range(len(edges)):
    if i in below or i not in up: continue
    chain = [i]
    while chain[-1] in up and len(chain) < 80: chain.append(up[chain[-1]])
    if len(chain) >= 3: out['steps'].append([[*edges[j][0], *edges[j][1], round(edges[j][3] - edges[i][3], 2)] for j in chain])

# Garden walls and railings with no wall of OpenStreetMap beside them, away from house fronts
T = WORLD['terrain']; ground = array.array('h', open(ROOT + '/public/terrain.bin', 'rb').read())
def level(x, z): return ground[round((z - WORLD['bounds']['z0']) / T['step']) * T['nx'] + round((x - WORLD['bounds']['x0']) / T['step'])] / 100 + T['zero']
for what, pts, hs in layer('EdiPobCons_lin500', {'Muro', 'Barandilla', 'Línea de balaustrada (superf)'}):
    run = []; wall = what == 'Muro'; fine = []; tops = []
    for (a, h), (b, g) in zip(zip(pts, hs), list(zip(pts, hs))[1:]):  # pieces of at most 3 m
        n = max(1, math.ceil(math.dist(a, b) / 3))
        for i in range(n): fine.append((round(a[0] + (b[0] - a[0]) * i / n, 2), round(a[1] + (b[1] - a[1]) * i / n, 2))); tops.append(h + (g - h) * i / n)
    pts, hs = fine + [pts[-1]], tops + [hs[-1]]
    for (a, h), (b, g) in zip(zip(pts, hs), list(zip(pts, hs))[1:]):
        m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        free = m[0] > 185 and min(walked.gap(q) for q in (a, m, b)) > 1.8 and outlines.gap(m) > .8 and mapped.gap(m) > (2 if wall else 1) and not indoors(m)
        if free: run += [] if run else [*a]; run += [*b]
        if run and (not free or b is pts[-1]):
            tall = statistics.median(hs) - statistics.median(level(run[i], run[i + 1]) for i in range(0, len(run), 2))
            if sum(math.dist(run[i - 2:i], run[i:i + 2]) for i in range(2, len(run), 2)) > 1.5 and (not wall or .3 < tall < 4): out['mure' if wall else 'rail'].append([round(min(2.4, tall), 1) if wall else 1, *run])
            run = []

# Chimneys and skylights, on the building under them
roofs = {'chimney': collections.defaultdict(list), 'skylight': collections.defaultdict(list)}
def on_roof(kind, x, z, y, long, short, angle):
    for i in grid.get((int(x // CELL), int(z // CELL)), ()):
        b = WORLD['buildings'][i]
        if b['id'] in eaves and inside(b['r'][0], x, z):
            l = roofs[kind][b['id']]
            if not any(math.hypot(q[0] - x, q[1] - z) < .5 for q in l): l.append([round(x, 2), round(z, 2), round(y - b['y'] - eaves[b['id']], 1), round(long, 2), round(short, 2), round(angle, 2)])
            return
for what, pts, hs in layer('EdiPobCons_pol500', {'Chimenea', 'Lucernario'}):
    ring = pts[:-1]; e = sorted(((math.dist(a, b), math.atan2(b[1] - a[1], b[0] - a[0])) for a, b in zip(pts, pts[1:])), reverse=True)
    x, z = sum(q[0] for q in ring) / len(ring), sum(q[1] for q in ring) / len(ring); area = abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(pts, pts[1:]))) / 2
    if e[0][0] > .2: on_roof('chimney' if what == 'Chimenea' else 'skylight', x, z, max(hs), e[0][0], max(.25, area / e[0][0]), e[0][1])
for name, size in (('Chimenea (simb)', (.6, .5)), ('Lucernario puntual', (.8, .6))):
    for what, pts, hs in layer('EdiPobCons_pun500', {name}):
        if hs: on_roof('chimney' if name[0] == 'C' else 'skylight', *pts[0], hs[0], *size, 0)
out.update(roofs)
for k in ('lamp', 'wall', 'bollard', 'bin', 'pit', 'round', 'cover'):
    kept = []
    for q in sorted(out[k]):
        if not any(abs(q[0] - w[0]) < .6 and abs(q[1] - w[1]) < .6 for w in kept[-40:]): kept.append(q)
    out[k] = kept
json.dump(out, open(ROOT + '/public/city.json', 'w'), separators=(',', ':'))
print({k: len(v) for k, v in out.items()}, os.path.getsize(ROOT + '/public/city.json'), 'bytes')
