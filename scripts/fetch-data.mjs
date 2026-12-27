// Downloads the map, terrain and surface heights of the corridor from Monte do Gozo to the Obradoiro into data/raw/.
// Usage: node scripts/fetch-data.mjs [osm] [dtm] [dsm]   (no argument: all)
import fs from 'node:fs';
const RAW = new URL('../data/raw/', import.meta.url);
const BOX = { s: 42.8735, w: -8.5540, n: 42.8960, e: -8.4890 };
const want = process.argv.slice(2), all = !want.length;
const get = async (url, init, tries = 4) => {
  for (let i = 1; ; i++) try { return await fetch(url, { ...init, signal: AbortSignal.timeout(50000) }); }
  catch (e) { if (i === tries) throw e; await new Promise(r => setTimeout(r, 1500 * i)); }
};
const save = async (name, res) => {
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
  const b = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(new URL(name, RAW), b);
  console.log(name, b.length, 'bytes', res.headers.get('content-type'));
};
if (all || want.includes('osm')) {
  const q = fs.readFileSync(new URL('../data/corridor.overpassql', import.meta.url), 'utf8');
  await save('osm.json', await get('https://overpass-api.de/api/interpreter', { method: 'POST', headers: { 'user-agent': 'santiago-game-data/0.1' }, body: new URLSearchParams({ data: q }) }));
}
// Elevations: IGN Spain, 5 m terrain, and 2.5 m heights of buildings and of vegetation above the ground.
const wcs = (host, id, x, y) => `${host}?service=WCS&request=GetCoverage&version=2.0.1&coverageId=${id}&subset=${x}(${BOX.w},${BOX.e})&subset=${y}(${BOX.s},${BOX.n})&subsettingCrs=http://www.opengis.net/def/crs/EPSG/0/4326&outputCrs=http://www.opengis.net/def/crs/EPSG/0/25829&format=image/tiff`;
if (all || want.includes('dtm')) await save('dtm.tif', await get(wcs('https://servicios.idee.es/wcs-inspire/mdt', 'Elevacion25830_5', 'x', 'y')));
if (all || want.includes('dsm')) await Promise.all(['mdsn_e025', 'mdsn_v025'].map(async id => save(id + '.tif', await get(wcs('https://wcs-mds.idee.es/mds', id, 'x', 'y')))));
