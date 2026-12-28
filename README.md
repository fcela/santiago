# Camiño

A game in the browser: travel the last five kilometres of the French Way, from Monte do Gozo to the cathedral of Santiago de Compostela, on foot, by bicycle or on horseback.

Play: https://fcela.github.io/santiago/ (a current desktop Chrome, Edge or Safari with WebGPU gives the best result; other browsers use WebGL 2, which has not been tested).

## In the game

- Follow the yellow arrows. Ten places on the route stamp the credencial (`E`); fountains restore stamina.
- Two lines to follow, chosen on the start screen: the French Way as OpenStreetMap has it, along the main road of San Lázaro and Rúa dos Concheiros, and the city's official line, which takes Avenida de Fernando de Casas Novoa and Rúa da Angustia instead.
- Greet other pilgrims (`F`), change the view (`V`), open the credencial (`C`), return to the route (`R`). `Esc` lists all keys.
- `H`, or the button "Keys and help", lists all the keys.
- `T` turns on turbo: three times the speed, without tiring.
- `M` opens a large map. Click any point, or search a street, building or monument, to go there. A journey with such a jump gives no certificate.
- `G` starts a flying camera: `W A S D`, `E` up, `Q` down, `Shift` faster, drag to look.
- The button "Estimated buildings" at the bottom of the screen, or `X`, shows every building not yet checked with photographs as a grey block; checked buildings keep their look. While it is on, the maps show estimated buildings in grey and checked ones in red-brown. Adding `?blocks` to the address starts with it on.

## What is measured and what is estimated

- Streets, building outlines, crossings, benches and fountains come from OpenStreetMap. Ground, building and tree heights come from the elevation models of the Instituto Geográfico Nacional.
- The west front of the cathedral and the fronts on the square of the Pazo de Raxoi, the Hostal dos Reis Católicos and the Pazo de Xelmírez were measured on photographs. The northern end of Xelmírez is only visible at an angle there, so its window spacing is approximate.
- The arcaded building and the fountain of Praza de Cervantes, the fronts of San Bieito do Campo, the Capela de Ánimas, Santa María do Camiño and San Martiño Pinario, the corner turret of the Pazo de Fondevila, and the north front of the cathedral were drawn from photographs, with proportions judged by eye (`src/world/landmarks.js`). Only the front of each is based on photographs; the other sides are invented.
- The south and east sides of the cathedral were drawn from photographs, with proportions judged by eye (`src/world/quintana.js`): the Praterías front, the treasury wing and its tower, the Porta Real, the wall of the Porta Santa and the Porta dos Abades, both flights of steps, the Fonte dos Cabalos, the Casa do Cabido and the Museo das Peregrinacións. Carved figures are simplified. The nave, the cloister and most roofs are still estimates.
- The modern stretch before San Lázaro (`src/world/valino.js`) follows street photographs from 2016: the dark blue glass shops, the four blocks clad in grey stone with red top floors, the footway and the street lamps. The photographs show the street sides only. The colours and window pattern of the houses opposite are approximate, and the order of the shop windows and the parked cars are invented.
- The Igrexa do Carme and the convent church of Belvís follow photographs; the Capela da Pastoriza, the chapel of Santo Antoniño and the old school of Belvís follow the 1997 street elevations; those do not show wall materials, which are confirmed by a photograph only for Santo Antoniño (`src/world/chapels.js`). The heights of the convent of Belvís come from the surface survey; its hall and its south and east wings are estimates.
- The courtyard of the cathedral cloister (arches, buttresses, pierced parapet, vaulted walk and stone basin) and the cloister's wall on Rúa de Fonseca follow photographs on Wikimedia Commons, with the level of the court from the surface survey (`src/world/court.js`). The street wall's windows are measured by eye, and those near its west end are estimates.
- The regional forestry office on Rúa de San Lázaro and the gabled house where Rúa de San Pedro widens follow photographs on Wikimedia Commons (`src/world/arrival.js`). The side of the gabled house on the street is partly hidden in the photograph, so its doors are estimates.
- The post office on Rúa do Franco follows photographs on Wikimedia Commons (`src/world/correos.js`): the corner tower, the arcade on Travesa de Fonseca and the carved portal, with heights from the survey. The number of arches, the place of the portal and the windows of the wing on Rúa do Franco are estimates, and so are the west and south sides.
- The Colexio das Orfas, its church and its tower, the gallery house beside it and the carved shell on the corner opposite follow photographs of the Galician tourism office and Wikimedia Commons (`src/world/orfas.js`). The number of windows at the west end of the college front and the heights of the tower are estimates taken from those photographs.
- Praza do Toural follows photographs of the Fundación Granell, the Galician tourism office and Wikimedia Commons (`src/world/toural.js`): the Pazo de Bendaña with its three balconies, coat of arms and Atlas, the fountain with the stone urn, the white house with the long gallery and the granite house on the east side. Heights within each front, the number of arches on the side of the palace towards Rúa do Vilar and the short ends of the white house are estimates.
- The south side of Praza do Toural follows photographs on Flickr found through Openverse (`src/world/pediment.js`): the house with the round pediment and the arms, the house with the glazed top floor, and the arcaded corner of Cantón do Toural. Eaves heights are from the city's 1:500 map; the carving of the arms is simplified.
- Ruela de Entrerrúas follows photographs of 2026 on Wikimedia Commons with their camera positions (`src/world/entrerruas.js`): the garden wall with ivy, the stained lane wall, and the houses round the small square. The upper windows of the lane wall and the height of the garden wall are estimates.
- Praza de San Clemente (`src/world/sanclemente.js`), the gallery house at the top of Rúa das Rodas and the south side of Rúa de Entremurallas follow photographs on Wikimedia Commons. The eaves on San Clemente are those of the city's map; the upper floors on Entremurallas above the photograph are estimates.
- The house with the stepped gable at the west end of Rúa da Senra (`src/world/senra.js`), its four neighbours and four houses on Rúa da Ensinanza follow photographs on Wikimedia Commons. The openings on the east side of the gable house, seen only at an angle, are estimates.
- The five houses on the north side of Rúa das Orfas opposite the college follow a photograph on Flickr taken along the street; the number of bays of the two tall gallery houses is an estimate.
- Porta Faxeira follows photographs on Wikimedia Commons (`src/world/faxeira.js` for the white corner house with its gallery, balcony and awnings; storeys and materials of the seven houses round it in `src/world/fronts.js`). The sides that the photographs do not show are estimates.
- The front of the Pazo de Ramirás on Rúa Nova follows photographs on Wikimedia Commons (`src/world/ramiras.js`). The widths of its three parts are those of the city's building outlines; the heights are measured from the photographs.
- The house at the fork of Rúa do Franco and Rúa do Vilar (`src/world/fork.js`), the plastered ceilings, lanterns and cross arches of the Vilar arcades and the north side of Rúa dos Bautizados follow photographs on Wikimedia Commons. The number of lanterns and the sides of the fork house along the two streets are estimates.
- The south end of Rúa do Vilar follows photographs on Wikimedia Commons (`src/world/vilar.js`, arcades in `src/world/houses.js`): the Pazo de Vaamonde with its wide arch and coat of arms, the two white houses on timber beams, and the corner house on the west side with the arch at the end of its arcade. The heights, the figures on the arms and the number of pillars under the northern white house are estimates.
- Ruela de Entrecercas follows photographs on Wikimedia Commons (`src/world/faxeira.js`): the rendered garden wall, the windowless house end and the white backs of the houses of Porta Faxeira. The line of the wall is from OpenStreetMap; its height and the number of openings in each back are estimates. Mapped garden walls are now drawn in the whole old town.
- The barred side wall on Rúa de Tras Salomé and the white side of the Casa de López Ferreiro follow photographs on Wikimedia Commons (`src/world/lanes.js`). The photographs show only part of each wall, so the number of windows is an estimate.
- The arched shop front on Rúa da Caldeirería at the end of Rúa de Tras Salomé, the news kiosk on Praza do Toural, the Casa da Troia museum, Casa Camilo on Rúa da Raíña, the arches of nos. 3 and 5 of Rúa do Franco, the house with a stepped parapet and blue windows on Travesa da Universidade, no. 7 of Rúa da Trindade, the café at the mouth of Rúa de Entremuros and the doorway of the Mestre Mateo art school follow photographs on Wikimedia Commons (`src/world/town.js`). The place of the school doorway along its front, and the school's windows away from the doorway, are estimates.
- San Domingos de Bonaval (museum doorway, church gate, garden front and bell tower) and the street sides of the Centro Galego de Arte Contemporánea follow photographs on Wikimedia Commons, with heights from the surface survey (`src/world/bonaval.js`). The carved shields are simplified, and the sides away from the street are estimates.
- The front of the chapel of San Lázaro, about 25 house fronts around it and the lane lines of its main road follow photographs from 2016.
- Street lamps, wall lanterns, bollards, benches, litter bins, tree pits and manhole covers within 60 m of the route and in the whole old town stand where the 1:500 base map of the Concello de Santiago de Compostela has them, and about 2,260 buildings have their eaves at the height measured there. The chimneys and skylights of those buildings, and the lane lines, arrows, parking bays and zebra crossings of the roads, come from the same map; chimney heights are adjusted to the slope of the roof in the game. Outdoor steps, and garden walls and railings missing from OpenStreetMap, are there too; their heights are fitted to the ground of the game. The designs of the lamps, benches and bins are generic. `scripts/build-city.py` makes `public/city.json` from the map archives, which are not in the repository.
- The house fronts of Rúa de San Pedro, of most of the wide part of Rúa dos Concheiros, of Acibechería, and of most of Casas Reais and Praza de Cervantes (material or colour, storeys, galleries, balconies and frame colour) were read from street photographs, for part of Concheiros from the front photographs of the Spanish Cadastre (Dirección General del Catastro), and for the upper part of San Pedro, Praza de Salvador Parga and part of Casas Reais, Cervantes and Inmaculada from the building catalogue and street elevations of the city's 1997 plan for the historic centre (Plan Especial PE-1, Concello de Santiago de Compostela, published by the Xunta de Galicia in [SIOTUGA](https://siotuga.xunta.gal/siotuga/)). They are listed in `src/world/fronts.js`. Their ground floors, shops and signs are invented.
- Most of the other house fronts of the old town were read from the drawings and photographs of the same 1997 catalogue. `src/world/fronts.js` lists about 1580 fronts in all, from every source. The drawings do not show what a wall is made of: for the fronts known only from them, stone or plaster is an assumption. Casa do Deán, Casa da Balconada, Casa da Parra and its neighbour, Santa María Salomé, San Miguel dos Agros, the Casa Gótica, the Teatro Principal, the Pazo de Santa Cruz, the Pazo de Feixoo, the Facultade de Xeografía e Historia, the Facultade de Medicina, the Igrexa da Universidade, the Facultade de Filosofía, the Montero Ríos monument and the Campanario de San Xoán were drawn from photographs, most of them also from those elevations (`src/world/manors.js`, `src/world/parra.js`, `src/world/parishes.js`, `src/world/gotica.js`, `src/world/pazos.js`, `src/world/faculty.js`, `src/world/medicine.js`, `src/world/company.js`, `src/world/mazarelos.js`, `src/world/campanario.js`).
- All other buildings have a mapped outline, but their windows, colours and shops are estimates. These are the grey blocks.
- Many street lamps, the waymarks and the two bronze pilgrims of Monte do Gozo are placed by rule, not from a survey.

## Sources and credits

Official data used in the game:

- **Concello de Santiago de Compostela**, 1:500 base map, 2023 edition, from the city's [Xeoportal](https://xeoportal.santiagodecompostela.gal/xeoportal/) (CC BY 4.0). From its layers of buildings, street furniture and transport come the positions of lamps, bollards, benches, bins, chimneys, skylights, steps, walls, railings and road markings, and the heights of the eaves; its layer of the Ways of St James gives the official line of the French Way. The game holds a reduced version, `public/city.json`.
- **Instituto Geográfico Nacional**, terrain and surface elevation models (CC BY 4.0 scne.es): the ground, and the heights of buildings and trees.

Official documents consulted for the look of the buildings, not included in the game:

- **Plan Especial de Protección e Rehabilitación da Cidade Histórica (PE-1)**, Concello de Santiago de Compostela, 1997: its building catalogue, with a photograph and an elevation of each house, and its street elevations, published by the **Xunta de Galicia** in [SIOTUGA](https://siotuga.xunta.gal/siotuga/).
- **Dirección General del Catastro**: front photographs of part of Rúa dos Concheiros.

Other sources:

- **OpenStreetMap** contributors (ODbL 1.0): streets, building outlines and everything else on the map.
- Photographers of **Wikimedia Commons**, **Panoramax** and **Mapillary**, whose pictures were used to check the buildings. No photograph is included in the game.

Licences of data, models and textures: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Development

`npm install`, then `npm run dev` (port 5210). `npm run build` writes `dist`. `npm test` needs the dev server and Chrome; it travels the whole route in each mode. A push to `main` publishes the game through GitHub Actions.

- `src/engine`: renderer, geometry builder, textures. `src/world`: ground, buildings, cathedral, palaces, plants, street furniture. `src/actors`: people, horse, bicycle. `src/game`: movement, camera, interface, sound.
- `scripts/fetch-data.mjs` downloads the map and elevation data to `data/raw`, `scripts/build-world.mjs` and `scripts/build-skyvis.mjs` turn it into the files in `public`. `scripts/fetch-textures.py` and `scripts/bake` prepare textures, figures and trees.
- `node test/shot.mjs <folder> name:day:@4300` takes a screenshot 4,300 m along the route.
