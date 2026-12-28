// Places that stamp the credencial. `s` is the distance along the main line in metres; `alt` replaces the text on the official line; names follow the map data.
export const STOPS = [
  { s: 142, name: 'Ermida de San Marcos', place: 'Monte do Gozo', icon: 'hill', text: 'From this hill pilgrims saw the towers of the cathedral for the first time. “Gozo” means joy.' },
  { s: 1502, name: 'O Templario Peregrino', place: 'Rúa das Casas do Vento', icon: 'cross', text: 'A statue of a templar pilgrim stands where the Camino enters the city.' },
  { s: 2302, name: 'Cruceiro de San Lázaro', place: 'San Lázaro', icon: 'cruceiro', text: 'A cruceiro is a stone cross set up beside a road. Galicia has thousands of them.', alt: { name: 'Avenida de Fernando de Casas Novoa', icon: 'gate', text: 'Named after the architect of the Obradoiro façade, finished in the middle of the eighteenth century.' } },
  { s: 2385, name: 'Capela de San Lázaro', place: 'San Lázaro', icon: 'chapel', text: 'In the Middle Ages a hospital for people with leprosy stood here, outside the walls.', alt: { name: 'San Lázaro', text: 'In the Middle Ages a hospital for people with leprosy stood in San Lázaro, outside the walls. Its chapel is beside the main road.' } },
  { s: 3690, name: 'Rúa dos Concheiros', place: 'Os Concheiros', icon: 'shell', text: 'Named after the concheiros, who sold scallop shells to arriving pilgrims.', alt: { name: 'Rúa do Home Santo', icon: 'gate', text: 'The official line climbs away from Os Concheiros here, towards Rúa da Angustia.' } },
  { s: 4027, name: 'Cruceiro de San Pedro', place: 'Rúa de San Pedro', icon: 'cruceiro', text: 'From here the street runs straight towards the old town and its towers.' },
  { s: 4236, name: 'Igrexa de San Pedro', place: 'Rúa de San Pedro', icon: 'chapel', text: 'The parish church that gives its name to the street of the pilgrims.' },
  { s: 4463, name: 'Porta do Camiño', place: 'Old town', icon: 'gate', text: 'The French Way entered the walled city through this gate. The gate is gone; the name remains.' },
  { s: 4537, name: 'Santa María do Camiño', place: 'Rúa das Casas Reais', icon: 'chapel', text: 'The first church inside the walls on the French Way.' },
  { s: 4679, name: 'Praza de Cervantes', place: 'Old town', icon: 'fountain', text: 'Once the market square of the city. The bust of Cervantes stands on the fountain.' },
];
for (const s of STOPS) s.own = { name: s.name, icon: s.icon, text: s.text };
// Puts the stamps on the line in use.
export function lay(W) { for (const s of STOPS) { Object.assign(s, s.own, W.line === 'official' ? s.alt : null); s.m = W.from(s.s); s.at = W.at(s.m); } }
export const LINES = [['main', 'San Lázaro and Os Concheiros', 'the main road, past the chapel'], ['official', 'The city’s official line', 'Casas Novoa and Rúa da Angustia']];
export const STARTS = [
  { s: 6, name: 'Monte do Gozo', note: '5.0 km · the whole way' }, { s: 2255, name: 'San Lázaro', note: '2.7 km · from the edge of the city' }, { s: 3640, name: 'Os Concheiros', note: '1.3 km · the street of the shell sellers' }, { s: 4440, name: 'Porta do Camiño', note: '500 m · the old town' }, { s: 4925, name: 'Praza do Obradoiro', note: 'The square · explore freely' },
];
// Rubber-stamp drawing as SVG.
export function stampSVG(stop, tilt = 0) {
  const P = { hill: '<path d="M22 66 42 40l10 12 8-9 20 23z"/><path d="M50 26v14M44 31h12"/>', cross: '<path d="M50 26v42M36 40h28M44 26h12M36 34v12M64 34v12"/>', cruceiro: '<path d="M50 24v36M40 33h20M38 66h24M42 60h16"/>', chapel: '<path d="M32 68V46l18-13 18 13v22zM45 68V56a5 5 0 0 1 10 0v12M50 33v-9M46 27h8"/>', shell: '<path d="M50 68 28 44a22 20 0 0 1 44 0zM50 68V26M50 68 38 30M50 68 62 30M50 68 31 36M50 68 69 36"/>', gate: '<path d="M30 68V34h40v34M40 68V52a10 10 0 0 1 20 0v16M30 34v-6h8v6M46 34v-6h8v6M62 34v-6h8v6"/>', fountain: '<path d="M30 66h40l-4-9H34zM50 57V32M42 32h16M44 32c-6 4-8 10-8 18M56 32c6 4 8 10 8 18"/><circle cx="50" cy="27" r="4"/>' }[stop.icon], id = 'c' + Math.abs(stop.s);
  return `<svg viewBox="0 0 100 100" style="transform:rotate(${tilt}deg)" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="50" cy="50" r="47"/><circle cx="50" cy="50" r="33" stroke-width="1.2"/><path id="${id}" d="M50 50m-37.5 0a37.500 37.500 0 1 1 75 0a37.500 37.500 0 1 1 -75 0" stroke="none"/><text fill="currentColor" stroke="none" font-size="8.200" letter-spacing=".6"><textPath href="#${id}" startOffset="2">${stop.name.toUpperCase()} · CAMIÑO ·</textPath></text>${P}</svg>`;
}
