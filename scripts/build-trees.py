#!/usr/bin/env python3
"""Places the trees of public/world.json from the national aerial photograph (PNOA, Instituto Geográfico Nacional, CC BY 4.0 scne.es).

Usage: python3 scripts/build-trees.py        (after build-world.mjs; needs numpy, scipy and pillow)

The pictures, at 4 pixels to the metre, are kept in data/raw/pnoa. A crown is a dark or rough green patch outside the building
outlines; patches that touch are divided at their widest points, and long thin ones are taken for hedges and left out.
Each tree is [x, z, height, kind, crown radius]. The height comes from the vegetation model where that model has a tree, and
otherwise from the width of the crown. Trees of OpenStreetMap stay. Trees of the vegetation model stay where the photograph is
green and no crown was found, which happens inside woods.
"""
import json, math, os, subprocess, sys, time
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as N

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
RAW, OUT, TILE, P = ROOT + 'data/raw/', ROOT + 'public/world.json', 400, 4.0
LAT0, LON0 = 42.8806, -8.5456
KX, KZ = 111320 * math.cos(math.radians(LAT0)), 111100
DRIVE = {'trunk', 'trunk_link', 'primary', 'primary_link', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street', 'service', 'busway', 'motorway', 'motorway_link'}

# Street trees among parked cars, read from the photograph by eye
SEEN = [[1379.5, -616, 6, 0, 2.2], [1412.4, -618.5, 6, 0, 2.2]]


def fetch(x0, z0):
    f = f'{RAW}pnoa/{x0}_{z0}.jpg'
    if os.path.exists(f):
        return f
    os.makedirs(RAW + 'pnoa', exist_ok=True)
    lat, lon = (lambda z: LAT0 - z / KZ), (lambda x: x / KX + LON0)
    url = ('https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:4326'
           f'&BBOX={lat(z0 + TILE)},{lon(x0)},{lat(z0)},{lon(x0 + TILE)}&WIDTH=1600&HEIGHT=1600&FORMAT=image/jpeg')
    r = subprocess.run(['curl', '-s', '-f', '-m', '120', '-o', f + '.part', url])
    if r.returncode or open(f + '.part', 'rb').read(2) != b'\xff\xd8':
        sys.exit(f'no picture for {x0},{z0}')
    os.rename(f + '.part', f); time.sleep(1)
    return f


def heights():
    """Vegetation heights in 2 m cells of game coordinates, read through the same raster code as build-world.mjs."""
    code = ("import {raster} from '%sscripts/geo.mjs';const r=raster('%smdsn_v025.tif'),a=new Uint8Array(2720*1210);"
            "for(let j=0;j<1210;j++)for(let i=0;i<2720;i++)a[j*2720+i]=Math.max(0,Math.min(255,r.nearest(-679+i*2,-1659+j*2)*4));process.stdout.write(a)") % (ROOT, RAW)
    return np.frombuffer(subprocess.run(['node', '--input-type=module', '-e', code], capture_output=True, check=True).stdout, np.uint8).reshape(1210, 2720) / 4


def crowns(x0, z0, buildings, veg):
    a = np.asarray(Image.open(fetch(x0, z0)).convert('RGB')).astype(np.float32); s = N.gaussian_filter; n = a.shape[0]
    r, g, b = (s(a[..., i], 1.6) for i in range(3)); light = (r + g + b) / 3; lawn = (2 * g - r - b) / (r + g + b + 1)
    rough = np.sqrt(np.maximum(0, s(light * light, 5) - s(light, 5) ** 2)); around = np.kron(N.median_filter(light[::8, ::8], size=13), np.ones((8, 8)))
    mask = Image.new('L', (n, n), 0); d = ImageDraw.Draw(mask)
    for ring in buildings:
        p = [((ring[i] - x0) * P, (ring[i + 1] - z0) * P) for i in range(0, len(ring), 2)]
        if max(u for u, _ in p) >= 0 and min(u for u, _ in p) <= n and max(v for _, v in p) >= 0 and min(v for _, v in p) <= n:
            d.polygon(p, fill=255)
    roof = np.asarray(mask) > 0
    col = np.clip(((np.arange(n) / P + x0 + 680) / 2).astype(int), 0, 2719); row = np.clip(((np.arange(n) / P + z0 + 1660) / 2).astype(int), 0, 1209)
    near = N.maximum_filter(veg[np.ix_(row, col)], size=17)
    green = ((lawn > .03) & (g >= r * .985)) | ((lawn > .012) & (light < 82) & (g > r * 1.02) & (g > b * .97))
    dark = (light < np.clip(around - 16, 70, 112)) | ((rough > 13) & (light < np.clip(around + 4, 80, 135))) | ((near >= 3) & (light < 108))
    dark |= (light < 98) & (rough > 6)
    can = N.binary_closing(N.binary_opening(green & dark & ~roof, iterations=2), iterations=1); can |= N.binary_fill_holes(can) & ~roof & (light < 120) & green
    lab, m = N.label(can); idx = np.arange(1, m + 1); keep = np.zeros(m + 1, bool); shade = light < 64
    area, tall, rg = N.sum(can, lab, idx) / P / P, N.maximum(near, lab, idx), N.mean(rough, lab, idx)
    north = N.mean(np.roll(shade, 10, 0) | np.roll(shade, 16, 0) | np.roll(shade, 6, 0) | shade, lab, idx); wide = N.maximum(N.distance_transform_edt(can) / P, lab, idx)
    hedge = (wide < 1.35) & (area > wide * wide * math.pi * 3.2)
    keep[1:] = (area > 4.5) & ~hedge & ((tall >= 3) | ((rg > 8) & ((north > .03) | (area < 90)))); can = keep[lab]
    D = N.distance_transform_edt(can) / P; f = np.minimum(s(D, 2.2), 3.4) + s(light, 7) / np.where(D > 3.4, 12, 70); top = (N.maximum_filter(f, size=17) == f) & can & (D > 1.05) & ~((light < 82) & (lawn < .05) & (D < 1.9));  # small faint green spots in the shade of houses are left out
    wall = N.distance_transform_edt(~roof) / P
    found = [(x0 + u / P, z0 + v / P, float(np.clip(D[v, u], 1.2, 4.6)), float(near[v, u]), float(wall[v, u])) for v, u in np.argwhere(top)]
    # canopy more than 5.5 m from every crown found so far gets crowns of its own, starting at its widest places
    gaps = Near()
    for c in found: gaps.add(c)
    for v, u in sorted(np.argwhere(can[::4, ::4] & (D[::4, ::4] > 2)).tolist(), key=lambda q: -D[q[0] * 4, q[1] * 4]):
        x, z = x0 + u * 4 / P, z0 + v * 4 / P
        if not gaps.close(x, z, 5.5): c = (x, z, float(min(3.6, D[v * 4, u * 4])), float(near[v * 4, u * 4]), float(wall[v * 4, u * 4])); gaps.add(c); found.append(c)
    return found, green & (light < 125)


class Near:
    def __init__(self): self.c = {}
    def add(self, t): self.c.setdefault((int(t[0] // 8), int(t[1] // 8)), []).append(t)
    def close(self, x, z, r):
        X, Z = int(x // 8), int(z // 8)
        return [t for i in (-1, 0, 1) for j in (-1, 0, 1) for t in self.c.get((X + i, Z + j), []) if math.hypot(t[0] - x, t[1] - z) < (r(t) if callable(r) else r)]


def segment(x, z, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]; k = max(0, min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz or 1)))
    return a[0] + dx * k, a[1] + dz * k


def main():
    W = json.load(open(OUT)); veg = heights(); B = W['bounds']; route = [(p[0], p[1]) for p in W['route']]
    old = W['trees']; mapped = old[:W['mapped']]
    if any(len(t) > 4 for t in old): sys.exit('the trees are already placed: run build-world.mjs first')
    way = {}
    for i in range(1, len(route)):
        a, b = route[i - 1], route[i]; n = int(math.hypot(b[0] - a[0], b[1] - a[1]) // 20) + 1
        for q in range(n + 1): way.setdefault((int((a[0] + (b[0] - a[0]) * q / n) // 100), int((a[1] + (b[1] - a[1]) * q / n) // 100)), []).append((a[0] + (b[0] - a[0]) * q / n, a[1] + (b[1] - a[1]) * q / n))
    pts = np.array([p for v in way.values() for p in v]); far = lambda x, z: float(np.sqrt(((pts - (x, z)) ** 2).sum(1)).min())
    roads = {}
    for r in W['roads']:
        if r['k'] not in DRIVE: continue
        p = r['p']
        for i in range(2, len(p), 2):
            a, b = (p[i - 2], p[i - 1]), (p[i], p[i + 1]); n = int(math.hypot(b[0] - a[0], b[1] - a[1]) // 15) + 1
            for k in {(int((a[0] + (b[0] - a[0]) * q / n) // 30), int((a[1] + (b[1] - a[1]) * q / n) // 30)) for q in range(n + 1)}: roads.setdefault(k, []).append((a, b, r['w'] / 2))
    def on_road(x, z):
        X, Z = int(x // 30), int(z // 30)
        for i in (-1, 0, 1):
            for j in (-1, 0, 1):
                for a, b, w in roads.get((X + i, Z + j), []):
                    c = segment(x, z, a, b); d = math.hypot(c[0] - x, c[1] - z)
                    if d < w + .3: return c, d, w
        return None
    grid, out = Near(), []
    def put(t): out.append(t); grid.add(t)
    for t in mapped: put([*t[:4], 0])
    stock, woods = [], {}
    rings = [b['r'][0] for b in W['buildings']]
    for x0 in range(B['x0'], B['x1'], TILE):
        for z0 in range(B['z0'], B['z1'], TILE):
            if min(math.hypot(max(x0 - p[0], 0, p[0] - x0 - TILE), max(z0 - p[1], 0, p[1] - z0 - TILE)) for p in route) > 560: continue
            c, g = crowns(x0, z0, rings, veg); stock += c; woods[x0, z0] = g; print(x0, z0, len(c), flush=True)
    for x, z, r, h, wall in sorted(stock, key=lambda c: -c[2]):
        d = far(x, z)
        if d > 620 or (r < 1.5 and h < 3 and (wall < 3 or d > 150)): continue
        hit = on_road(x, z)
        if hit:  # crowns that hang over a street move to its edge; small dark spots on the asphalt are shadows
            if r < 1.8: continue
            c, e, w = hit; k = (w + .9) / max(e, .2); x, z = c[0] + (x - c[0]) * k, c[1] + (z - c[1]) * k
            if on_road(x, z): continue
        if r < 1.9 and any(t[4] == 0 for t in grid.close(x, z, 4.5)): continue  # part of the crown of a mapped tree
        gap = 1 if d < 150 else 1.5
        if grid.close(x, z, lambda t: max(2.2 if d < 150 else 5, .62 * gap * (min(r, 4) + min(t[4] or 2.5, 4)))): continue
        tall = h if h >= 3 else min(10, 1.6 + 2 * r); put([round(x, 1), round(z, 1), round(min(30, max(3, tall)), 1), 3 if h > 17 and x > 1500 else 0, round(r, 1)])
    for t in SEEN: put([*t])
    crown = len(out) - len(mapped)
    for t in old[len(mapped):]:
        x0 = B['x0'] + int((t[0] - B['x0']) // TILE) * TILE; z0 = B['z0'] + int((t[1] - B['z0']) // TILE) * TILE; g = woods.get((x0, z0))
        if g is None: put([*t[:4], 0]); continue
        u, v = int((t[0] - x0) * P), int((t[1] - z0) * P)
        if g[max(0, v - 4):v + 5, max(0, u - 4):u + 5].mean() > .75 and not grid.close(t[0], t[1], 5) and not on_road(t[0], t[1]): put([*t[:4], 0])
    W['trees'] = [t if t[4] else t[:4] for t in out]
    return W, crown, len(out)


if __name__ == '__main__':
    W, crown, total = main()
    json.dump(W, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':')); print({'from the photograph': crown, 'mapped': W['mapped'], 'total': total})
