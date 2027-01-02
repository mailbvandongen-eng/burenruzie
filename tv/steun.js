// Zelfde uitkomst als kijkSteun in src/bouw.js (wat nergens aan vastzit, valt), maar zonder losse lijstjes: de tv deed er ruim een kwart tel over.
import { W } from '../src/wereld.js';
const S = 2;
let vol = null, gezien = null, rij = null, lijst = null;
export function kijkSteun(b, HB, losMat) {
  const B = Math.ceil(W / S), HH = Math.floor(HB / S), N = B * HH, los = [], el = b.el, weg = b.weg, grond = b.grond, telt = new Uint8Array(el.length + 1); for (let i = 0; i < el.length; i++) telt[i + 1] = losMat(el[i].mat) ? 0 : 1;
  vol = vol || new Uint8Array(N); gezien = gezien || new Uint8Array(N); rij = rij || new Int32Array(N + 8); lijst = lijst || new Int32Array(N);
  for (let z = 0; z < 2; z++) {
    const raster = z ? b.hard : b.decor, bit = z ? 2 : 1; vol.fill(0); gezien.fill(0); let n = 0, m = 0;
    for (const d of el) { // alleen kijken waar iets staat
      if (losMat(d.mat) || d.staat === 'weg') continue; const [x0, y0, x1, y1] = b.vak(d);
      for (let y = y0; y < y1; y++) { const r = (y >> 1) * B; for (let x = x0, i = y * W + x0; x < x1; x++, i++) if (telt[raster[i]] && !(weg[i] & bit)) { const c = r + (x >> 1); if (!vol[c]) { vol[c] = 1; lijst[m++] = c; } } }
    }
    if (!m) continue;
    for (let j = 0; j < m; j++) { const c = lijst[j], cx = c % B, cy = (c / B) | 0, px = Math.min(W - 1, cx * S + 1); for (let k = 0; k < 5; k++) { const yy = cy * S + 1 - k; if (yy >= 0 && grond[yy * W + px]) { gezien[c] = 1; rij[n++] = c; break; } } }
    while (n) { const c = rij[--n], cx = c % B; let q; if (cx + 1 < B && !gezien[q = c + 1] && vol[q]) { gezien[q] = 1; rij[n++] = q; } if (cx > 0 && !gezien[q = c - 1] && vol[q]) { gezien[q] = 1; rij[n++] = q; } if ((q = c + B) < N && !gezien[q] && vol[q]) { gezien[q] = 1; rij[n++] = q; } if ((q = c - B) >= 0 && !gezien[q] && vol[q]) { gezien[q] = 1; rij[n++] = q; } }
    const over = []; for (let j = 0; j < m; j++) if (!gezien[lijst[j]]) over.push(lijst[j]); over.sort((p, q) => p - q);
    for (const c of over) { const cx = c % B, cy = (c / B) | 0; let k = 0; for (let yy = cy * S; yy < cy * S + S; yy++) for (let xx = cx * S; xx < Math.min(W, cx * S + S); xx++) { const i = yy * W + xx; if (telt[raster[i]] && !(weg[i] & bit)) { k = raster[i]; weg[i] |= bit; if (bit === 2) b.zetPixel(i); } } if (k) los.push({ id: k - 1, x: cx * S + 1, y: cy * S + 1 }); }
  }
  if (!los.length) return; b.telStaat(new Set(los.map((l) => l.id))); b.op('valt', { n: los.length, stukken: los });
}
/** Zelfde gat als hap in src/bouw.js; het grillige randje wordt alleen uitgerekend waar iets staat. */
export function hap(b, HB, losMat, MAT, x, y, r, duw) {
  if (r < 5) return 0; const raak = new Map(), el = b.el, weg = b.weg, D = b.decor, Hd = b.hard; let n = 0;
  const x0 = Math.max(0, Math.floor(x - r)), x1 = Math.min(W - 1, Math.ceil(x + r)), y0 = Math.max(0, Math.floor(y - r)), y1 = Math.min(HB - 1, Math.ceil(y + r)), ver = (r * 0.7 * 1.03) ** 2, gat = new Float64Array(el.length + 1); for (let i = 0; i < el.length; i++) gat[i + 1] = losMat(el[i].mat) ? 0 : MAT[el[i].mat].gat;
  for (let yy = y0; yy <= y1; yy++) for (let xx = x0; xx <= x1; xx++) {
    const i = yy * W + xx, kd = D[i], kh = Hd[i]; if (!kd && !kh) continue; const dx = xx - x, dy = yy - y, dd = dx * dx + dy * dy; if (dd > ver) continue; const w = weg[i], a = kd && !(w & 1) && gat[kd] > 0, h = kh && !(w & 2) && gat[kh] > 0; if (!a && !h) continue;
    const hk = Math.atan2(dy, dx), rafel = 0.9 + 0.07 * Math.sin(hk * 5 + x) + 0.05 * Math.sin(hk * 11 + y);
    if (a) { const q = r * gat[kd] * rafel; if (dd <= q * q) { weg[i] |= 1; raak.set(kd - 1, (raak.get(kd - 1) || 0) + 1); n++; } }
    if (h) { const q = r * gat[kh] * rafel; if (dd <= q * q) { weg[i] |= 2; b.zetPixel(i); raak.set(kh - 1, (raak.get(kh - 1) || 0) + 1); n++; } }
  }
  if (!n) return 0; const delen = []; raak.forEach((aantal, id) => delen.push({ id, aantal }));
  b.op('hap', { x, y, r, duw, delen, vak: { x0, y0, x1, y1 } }); b.los = true; b.telStaat(raak.keys()); return n;
}
