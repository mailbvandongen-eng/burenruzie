// Het veld: een raster van 1 x 1 (wereldeenheden), y omhoog. 0 = lucht, 1 = aarde, 2 = steen, 3 = toren (onverwoestbaar, je ziet het model), 4 = schuilblok (gemetselde steen).
// Puur rekenwerk, zonder beeld: ook bruikbaar in tests en voor de computerspeler.

export const W = 2000, H = 900, WATER = 46;

export function rng(zaad) {
  let a = zaad >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const glad = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };

// Waar de kampen en de bron staan (vast, zodat beide kanten eerlijk zijn).
export const KAMP_X = [230, W - 230];
export const BRON_X = W / 2;
export const TOREN = { b: 38, h: 92 }; // breedte en hoogte van de toren (steen)

export function maakVeld(zaad) {
  const r = rng(zaad);
  const m = new Uint8Array(W * H);
  // Hoogtelijn: golvende heuvels, vlakke plekken voor de kampen en de bron, kliffen aan de randen.
  const golven = Array.from({ length: 5 }, (_, i) => ({ a: (60 / (i + 1)) * (0.6 + r() * 0.8), f: (i + 1) * (0.9 + r() * 0.6) * Math.PI * 2 / W, p: r() * 7 }));
  const kampH = 420 + r() * 50, bronH = 330 + r() * 60, dal = 250 + r() * 50;
  const h = new Float32Array(W);
  for (let x = 0; x < W; x++) {
    let y = dal; for (const g of golven) y += g.a * Math.sin(x * g.f + g.p);
    // spiegel-achtig maar niet gelijk: midden hoger of lager per zaad
    for (const kx of KAMP_X) { const d = Math.abs(x - kx); const t = 1 - glad(70, 260, d); y = y * (1 - t) + kampH * t; }
    { const d = Math.abs(x - BRON_X); const t = 1 - glad(45, 190, d); y = y * (1 - t) + bronH * t; }
    const rand = Math.min(x, W - 1 - x); y = y * glad(20, 110, rand) + (WATER - 30) * (1 - glad(20, 110, rand));
    h[x] = y;
  }
  for (let x = 0; x < W; x++) { const top = Math.round(h[x]); for (let y = 0; y < top && y < H; y++) m[y * W + x] = 1; }
  // Stenen lagen diep in de grond
  for (let i = 0; i < 6; i++) {
    const cx = 120 + r() * (W - 240), cy = 40 + r() * 130, rx = 30 + r() * 60, ry = 14 + r() * 24;
    vulEllips(m, cx, cy, rx, ry, 2, true, r() * 7);
  }
  // Grotten: alleen onder de grond, niet bij kampen of bron
  let grotten = 0;
  for (let p = 0; p < 40 && grotten < 4; p++) {
    const cx = 160 + r() * (W - 320), rx = 26 + r() * 46, ry = 16 + r() * 18;
    if (KAMP_X.some(k => Math.abs(cx - k) < 190) || Math.abs(cx - BRON_X) < 120) continue;
    const cy = h[Math.round(cx)] - 45 - ry - r() * 70;
    if (cy - ry < WATER + 30) continue;
    vulEllips(m, cx, cy, rx, ry, 0, false); grotten++;
  }
  const veld = { m, zaad, kampen: [], bron: { x: BRON_X, y: Math.round(h[BRON_X]) } };
  // Torens van steen op de kampen
  KAMP_X.forEach((kx, i) => {
    const tx = kx + (i === 0 ? -55 : 55), gy = Math.round(h[Math.round(tx)]);
    vulRechthoek(m, tx - TOREN.b / 2, gy - 6, TOREN.b, TOREN.h + 6, 3);
    veld.kampen.push({ x: kx, y: Math.round(h[kx]), toren: { x: tx, y: gy } });
  });
  // Schuilblokken: gemetselde blokken op het veld, soms twee op elkaar
  const blokken = [];
  for (let p = 0; p < 80 && blokken.length < 9; p++) {
    const x = Math.round(140 + r() * (W - 280));
    if (KAMP_X.some(k => Math.abs(x - k) < 120) || Math.abs(x - BRON_X) < 70 || blokken.some(b => Math.abs(b.x - x) < 110)) continue;
    const y0 = oppervlak(m, x); if (y0 < WATER + 40) continue;
    const b = 22 + Math.round(r() * 14), hoog = 24 + Math.round(r() * 22) + (r() < 0.3 ? 24 : 0);
    // op de laagste kant van de helling zetten, zodat hij niet zweeft
    const grond = Math.min(oppervlak(m, x - b / 2), oppervlak(m, x + b / 2));
    vulRechthoek(m, x - b / 2, grond - 4, b, hoog + (y0 - grond) + 4, 4);
    blokken.push({ x, y: grond, b, h: hoog });
  }
  veld.blokken = blokken;
  return veld;
}

export function vulEllips(m, cx, cy, rx, ry, waarde, alleenAarde, grillig = null) {
  for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(H - 1, Math.ceil(cy + ry)); y++)
    for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(W - 1, Math.ceil(cx + rx)); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry; let grens = 1;
      if (grillig !== null) { const h = Math.atan2(dy, dx); grens = 0.72 + 0.16 * Math.sin(h * 3 + grillig) + 0.08 * Math.sin(h * 7 + grillig * 2) + 0.05 * Math.sin(h * 13 + grillig * 3); grens *= grens; }
      if (dx * dx + dy * dy > grens) continue;
      const i = y * W + x; if (alleenAarde && m[i] !== 1) continue; m[i] = waarde;
    }
}
export function vulRechthoek(m, x0, y0, b, h, waarde) {
  for (let y = Math.max(0, Math.round(y0)); y < Math.min(H, Math.round(y0 + h)); y++)
    for (let x = Math.max(0, Math.round(x0)); x < Math.min(W, Math.round(x0 + b)); x++) m[y * W + x] = waarde;
}

export const vast = (m, x, y) => { x = Math.round(x); y = Math.round(y); return x >= 0 && x < W && y >= 0 && y < H && m[y * W + x] !== 0; };

// Graaf een krater. Steen is taai: alleen het binnenste deel gaat weg. Geeft het vak terug dat veranderd is.
export function graaf(m, cx, cy, r) {
  const rs = r * 0.55, x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(W - 1, Math.ceil(cx + r)), y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(H - 1, Math.ceil(cy + r));
  let weg = 0;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const d2 = (x - cx) ** 2 + (y - cy) ** 2, i = y * W + x;
    if (m[i] === 1 && d2 <= r * r) { m[i] = 0; weg++; } else if ((m[i] === 2 || m[i] === 4) && d2 <= rs * rs) { m[i] = 0; weg++; }
  }
  return { x0, y0, x1, y1, weg };
}

// Losse stukjes die nergens meer aan vastzitten zijn er in dit spel gewoon (zoals zwevende eilandjes): bewust geen instorting.

// Hoogste vaste punt onder (x, y), of -1
export function grondOnder(m, x, y) {
  x = Math.round(x); if (x < 0 || x >= W) return -1;
  for (let yy = Math.min(H - 1, Math.round(y)); yy >= 0; yy--) if (m[yy * W + x]) return yy + 1;
  return -1;
}
export function oppervlak(m, x) { return grondOnder(m, x, H - 1); }

// Compact bewaren (run-length) voor opslaan in localStorage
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
