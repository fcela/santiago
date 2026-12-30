// Screenshots. Usage: node test/shot.mjs <folder> name:mood:x,y,z,tx,ty,tz ...   (y and ty are heights above the ground)
// or name:mood:@metres,height,ahead,side,ty for a place on the route
import { chromium } from 'playwright-core';
const [out, ...shots] = process.argv.slice(2), url = process.env.URL || 'http://localhost:5210/', size = (process.env.SIZE || '1280x720').split('x').map(Number);
const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-webgpu', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: size[0], height: size[1] } });
const said = new Set(); p.on('console', m => { const t = m.text().slice(0, 700); if (!said.has(t) && !/vite|DevTools/.test(t) && said.size < 25) { said.add(t); console.log(m.type(), t); } }); p.on('pageerror', e => console.log('pageerror', e.message));
try {
  await p.goto(url + (process.env.QUERY || '')); await p.waitForSelector('body[data-ready], body[data-error]', { timeout: 45000 }); if (await p.evaluate(() => document.body.dataset.error)) throw new Error('did not start');
  for (const s of shots) { const [n, mood, a] = s.split(':'); await p.evaluate(async ([mood, a]) => { await game.setMood(mood); if (a[0] === '@') { const [s, up = 1.7, ahead = 30, side = 0, ty = 2] = a.slice(1).split(',').map(Number), p = game.W.at(s), q = game.W.at(s + ahead); game.view(p.x + Math.cos(p.dir) * side, up, p.z - Math.sin(p.dir) * side, q.x, ty, q.z); } else game.view(...a.split(',').map(Number)); game.settle(); }, [mood, a]); await p.waitForTimeout(+process.env.WAIT || 1300); await p.screenshot({ path: `${out}/${n}.jpg`, type: 'jpeg', quality: 88 }); console.log(n, await p.evaluate(() => ({ ms: +game.ms.toFixed(1), draws: game.info.render.drawCalls, tris: game.info.render.triangles }))); }
} catch (e) { console.log(e.message.slice(0, 300)); } await b.close();
