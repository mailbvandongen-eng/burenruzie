// Het veld: een raster van 1 x 1 (wereldeenheden), y omhoog. 0 = lucht, 1 = aarde, 2 = steen (taai), 3 = bouw, 4 = glas.
// Van links naar rechts: de buitenmuur van het huis, de achtertuin met tegels, de dwarsschutting, het speelveld en de parkeerplaats met de ME. Puur rekenwerk.

export const W = 1320, H = 1000, WATER = -400; // geen water meer in het spel; vallen kan niet, de bodem is van steen
export const BODEM = 34, SCHUTTING_X = 326;
export const M = { LUCHT: 0, AARDE: 1, STEEN: 2 };
export const TAAI = [0, 1, 0.55, 0, 0];

export function rng(zaad) {
  let a = zaad >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const glad = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };

export const HUIS_B = 84, STRAAT = 170; // de buitenmuur loopt links het beeld uit en houdt op bij HUIS_B
export const DAK = [84, 180]; // de overkapping tegen het huis
// de uitsparing van de iPhone bedekt helemaal uitgezoomd 63 eenheden aan de zijkant (Bob 31-12): links staat daar de muur, rechts komt niemand voorbij GRENS_R
export const GRENS_L = 66, GRENS_R = W - 66;
export const RUBBER = [746, 1186], PARK = [366, 640], PAD = 1204; // naar de luchtfoto: achter de tuin eerst de parkeerplaats, dan gras, de groene rubbervloer en het pad waar de ME staat
export function maakVeld(zaad) {
  const r = rng(zaad), m = new Uint8Array(W * H), h = new Float32Array(W);
  const golven = Array.from({ length: 4 }, (_, i) => ({ a: (11 / (i + 1)) * (0.4 + r()), f: (i + 2) * (0.6 + r() * 0.6) * Math.PI * 2 / W, p: r() * 9 }));
  for (let x = 0; x < W; x++) {
    let y = STRAAT; const gras = glad(650, 676, x) * (1 - glad(716, 744, x)); // alleen het grasveldje bolt een beetje; tuin, rubbervloer en parkeerplaats zijn vlak
    for (const g of golven) y += gras * 0.6 * g.a * Math.sin(x * g.f + g.p);
    h[x] = Math.round(y);
  }
  for (let x = 0; x < W; x++) for (let y = 0; y < h[x]; y++) m[y * W + x] = y < BODEM ? M.STEEN : M.AARDE;
  // fundering, tegels in de tuin, rubbervloer en klinkers: steen (taai)
  vulRechthoek(m, 0, STRAAT - 26, HUIS_B + 4, 26, M.STEEN); vulRechthoek(m, HUIS_B + 4, STRAAT - 7, SCHUTTING_X + 38 - HUIS_B - 4, 7, M.STEEN); vulRechthoek(m, PARK[0], STRAAT - 8, PARK[1] - PARK[0], 8, M.STEEN); vulRechthoek(m, RUBBER[0], STRAAT - 6, RUBBER[1] - RUBBER[0], 6, M.STEEN); vulRechthoek(m, PAD, STRAAT - 8, W - PAD, 8, M.STEEN);
  for (let i = 0; i < 5; i++) vulVorm(m, 120 + r() * (W - 240), 50 + r() * 60, 20 + r() * 30, 12 + r() * 14, M.STEEN, r() * 7, v => v === M.AARDE);
  const plek = (x0, x1, mij, ruim = 34, uiteen = 48) => { const uit = []; for (let i = 0; uit.length < 4 && i < 4000; i++) { const x = Math.round(x0 + r() * (x1 - x0)), krap = Math.max(18, uiteen - i / 12); if (!mij.some(q => Math.abs(q - x) < ruim) && uit.every(p => Math.abs(p - x) > krap)) uit.push(x); } return uit; }; // lukt het niet, dan mag het steeds iets dichter op elkaar
  // vaste hoogtes: links begint er één op de overkapping, rechts één op het klimtoestel en één bij de schommel; de rest staat verspreid
  const plekken = [plek(DAK[1] + 26, SCHUTTING_X - 14, [HUIS_B + 146], 18, 36), [Math.round(790 + r() * 60), ...plek(PARK[1] + 20, GRENS_R - 14, [788, 818, 848, 1036, 1112, 1226], 30, 60).slice(0, 2)]]; plekken[0].splice(3); const hoog = [Math.round(DAK[0] + 22 + r() * 44), Math.round(1052 + r() * 44)];
  for (const t of [0, 1]) plekken[t].splice(1, 0, { x: hoog[t], hoog: true });
  return { m, zaad, plekken, huizen: [{ team: 0, gy: STRAAT, hoogte: h }, { team: 1, plein: true, gy: STRAAT, hoogte: h }], hoogte: h };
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
  for (let y = Math.max(BODEM, y0); y <= y1; y++) for (let x = x0; x <= x1; x++) {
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
