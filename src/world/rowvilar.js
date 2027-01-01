// East side of Rúa do Vilar: doors, shop windows, balconies and floors above of three houses, from panoramas of 15 October 2026 on Mapillary that show the fronts from the paving to the eaves.
// Rows as in groundfloor.js, openings from north to south.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const WHITE = '#e9e8e3', GREEN = '#1c3a2c', WINE = '#5a2226', STONE = '#a3967c', W = '#e4e2da';
const F = groundFloors([
], STONE);
export const planRowVilar = W => { for (const b of W.buildings) if (F.T[b.id] && b.look) b.look.arcade = false; planTerrace(W, F.T); };
export const rowVilar = (B, K, W, c) => drawGroundFloors(B, K, W, c, F);
