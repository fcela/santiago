// Names for photographs taken in the game. Game coordinates are metres
// east and south of the middle of Praza do Obradoiro (see scripts/geo.mjs),
// so a filename can carry the place, the bearing and the route distance:
// enough to find the same front again, in the game or on the street.
const LAT0 = 42.8806, LON0 = -8.5456;
const KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KZ = 111100;

export const latLon = (x, z) => ({ lat: LAT0 - z / KZ, lon: LON0 + x / KX });

// Compass bearing of a heading whose vector is (sin dir, cos dir) in
// game coordinates, where north is negative z.
export const bearing = dir => (Math.atan2(Math.sin(dir), -Math.cos(dir)) * 180 / Math.PI + 360) % 360;

const slug = s => String(s || 'santiago').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'santiago';

export function photoName({ x, z, dir, metres, street, mood, date = new Date() }) {
  const { lat, lon } = latLon(x, z);
  const stamp = date.toISOString().replace(/[-:]/g, '').replace(/\..+/, '').replace('T', '-');
  return `camino-${slug(street)}-${Math.round(metres)}m-${lat.toFixed(5)}_${lon.toFixed(5)}-${String(Math.round(bearing(dir))).padStart(3, '0')}deg-${mood}-${stamp}.png`;
}

// The address that reopens the game where the graphics device was lost.
export function recoveryURL(href, { metres, mood }) {
  const url = new URL(href);
  url.searchParams.set('at', String(Math.max(0, Math.round(metres))));
  if (mood) url.searchParams.set('mood', mood);
  return url.toString();
}
