// Het veld: een raster van 1 x 1 (wereldeenheden), y omhoog, met materialen.
// Van links naar rechts: sloot · stoep · huis Blauw · tuin met schuurtje · schutting · tuin met schuurtje · huis Rood · stoep · sloot.
// Puur rekenwerk, zonder beeld: ook bruikbaar in tests en voor de computerspeler.

export const W = 1500, H = 900, WATER = 46;
export const GROND = 140;          // hoogte van de tuinen en de stoep
export const M = { LUCHT: 0, AARDE: 1, BAKSTEEN: 2, KZS: 3, HOUT: 4, GLAS: 5, DAKPAN: 6, KARTON: 7, TEGEL: 8 };
// Hoe taai: een krater is in dit materiaal zo veel kleiner (1 = gewoon, kleiner = taaier, groter = breekt makkelijk)
export const TAAI = [0, 1, 0.55, 0.75, 0.9, 1.6, 1, 1.15, 0.6];
export const BRANDBAAR = (v) => v === M.HOUT || v === M.KARTON;
export const BOUW = (v) => v >= 2 && v <= 7; // kan instorten

export function rng(zaad) {
  let a = zaad >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const glad = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };

// Maten van een huis (x0 = linkerkant). Rood is het spiegelbeeld: straatkant rechts.
export const HUIS = { b: 240, muur: 10, etage: 50, vloer: 6, dak: 90, pan: 8 };
export const HUIS_X = [205, W - 205 - HUIS.b];

export function maakVeld(zaad) {
  const r = rng(zaad);
  const m = new Uint8Array(W * H);
  // Grond: sloten aan de randen, tuinen met lichte golving
  const h = new Float32Array(W);
  const golf = [r() * 6, r() * 6];
  for (let x = 0; x < W; x++) {
    const rand = Math.min(x, W - 1 - x);
    let y = GROND;
    const tuin = Math.sin(x * 0.011 + golf[0]) * 7 + Math.sin(x * 0.027 + golf[1]) * 3;
    y += tuin * glad(300, 380, rand);
    y = y * glad(95, 135, rand) + 12 * (1 - glad(95, 135, rand)); // talud naar de sloot
    h[x] = y;
  }
  for (let x = 0; x < W; x++) { const top = Math.round(h[x]); for (let y = 0; y < top; y++) m[y * W + x] = M.AARDE; }
  // Stoep: tegels
  for (const [a, b] of [[120, HUIS_X[0]], [HUIS_X[1] + HUIS.b, W - 120]]) vulRechthoek(m, a, GROND - 6, b - a, 6, M.TEGEL);
  const veld = { m, zaad, huizen: [], schuurtjes: [], schutting: null, spawns: [[], []], hoogte: h };
  HUIS_X.forEach((x0, i) => veld.huizen.push(bouwHuis(m, x0, i === 1)));
  // Schuurtjes achter in de tuin, schutting precies in het midden
  for (const [x, spiegel] of [[560, false], [W - 560 - 70, true]]) veld.schuurtjes.push(bouwSchuur(m, x, Math.round(h[x + 35]), spiegel));
  const sy = Math.round(h[W / 2]);
  vulRechthoek(m, W / 2 - 4, sy - 6, 8, 66, M.HOUT); veld.schutting = { x: W / 2, y: sy, h: 60 };
  // Beginplekken: een mengeling van binnen (hooguit twee), de tuin, het schuurtje en het dak
  veld.huizen.forEach((hs, i) => {
    const binnen = (d) => i === 0 ? hs.x0 + d : hs.x0 + HUIS.b - d, uit = i === 0 ? 1 : -1, achter = i === 0 ? hs.x0 + HUIS.b : hs.x0;
    const sch = veld.schuurtjes[i];
    const binnenPlek = [[binnen(50), GROND], [binnen(216), GROND], [binnen(60), GROND + HUIS.etage], [binnen(110), GROND + 2 * HUIS.etage]];
    const buitenPlek = [[achter + uit * (40 + Math.round(r() * 30)), GROND], [achter + uit * (120 + Math.round(r() * 40)), GROND], [sch.x + 35, sch.y + sch.h + 30], [binnen(70 + Math.round(r() * 30)), H - 1], [binnen(170 + Math.round(r() * 20)), H - 1]];
    const meng = (l) => { for (let k = l.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [l[k], l[j]] = [l[j], l[k]]; } return l; };
    const aantalBinnen = 1 + Math.floor(r() * 2);
    veld.spawns[i] = meng([...meng(binnenPlek).slice(0, aantalBinnen), ...meng(buitenPlek).slice(0, 4 - aantalBinnen)]);
  });
  return veld;
}

function bouwHuis(m, x0, spiegel) {
  const { b, muur, etage, vloer, dak, pan } = HUIS, y0 = GROND;
  const X = (d, w = 0) => spiegel ? x0 + b - d - w : x0 + d; // d gemeten vanaf de straatkant
  const R = (d, y, w, hh, v) => vulRechthoek(m, X(d, w), y, w, hh, v);
  const top = y0 + 2 * etage;          // bovenkant zoldervloer
  R(0, y0 - 10, b, 10, M.KZS);                                   // fundering en vloer begane grond
  R(0, y0, muur, 2 * etage, M.BAKSTEEN); R(b - muur, y0, muur, 2 * etage, M.BAKSTEEN); // buitenmuren
  R(muur, y0 + etage - vloer, b - 2 * muur, vloer, M.HOUT); R(0, top - vloer, b, vloer, M.HOUT); // vloeren
  // dak: twee hellingen dakpannen, zolder eronder leeg
  for (let d = -6; d < b + 6; d++) {
    const t = 1 - Math.abs((d - b / 2) / (b / 2 + 6)), hoog = Math.round(t * dak);
    const x = X(d); if (x < 0 || x >= W) continue;
    for (let k = Math.max(0, hoog - pan); k < hoog; k++) m[(top + k) * W + x] = M.DAKPAN;
  }
  // binnenmuur beneden (kalkzandsteen) met deuropening
  R(100, y0, 8, etage - vloer, M.KZS); R(100, y0, 8, 34, M.LUCHT);
  // ramen (glas) in voor- en achtergevel
  for (const v of [y0 + 14, y0 + etage + 12]) { R(0, v, muur, 22, M.GLAS); R(b - muur, v, muur, 22, M.GLAS); }
  // voordeur (hout) aan de straat, achterdeur open naar de tuin
  R(0, y0, muur, 34, M.HOUT); R(b - muur, y0, muur, 34, M.LUCHT);
  // trap: vanuit de keuken (tuinkant) omhoog naar de overloop; gat in de vloer boven het hoge eind
  for (let i = 0; i < 8; i++) R(192 - i * 9, y0, 9, 6 * (i + 1), M.HOUT);
  R(129, y0 + etage - vloer, 56, vloer, M.LUCHT);
  // zolderluik: met een sprong naar boven
  R(150, top - vloer, 46, vloer, M.LUCHT);
  const voorX = spiegel ? x0 + b : x0; // buitenkant van de voorgevel
  return { x0, spiegel, bordje: { x: spiegel ? voorX + 3 : voorX - 3, y: y0 + 2, b: 12, h: 2 * etage - 4, beeldY: y0 + 42 }, deur: { x: voorX, y: y0 }, nok: top + dak };
}

function bouwSchuur(m, x0, y0, spiegel) {
  const b = 70, hh = 46;
  vulRechthoek(m, x0, y0 - 4, b, 4, M.TEGEL);
  vulRechthoek(m, x0, y0, 5, hh, M.HOUT); vulRechthoek(m, x0 + b - 5, y0, 5, hh, M.HOUT);
  vulRechthoek(m, x0 - 4, y0 + hh, b + 8, 6, M.HOUT);
  vulRechthoek(m, spiegel ? x0 + b - 5 : x0, y0, 5, 32, M.LUCHT); // deur open aan de huiskant
  return { x: x0, y: y0, b, h: hh };
}

export function vulRechthoek(m, x0, y0, b, h, waarde) {
  for (let y = Math.max(0, Math.round(y0)); y < Math.min(H, Math.round(y0 + h)); y++)
    for (let x = Math.max(0, Math.round(x0)); x < Math.min(W, Math.round(x0 + b)); x++) m[y * W + x] = waarde;
}

export const vast = (m, x, y) => { x = Math.round(x); y = Math.round(y); return x >= 0 && x < W && y >= 0 && y < H && m[y * W + x] !== 0; };

// Graaf een krater; elk materiaal is anders taai. Geeft het vak terug dat veranderd is.
export function graaf(m, cx, cy, r, alleen = null) {
  const rr = r * 1.6, x0 = Math.max(0, Math.floor(cx - rr)), x1 = Math.min(W - 1, Math.ceil(cx + rr)), y0 = Math.max(0, Math.floor(cy - rr)), y1 = Math.min(H - 1, Math.ceil(cy + rr));
  let weg = 0;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * W + x, v = m[i]; if (!v || (alleen && !alleen(v))) continue;
    const t = r * TAAI[v];
    if ((x - cx) ** 2 + (y - cy) ** 2 <= t * t) { m[i] = 0; weg++; }
  }
  return { x0, y0, x1, y1, weg };
}

// Instorten: bouwdelen die nergens meer (via bouwdelen) aan aarde, tegels of de bodem vastzitten, worden losse brokken.
// Alleen binnen het venster rond een klap; wat de rand van het venster raakt telt als vast.
export function losseBrokken(m, x0, y0, x1, y1) {
  x0 = Math.max(0, Math.floor(x0)); x1 = Math.min(W - 1, Math.ceil(x1)); y0 = Math.max(0, Math.floor(y0)); y1 = Math.min(H - 1, Math.ceil(y1));
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1, gezien = new Uint8Array(bw * bh), brokken = [];
  const stapel = new Int32Array(bw * bh);
  for (let sy = 0; sy < bh; sy++) for (let sx = 0; sx < bw; sx++) {
    const k = sy * bw + sx; if (gezien[k]) continue;
    if (!BOUW(m[(sy + y0) * W + sx + x0])) continue;
    let n = 0, vast_ = false; const pix = []; stapel[n++] = k; gezien[k] = 1;
    while (n) {
      const p = stapel[--n], px = p % bw, py = (p / bw) | 0, x = px + x0, y = py + y0;
      pix.push(x, y, m[y * W + x]);
      if (px === 0 || py === 0 || px === bw - 1 || py === bh - 1 || y === 0) vast_ = true;
      for (let d = 0; d < 4; d++) {
        const qx = px + (d === 0 ? 1 : d === 1 ? -1 : 0), qy = py + (d === 2 ? 1 : d === 3 ? -1 : 0);
        if (qx < 0 || qy < 0 || qx >= bw || qy >= bh) continue;
        const v = m[(qy + y0) * W + qx + x0];
        if (v === M.AARDE || v === M.TEGEL) { vast_ = true; continue; }
        const q = qy * bw + qx; if (gezien[q] || !BOUW(v)) continue;
        gezien[q] = 1; stapel[n++] = q;
      }
    }
    if (!vast_) brokken.push(pix);
  }
  return brokken;
}

export function grondOnder(m, x, y) {
  x = Math.round(x); if (x < 0 || x >= W) return -1;
  for (let yy = Math.min(H - 1, Math.round(y)); yy >= 0; yy--) if (m[yy * W + x]) return yy + 1;
  return -1;
}
export function oppervlak(m, x) { return grondOnder(m, x, H - 1); }

export function inpakken(m) {
  const uit = []; let v = m[0], n = 0;
  for (let i = 0; i < m.length; i++) { if (m[i] === v && n < 65535) n++; else { uit.push(v, n); v = m[i]; n = 1; } }
  uit.push(v, n); return uit.join(',');
}
export function uitpakken(s) {
  const d = s.split(',').map(Number), m = new Uint8Array(W * H); let p = 0;
  for (let i = 0; i < d.length; i += 2) { m.fill(d[i], p, p + d[i + 1]); p += d[i + 1]; }
  return m;
}
