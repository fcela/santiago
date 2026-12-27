# Downloads Poly Haven (CC0) surfaces and skies, and packs them for the game.
# Each surface becomes <name>_c.webp (colour) and <name>_n.webp (normal x, normal y, roughness).
# Usage: python3 scripts/fetch-textures.py <download folder>
import concurrent.futures as cf, io, json, os, sys, urllib.request
import numpy as np
from PIL import Image
CACHE, OUT = sys.argv[1], os.path.join(os.path.dirname(__file__), '..', 'public', 'tex')
os.makedirs(OUT, exist_ok=True); os.makedirs(CACHE, exist_ok=True)
SURFACES = {  # name in the game: (Poly Haven id, pixels)
    'granite': ('medieval_blocks_03', 1024), 'grain': ('granite_tile_03', 1024), 'rubble': ('old_stone_wall', 1024),
    'plaster': ('plastered_wall', 1024), 'roof': ('clay_roof_tiles', 1024), 'slate': ('roof_slates_03', 1024),
    'cobble': ('cobblestone_floor_08', 1024), 'asphalt': ('asphalt_02', 1024), 'gravel': ('gravel_floor_02', 1024),
    'path': ('forest_ground_04', 1024), 'grass': ('leafy_grass', 1024), 'leaves': ('forest_leaves_02', 1024),
    'bark': ('bark_brown_02', 1024), 'moss': ('mossy_rock', 1024), 'wood': ('chinese_cedar_bark', 512),
}
SKIES = {'morning': 'kloofendal_43d_clear_puresky', 'cloudy': 'kloofendal_48d_partly_cloudy_puresky', 'rain': 'kloofendal_overcast_puresky', 'golden': 'belfast_sunset_puresky'}
def get(url):
    f = os.path.join(CACHE, url.split('/')[-1])
    if not os.path.exists(f):
        data = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'game-asset-fetch/0.1'}), timeout=50).read()
        open(f, 'wb').write(data)
    return f
def files(i): return json.load(urllib.request.urlopen(urllib.request.Request(f'https://api.polyhaven.com/files/{i}', headers={'User-Agent': 'game-asset-fetch/0.1'}), timeout=30))
def surface(item):
    name, (i, size) = item
    f = files(i); pick = lambda *ks: next(f[k]['2k']['jpg']['url'] for k in ks if k in f)
    im = lambda u, m: Image.open(get(u)).convert(m).resize((size, size), Image.LANCZOS)
    im(pick('Diffuse', 'diffuse', 'Color'), 'RGB').save(f'{OUT}/{name}_c.webp', quality=86)
    n = np.array(im(pick('nor_gl'), 'RGB')); n[..., 2] = np.array(im(pick('Rough', 'rough'), 'L'))
    Image.fromarray(n).save(f'{OUT}/{name}_n.webp', quality=90)
    return name
def sky(item):
    name, i = item
    data = open(get(files(i)['hdri']['1k']['hdr']['url']), 'rb').read(); open(f'{OUT}/sky_{name}.hdr', 'wb').write(data)
    return name
with cf.ThreadPoolExecutor(6) as ex:
    jobs = {ex.submit(surface, s): s[0] for s in SURFACES.items()} | {ex.submit(sky, s): s[0] for s in SKIES.items()}
    for j in cf.as_completed(jobs):
        try: print('ok', j.result())
        except Exception as e: print('FAILED', jobs[j], repr(e))
