#!/usr/bin/env python3
"""Builds public/city.json from the 1:500 base map of the Concello de Santiago de Compostela.

    unzip -n data/carto/EdiPobCons.zip '*500.*' -d data/raw/city
    unzip -n data/carto/MobiUrbano.zip '*500.*' -d data/raw/city
    python3 scripts/build-city.py data/raw/city

Keeps what stands within 60 m of the route, in metres from Praza do Obradoiro (x east, z south):
  eaves   measured height of the eaves above the base of each building of world.json, by OpenStreetMap number
  lamp, wall (lamps on house fronts), bollard, bin, pit (tree pits), round (sewer covers), cover (square covers): [x, z]
  bench   [x, z, angle, length]
"""
import collections, json, math, mmap, os, statistics, struct, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1]
WORLD = json.load(open(ROOT + '/public/world.json'))
K = 111320 * math.cos(math.radians(42.8806))
CELL, REACH = 20, 3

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

cells = set()
for a, b in zip(WORLD['route'], WORLD['route'][1:]):
    n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) // 10))
    for i in range(n + 1):
        cx, cz = int((a[0] + (b[0] - a[0]) * i / n) // CELL), int((a[1] + (b[1] - a[1]) * i / n) // CELL)
        cells.update((cx + u, cz + v) for u in range(-REACH, REACH + 1) for v in range(-REACH, REACH + 1))
near = lambda q: (int(q[0] // CELL), int(q[1] // CELL)) in cells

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
        o = head + k * size + field[0]; what = D[o:o + field[1]].decode('utf8', 'ignore').strip(); p = q + size_b; k += 1
        if what not in wanted: continue
        if t in (1, 11, 21):
            w = local(*struct.unpack('<2d', B[q + 4:q + 20]))
            if near(w): yield what, [w], []
        elif t in (3, 5, 13, 15):
            parts, n = struct.unpack('<2i', B[q + 36:q + 44]); c = q + 44 + 4 * parts; v = struct.unpack(f'<{2 * n}d', B[c:c + 16 * n])
            if not near(local(v[0], v[1])): continue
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
def off(x, z): return min(math.hypot(q[0] - x, q[1] - z) for q in dense)
dense = [(a[0] + (b[0] - a[0]) * i / 20, a[1] + (b[1] - a[1]) * i / 20) for a, b in zip(route, route[1:]) for i in range(20)]
eaves = {}
for i, s in seen.items():
    s = [(y, L, off(x, z)) for y, L, x, z in s]; m = min(q[2] for q in s); s = sorted(q for q in s if q[2] < m + 3); half = sum(q[1] for q in s) / 2; run = 0
    for y, L, _ in s:
        run += L
        if run >= half: eaves[WORLD['buildings'][i]['id']] = round(y, 1); break
out['eaves'] = eaves
for k in ('lamp', 'wall', 'bollard', 'bin', 'pit', 'round', 'cover'):
    kept = []
    for q in sorted(out[k]):
        if not any(abs(q[0] - w[0]) < .6 and abs(q[1] - w[1]) < .6 for w in kept[-40:]): kept.append(q)
    out[k] = kept
json.dump(out, open(ROOT + '/public/city.json', 'w'), separators=(',', ':'))
print({k: len(v) for k, v in out.items()}, os.path.getsize(ROOT + '/public/city.json'), 'bytes')
