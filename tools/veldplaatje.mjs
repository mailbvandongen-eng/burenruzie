// Plaatje van het raster (materialen in kleur): node tools/veldplaatje.mjs [zaad] [uit.ppm] [x0 x1 y0 y1]
import { maakVeld, W, H, WATER } from '../src/wereld.js';
import fs from 'fs';
const [zaad = 7, uit = '/tmp/veld.ppm', x0 = 0, x1 = W, y0 = 0, y1 = 420] = process.argv.slice(2).map((v, i) => i === 1 ? v : +v);
const v = maakVeld(zaad), K = [[180, 215, 240], [120, 80, 50], [165, 70, 50], [215, 210, 200], [190, 140, 80], [150, 210, 235], [200, 80, 50], [200, 160, 110], [150, 150, 150]];
const b = x1 - x0, h = y1 - y0, buf = Buffer.alloc(b * h * 3);
for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const wy = y1 - 1 - y, wx = x0 + x; let k = K[v.m[wy * W + wx]]; if (!v.m[wy * W + wx] && wy < WATER) k = [40, 100, 160]; buf.set(k, (y * b + x) * 3); }
fs.writeFileSync(uit, Buffer.concat([Buffer.from(`P6 ${b} ${h} 255\n`), buf]));
