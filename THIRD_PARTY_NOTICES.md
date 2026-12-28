# Third-party notices

The MIT licence in `LICENSE` covers this project's own code. The items below keep their own terms.

| Item | Files | Terms |
| --- | --- | --- |
| OpenStreetMap data, © OpenStreetMap contributors | `public/world.json` | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). `world.json` is a derived database and is offered under the ODbL. |
| Terrain and surface elevation models of the Instituto Geográfico Nacional, CC BY 4.0 scne.es | `public/terrain.bin`, `public/skyvis.bin`, building and tree heights in `public/world.json` | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cropped, resampled and combined with the map. |
| 1:500 base map of the Concello de Santiago de Compostela (Xeoportal), 2023 edition | `public/city.json` | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Reduced to positions of street furniture, chimneys, skylights, steps, walls, railings and road markings, the city's outline of the French Way, and heights of eaves, near the route. |
| Poly Haven textures and skies | `public/tex/` | [CC0 1.0](https://polyhaven.com/license). Resized and repacked; asset names in `scripts/fetch-textures.py`. |
| Microsoft Rocketbox avatars, horse and animations | `public/actors/` | MIT, text below. Textures converted, animations resampled; the horse gets a finer mesh, hair, eyes and saddlebags in `src/actors/coat.js`. |
| ez-tree by Daniel Greenheck | `public/trees/` | MIT, text below. Generated models and leaf images. |
| three.js | bundled in the build; `src/engine/steady.js` is a modified copy of its `TRAANode.js` | MIT, text below. |
| Photographs used as reference, not included: [Wikimedia Commons](https://commons.wikimedia.org), [Panoramax](https://panoramax.fr) and [Mapillary](https://www.mapillary.com) contributors | proportions and colours of the buildings in `src/world` | Measurements and colours were read from the photographs. No photograph or part of one is distributed. |
| Documents used as reference, not included: Plan Especial de Protección e Rehabilitación da Cidade Histórica (PE-1), Concello de Santiago de Compostela, from SIOTUGA, Xunta de Galicia; front photographs of the Dirección General del Catastro | house fronts in `src/world/fronts.js` | [SIOTUGA](https://siotuga.xunta.gal/siotuga/avisolegal): reuse allowed with the source cited. |

## Microsoft Rocketbox

```
MIT License

Copyright (c) 2020 Microsoft

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```

## ez-tree

```
MIT License

Copyright (c) 2024 Daniel Greenheck

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```

## three.js

```
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

```

