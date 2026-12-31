// Runs the light calculation away from the drawing loop.
import { bake } from './streetlight.js';
let G = null; onmessage = ({ data: m }) => { if (m.grid) { G = m.grid; return; } const r = bake(G, m.x, m.z, m.light); postMessage({ ...r, id: m.id }, [r.colour.buffer, r.from.buffer]); };
