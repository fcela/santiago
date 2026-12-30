# Materials

File: `src/world/materials.js`. All fifteen surfaces share two texture
arrays (colour, and normal with roughness in the blue channel), because
shaders may only use 16 textures. Wall UVs are metres: u along the wall,
v up. The `tint` attribute holds a colour and a seed.

## Rules

- Ambient occlusion comes from baked sky visibility (`openSky`), tinted
  by height above the ground, with moving cloud shadow over it. It is
  not a substitute for the hemisphere bounce light in the renderer;
  the two together are what lift a shadowed street out of flat grey.
- Roughness widens where one pixel covers a lot of surface
  (`roughen`). Without it, cobbles, roof tiles and glass sparkle in
  motion, and temporal anti-aliasing has to hide a material problem.
- Tiling surfaces carry a second, much larger variation over the
  repeat, so a long wall or roof does not show one obvious period.
- Surface textures use anisotropy 16. At walking distance, grazing
  angles along a street are the common case, not the exception.
- Puddles collect in the low parts of the paving in the rain mood,
  reflect the sky at roughness 0.03, and carry spreading rain rings in
  their normal. The rings are two crossing wave fields, not a pattern.
- Window surrounds, sills, gallery slabs and balcony corbels are built
  with `bevelBox`, which chamfers the front edges so trim catches a
  highlight line. Sharp CG edges are the most reliable tell in an
  architectural scene.
- People, the horse and the bicycle carry a soft contact shadow that
  spreads and fades as they leave the ground. The cast shadow alone
  does not ground anyone standing in shade.
- Ageing is procedural and stays honest: streaks, moss, lichen and foot
  darkening are weathering, never a claim about a particular building.
  What is measured and what is estimated is documented in the README,
  building by building.

## How to check

Fixed camera stations, before and after, with `test/shot.mjs`. A
material change that cannot be seen at a fixed station is not yet
evidence of anything. Useful stations: a narrow old-town street in the
morning, Praza do Obradoiro in the golden evening, cobbles in the rain,
and a roof seen from Monte do Gozo.

- The probe grid (`src/world/probes.js`) is baked from the buildings:
  each 16 m cell holds the frontage-weighted colour of nearby facades
  and the sky visibility there. Measured facade colours are used where
  a front was checked, the estimate palette where it was not. It feeds
  bounced light in enclosed places and the reflection term on glass,
  casements, shop windows and clear panes.
