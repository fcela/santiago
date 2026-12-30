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

## How to check

- `npm run test:unit` covers the sun times, the mood choice and the
  frame-budget controller without a browser.
- `node test/shot.mjs <folder> name:mood:@metres` renders fixed places;
  it waits for the mood's sky, so deferred loading is exercised.
- Loading only one sky can be seen in the browser's network panel:
  one `sky_*.hdr` at start, another when a different mood is chosen.
