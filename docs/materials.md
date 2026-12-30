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
