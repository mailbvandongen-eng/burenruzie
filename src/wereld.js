// Het veld: een raster van 1 x 1 (wereldeenheden), y omhoog. 0 = lucht, 1 = aarde, 2 = steen (taai), 3 = huis, 4 = glas.
// Twee percelen in de polder, met water aan beide kanten. Puur rekenwerk (ook voor tests en de computer).

export const W = 2000, H = 1000, WATER = 46;
export const M = { LUCHT: 0, AARDE: 1, STEEN: 2 };
export const TAAI = [0, 1, 0.55, 0, 0];

export function rng(zaad) {
  let a = zaad >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const glad = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };

// Twee percelen in de polder: sloot · straat · huis Blauw · achtertuin | schutting | achtertuin · huis Rood · straat · sloot.
// De grond is een hoogtelijn (geen overhangen), zodat vallende brokken er goed op blijven liggen.
export const SLOOT_BODEM = WATER - 34, BRUG_Y = 88; // de brug ligt op de schuine kanten
export const HUIS_X = [250, W - 450], STRAAT = 170;
export function maakVeld(zaad) {
  const r = rng(zaad), m = new Uint8Array(W * H), h = new Float32Array(W);
  const golven = Array.from({ length: 4 }, (_, i) => ({ a: (22 / (i + 1)) * (0.5 + r()), f: (i + 2) * (0.6 + r() * 0.6) * Math.PI * 2 / W, p: r() * 9 }));
  for (let x = 0; x < W; x++) {
    const rand = Math.min(x, W - 1 - x);
    let y = STRAAT;
    // achtertuinen: zachte bulten (een border, een heuveltje bij de schutting)
    const tuin = glad(470, 560, x) * (1 - glad(W - 560, W - 470, x));
    for (const g of golven) y += tuin * g.a * Math.sin(x * g.f + g.p);
    y += tuin * 26 * Math.exp(-(((x - W / 2) / 160) ** 2));
    y = SLOOT_BODEM + (y - SLOOT_BODEM) * glad(38, 98, Math.abs(x - W / 2)); // sloot tussen de tuinen, met een schuine kant
    // sloot aan de buitenkant
    y = y * glad(55, 110, rand) + (WATER - 34) * (1 - glad(55, 110, rand));
    h[x] = Math.round(y);
  }
  for (let x = 0; x < W; x++) for (let y = 0; y < h[x]; y++) m[y * W + x] = M.AARDE;
  // fundering onder de huizen en de stoep: steen (taai)
  for (const x0 of HUIS_X) vulRechthoek(m, x0 - 6, STRAAT - 26, 212, 26, M.STEEN);
  vulRechthoek(m, 112, STRAAT - 8, 140, 8, M.STEEN); vulRechthoek(m, W - 252, STRAAT - 8, 140, 8, M.STEEN);
  // een paar keien diep in de tuin
  for (let i = 0; i < 5; i++) vulVorm(m, 560 + r() * (W - 1120), 40 + r() * 70, 20 + r() * 30, 12 + r() * 14, M.STEEN, r() * 7, v => v === M.AARDE);
  // plekken in de achtertuinen (per kant)
  const tuinPlek = (x0, x1) => { const uit = []; for (let i = 0; i < 200 && uit.length < 6; i++) { const x = Math.round(x0 + r() * (x1 - x0)); if (uit.every(p => Math.abs(p - x) > 60)) uit.push(x); } return uit; };
  const plekken = [tuinPlek(500, W / 2 - 120), tuinPlek(W / 2 + 120, W - 500)];
  const huizen = [{ team: 0, x0: HUIS_X[0], gy: STRAAT, spiegel: false, hoogte: h }, { team: 1, x0: HUIS_X[1], gy: STRAAT, spiegel: true, hoogte: h }];
  return { m, zaad, plekken, huizen, hoogte: h };
}

// Een grillige vorm vullen (ellips met golvende rand)
export function vulVorm(m, cx, cy, rx, ry, waarde, fase = 0, alleen = null) {
  for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(H - 1, Math.ceil(cy + ry)); y++)
    for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(W - 1, Math.ceil(cx + rx)); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry, hk = Math.atan2(dy, dx);
      let g = 0.8 + 0.12 * Math.sin(hk * 3 + fase) + 0.07 * Math.sin(hk * 7 + fase * 2); g *= g;
      if (dx * dx + dy * dy > g) continue;
      const i = y * W + x; if (alleen && !alleen(m[i])) continue; m[i] = waarde;
    }
}
export function vulRechthoek(m, x0, y0, b, h, waarde) {
  for (let y = Math.max(0, Math.round(y0)); y < Math.min(H, Math.round(y0 + h)); y++)
    for (let x = Math.max(0, Math.round(x0)); x < Math.min(W, Math.round(x0 + b)); x++) m[y * W + x] = waarde;
}
export const vast = (m, x, y) => { x = Math.round(x); y = Math.round(y); return x >= 0 && x < W && y >= 0 && y < H && m[y * W + x] !== 0; };

// Krater: steen is taaier. Geeft het veranderde vak terug.
export function graaf(m, cx, cy, r) {
  const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(W - 1, Math.ceil(cx + r)), y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(H - 1, Math.ceil(cy + r));
  let weg = 0;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * W + x, v = m[i]; if (!v) continue;
    const t = r * TAAI[v]; if ((x - cx) ** 2 + (y - cy) ** 2 <= t * t) { m[i] = 0; weg++; }
  }
  return { x0, y0, x1, y1, weg };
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
