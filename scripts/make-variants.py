#!/usr/bin/env python3
"""Surface texture variants by quality level.

The full set is 1024 px. Medium downloads the 768 set and Low the 512
set, so a phone neither downloads nor holds the full arrays: two
1024 arrays of fifteen surfaces are about 160 MB with mipmaps, the
512 arrays about 40 MB.

Run after scripts/fetch-textures.py changes the full set.
"""
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..', 'public', 'tex')
SURFACES = ['granite', 'grain', 'rubble', 'plaster', 'roof', 'slate',
            'cobble', 'asphalt', 'gravel', 'path', 'grass', 'leaves',
            'bark', 'moss', 'wood']
VARIANTS = {768: 'mid', 512: 'small'}


def main():
    for size, folder in VARIANTS.items():
        out = os.path.join(ROOT, folder)
        os.makedirs(out, exist_ok=True)
        total = 0
        for name in SURFACES:
            for kind in ('c', 'n'):
                src = os.path.join(ROOT, f'{name}_{kind}.webp')
                dst = os.path.join(out, f'{name}_{kind}.webp')
                with Image.open(src) as image:
                    image.resize((size, size), Image.LANCZOS).save(
                        dst, 'WEBP', quality=82, method=6)
                total += os.path.getsize(dst)
        print(folder, size, f'{total / 1e6:.2f} MB')


if __name__ == '__main__':
    main()
