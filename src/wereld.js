// Het veld: een raster van 1 x 1 (wereldeenheden), y omhoog. 0 = lucht, 1 = aarde, 2 = steen (taai).
// Een eiland met heuvels, overhangen en grotten, omringd door water. Puur rekenwerk (ook voor tests en de computer).

export const W = 2000, H = 1000, WATER = 46;
export const M = { LUCHT: 0, AARDE: 1, STEEN: 2 };
export const TAAI = [0, 1, 0.55];

export function rng(zaad) {
  let a = zaad >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const glad = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };

export function maakVeld(zaad) {
  const r = rng(zaad), m = new Uint8Array(W * H);
  // hoogtelijn: grote golven + kleine bobbels, randen lopen af naar zee
  const golven = Array.from({ length: 6 }, (_, i) => ({ a: (150 / (i + 1.3)) * (0.5 + r()), f: (i + 1) * (0.6 + r() * 0.7) * Math.PI * 2 / W, p: r() * 9 }));
  const h = new Float32Array(W);
  for (let x = 0; x < W; x++) {
    let y = 300; for (const g of golven) y += g.a * Math.sin(x * g.f + g.p);
    const rand = Math.min(x, W - 1 - x); y = y * glad(30, 200, rand) + (WATER - 40) * (1 - glad(30, 200, rand));
    h[x] = Math.max(0, Math.min(H - 220, y));
  }
  for (let x = 0; x < W; x++) for (let y = 0; y < Math.round(h[x]); y++) m[y * W + x] = M.AARDE;
  // steen in de diepte
  for (let i = 0; i < 9; i++) vulVorm(m, 150 + r() * (W - 300), 60 + r() * 140, 30 + r() * 70, 16 + r() * 30, M.STEEN, r() * 7, v => v === M.AARDE);
  // grotten en overhangen: uitgeholde vormen net onder de oppervlakte
  for (let i = 0, n = 0; i < 40 && n < 6; i++) {
    const cx = 200 + r() * (W - 400), top = h[Math.round(cx)], rx = 30 + r() * 60, ry = 18 + r() * 26, cy = top - ry - 18 - r() * 90;
    if (cy - ry < WATER + 40) continue; vulVorm(m, cx, cy, rx, ry, M.LUCHT, r() * 7); n++;
  }
  // twee zwevende eilandjes
  for (let i = 0; i < 2; i++) { const cx = 450 + i * 1100 + r() * 100, cy = Math.min(H - 120, h[Math.round(cx)] + 170 + r() * 60); vulVorm(m, cx, cy, 70 + r() * 30, 22 + r() * 8, M.AARDE, r() * 7); }
  // plekken voor figuren, mijnen en vaten: verspreid over het oppervlak
  const plekken = [];
  const vrij = (x) => plekken.every(p => Math.abs(p - x) > 70);
  for (let i = 0; i < 400 && plekken.length < 22; i++) { const x = Math.round(120 + r() * (W - 240)); const y = oppervlak(m, x); if (y > WATER + 30 && vrij(x)) plekken.push(x); }
  return { m, zaad, plekken, hoogte: h };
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
