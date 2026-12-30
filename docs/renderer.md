# Renderer, light and delivery

Files: `src/engine/renderer.js` (stage, moods, pipeline),
`src/engine/frame-budget.js` (adaptive quality), `src/engine/assets.js`
(surfaces and skies), `src/game/clock.js` (the default mood),
`src/main.js` (loading order).

## Rules

- Only the starting sky is downloaded before the walk begins. Each other
  mood fetches its sky when first chosen; the previous sky stays up while
  it loads, so changing the light never blanks the scene. A failed sky
  load is retried on the next attempt, not cached as a failure.
- The default mood follows the sun in Santiago de Compostela at the
  moment the page opens: morning after sunrise, golden before sunset and
  after dark (the lamps are lit; there is no night mood yet), clear day
  between. Rain is only ever chosen by hand, because the clock knows the
  sun and not the weather. `?mood=` in the address overrides the clock.
- The quality level the player chose is a ceiling, not a promise.
  Sustained slow frames step pixel ratio and ambient-occlusion
  resolution down in five steps; sustained fast frames step them back
  up, with long pauses between steps so the picture does not breathe.
  Choosing a level by hand resets the steps.
- If the graphics device is lost, the player is offered a reload that
  reopens the walk at the same metres along the route, in the same
  light (`?at=` and `?mood=`). `?at=` also works on its own, for
  pointing at one particular front.
- Each mood carries the colours of light bounced from sky and ground, so
  a granite street canyon is lit by the opposite wall and the paving,
  not by flat grey. Cloud shadow moves over the ambient term in every
  mood, most in rain, least in the golden evening.
- Exposure adapts to how much sky is visible where the camera stands,
  read from the baked sky visibility: down on emerging into an open
  square, up in a narrow street, easing over about a second. A
  luminance readback would be exact and would stall the frame.
- The materials of the starting view are compiled while the loading
  screen is up, with a six-second budget. A slow device starts anyway
  and compilation finishes behind the walk.

## How to check

- `npm run test:unit` covers the sun times, the mood choice and the
  frame-budget controller without a browser.
- `node test/shot.mjs <folder> name:mood:@metres` renders fixed places;
  it waits for the mood's sky, so deferred loading is exercised.
- Loading only one sky can be seen in the browser's network panel:
  one `sky_*.hdr` at start, another when a different mood is chosen.

- Surface textures come in three sets, 1024, 768 and 512 px, chosen by
  the quality level at load. The full set is 11.4 MB of files and about
  160 MB of texture arrays with mipmaps; the 512 set is 2.1 MB and
  about 40 MB. Changing quality in the pause menu changes the frame
  budget at once and the texture set at the next load.
- Distant city chunks are occlusion-tested in a worker against a grid
  of building tops. A chunk is hidden only when every sample point on
  it is behind taller buildings by a margin, and never within the
  detailed reach. Anything doubtful stays visible.
- Bounced light and glass reflection read a probe grid baked at load
  from facade colours and sky visibility: enclosed places take the
  colour of the fronts around them, and a pane reflects what is across
  the street. See `docs/materials.md`.
