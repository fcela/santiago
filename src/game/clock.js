// The light in Santiago de Compostela at the moment the page is opened.
// Rain is never chosen automatically: the clock knows the sun, not the weather.
const LAT = 42.8806, LON = -8.5456, RAD = Math.PI / 180;

// Sunrise and sunset in minutes after midnight UTC, by the usual solar
// approximation. It is accurate to a few minutes, which is all a choice
// between four moods needs.
export function sunTimes(date = new Date()) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = Math.floor((Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - start) / 864e5);
  const gamma = 2 * Math.PI / 365 * (day - 1 + (date.getUTCHours() - 12) / 24);
  const eqtime = 229.18 * (.000075 + .001868 * Math.cos(gamma) - .032077 * Math.sin(gamma) - .014615 * Math.cos(2 * gamma) - .040849 * Math.sin(2 * gamma));
  const decl = .006918 - .399912 * Math.cos(gamma) + .070257 * Math.sin(gamma) - .006758 * Math.cos(2 * gamma) + .000907 * Math.sin(2 * gamma) - .002697 * Math.cos(3 * gamma) + .00148 * Math.sin(3 * gamma);
  const cosHour = Math.cos(90.833 * RAD) / (Math.cos(LAT * RAD) * Math.cos(decl)) - Math.tan(LAT * RAD) * Math.tan(decl);
  const hour = Math.acos(Math.max(-1, Math.min(1, cosHour))) / RAD;
  return { sunrise: 720 - 4 * (LON + hour) - eqtime, sunset: 720 - 4 * (LON - hour) - eqtime };
}

export function moodForTime(date = new Date()) {
  const { sunrise, sunset } = sunTimes(date);
  const now = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
  let mood = 'day', phase = 'day';
  if (now < sunrise - 45 || now > sunset + 30) { mood = 'golden'; phase = 'night'; }
  else if (now < sunrise + 150) { mood = 'morning'; phase = 'morning'; }
  else if (now > sunset - 75) { mood = 'golden'; phase = 'evening'; }
  const local = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(date);
  return { mood, phase, local, sunrise, sunset };
}
