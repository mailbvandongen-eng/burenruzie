// Alles wat op het veld staat. Twee soorten (keuze Bob 31-12):
//  - vast spul (schuttingen, haag, buitenmuur, muurtjes, klimtoestel): een klap slaat er een gat in, net als in de grond; de rest blijft staan
//  - losse spullen (barbecue, auto, schommel): raken schade en vliegen dan in één keer weg
// Er blijft nooit puin liggen. Puur rekenwerk: geen beeld.
import { W, H, SCHUTTING_X, HUIS_B, PARKEER } from './wereld.js';

export const HB = 420; // hoogte van het gatenmasker; hoger staat er niets
// gat: hoe groot het gat is ten opzichte van de klap · hard: houdt figuren en vuurwerk tegen · sterkte: schade die een los ding verdraagt
export const MAT = {
  latten: { gat: 0.64, brandt: true }, haag: { gat: 0.7, brandt: true },
  hout: { gat: 0.8, hard: true, brandt: true }, baksteen: { gat: 0.62, hard: true }, pannen: { gat: 0.7, hard: true }, beton: { gat: 0.45, hard: true },
  los: { sterkte: 14, brandt: true }, wagen: { sterkte: 85 },
};
export const losMat = mat => mat === 'los' || mat === 'wagen';

// Losse spullen: [breedte, hoogte, sterkte]
const DING = {
  trampoline: [61, 20, 20], bbq: [21, 27, 14], gasfles: [11, 16, 10], tuinset: [50, 23, 14], speelauto: [30, 14, 18], parkbank: [34, 20, 24],
  lantaarn: [22, 100, 44], boom: [93, 144, 70], schommel: [140, 92, 72], draaimolen: [112, 76, 78], glijbaan: [86, 60, 60], auto_a: [68, 25, 55], waterkanon: [150, 74, 85],
};

// ---------- de achtertuin: links alleen de buitenmuur van het huis, dan de tuin met rondom de schutting ----------
function tuinPlan(team, gy) {
  const delen = [], zet = (x, y, w, h, soort, mat, tex) => delen.push({ soort, mat, x: x + w / 2, y: y + h / 2, w, h, team, tex });
  const g = gy - 1, ding = (k, x) => { const [w, h, sterkte] = DING[k]; zet(x, g, w, h, 'buiten', 'los', 's_' + k); delen.at(-1).sterkte = sterkte; };
  // buitenmuur in blokken, met een plat dak; loopt links het beeld uit
  for (let r = 0; r < 4; r++) for (const [c, x] of [[2, -93], [0, -62], [1, -31]]) zet(HUIS_B + x, g + r * 33, 31, 33, 'muur', 'baksteen', `gevel_${r}_${c}`);
  for (const [c, x] of [[0, -98], [0, -62], [1, -26]]) zet(HUIS_B + x, g + 132, 36, 13, 'dak', 'pannen', 'kopdak_' + c);
  // de schutting langs de hele tuin (achter de figuren), met de poort bij de dwarsschutting
  const n = Math.floor((SCHUTTING_X - HUIS_B - 42) / 22); for (let i = 0; i < n; i++) zet(HUIS_B + i * 22, g, 22, 66, 'tuinhek', 'latten', i === 4 ? 'tuin_schep' : i % 4 === 2 ? 'tuin_paal' : 'tuin_' + (i * 5 + (i >> 2)) % 4);
  zet(HUIS_B + n * 22, g, SCHUTTING_X - HUIS_B - n * 22, 72, 'tuinhek', 'latten', 'tuin_poort');
  for (let i = 0; i < 4; i++) zet(HUIS_B + 2 + i * 44, g, 44, 14, 'gras', 'latten', i % 2 ? 's_grasrand_b' : 's_grasrand');
  ding('gasfles', HUIS_B + 4); ding('bbq', HUIS_B + 16); ding('tuinset', HUIS_B + 40); ding('speelauto', HUIS_B + 116); ding('trampoline', HUIS_B + 146);
  // tuinmuurtje: dekking voor wie erachter staat; je springt eroverheen
  for (const x of [HUIS_B + 96]) { zet(x, g - 1, 14, 13, 'muurtje', 'baksteen', 'muurtje_onder'); zet(x, g + 12, 14, 13, 'muurtje', 'baksteen', 'muurtje_boven'); }
  // de dwarsschutting tussen tuin en speelveld: dicht, daar moet je overheen of doorheen
  for (const [k, dx] of [[0, 0], [1, 18]]) for (let v = 0; v < 2; v++) zet(SCHUTTING_X + dx, g + v * 33, 18, 33, 'schutting', 'hout', `dwars_${v}_${k}`);
  return delen;
}

// ---------- de overkant: het speelveld en de parkeerplaats met de ME (x is gewoon de plek in het veld) ----------
function pleinPlan(team, gy, hoogte) {
  const delen = [], zet = (x, y, w, h, soort, mat, tex) => delen.push({ soort, mat, x: x + w / 2, y: y + h / 2, w, h, team, tex });
  const grond = (x, w) => Math.min(hoogte[Math.round(x)], hoogte[Math.min(W - 1, Math.round(x + w))], hoogte[Math.round(x + w / 2)]) - 1;
  const ding = (k, x, mat = 'los') => { const [w, h, sterkte] = DING[k]; zet(x, grond(x, w), w, h, 'buiten', mat, 's_' + k); delen.at(-1).sterkte = sterkte; };
  // langs het speelveld een haag, langs de parkeerplaats de grijze straatschutting
  for (let i = 0, x = SCHUTTING_X + 38; x < PARKEER - 20; i++, x += 62) zet(x, grond(x, 66), 66, 40, 'haag', 'haag', i % 2 ? 's_haag_b' : 's_haag');
  for (let i = 0, x = PARKEER - 6; x < W; i++, x += 22) zet(x, grond(x, Math.min(22, W - 1 - x)), 22, 56, 'tuinhek', 'latten', 'straat_' + (i * 2 + (i >> 2)) % 3);
  ding('boom', SCHUTTING_X + 44); ding('parkbank', SCHUTTING_X + 104); ding('lantaarn', SCHUTTING_X + 134);
  // op de rubbervloer: schommel, draaimolen en het houten klimtoestel met glijbaan
  ding('schommel', 480); ding('draaimolen', 606);
  const y = Math.max(grond(722, 10), grond(798, 10)); zet(722, y, 10, 62, 'paal', 'hout', 'speel_paal'); zet(798, y, 10, 62, 'paal', 'hout', 'speel_paal'); zet(722, y + 62, 86, 10, 'plank', 'hout', 'speel_plank'); ding('glijbaan', 803); delen.at(-1).y += 8;
  // de parkeerplaats: een oranje auto en het waterkanon van de ME, met een betonblok als dekking
  zet(PARKEER + 4, grond(PARKEER + 4, 44), 44, 22, 'blok', 'beton', 'beton'); ding('auto_a', PARKEER + 14); ding('waterkanon', W - 152, 'wagen');
  return delen;
}

export class Bouw {
  constructor(huizen, grond, water) {
    this.grond = grond; this.water = water; this.n = 0; this.los = false; this.wacht = 0; this.el = [];
    for (const h of huizen) for (const d of h.plein ? pleinPlan(h.team, h.gy, h.hoogte) : tuinPlan(h.team, h.gy)) { d.id = this.el.length; d.staat = 'vast'; d.schade = 0; d.a = 0; this.el.push(d); }
    this.weg = new Uint8Array(W * HB);                        // gaten: bit 1 in het decor, bit 2 in wat hard is
    this.decor = new Uint16Array(W * HB); this.hard = new Uint16Array(W * HB); // welk deel zit op deze pixel (nummer + 1)
    this.op = () => { };
  }
  koppelMasker(m) { this.m = m; }
  vak(d) { return [Math.max(0, Math.round(d.x - d.w / 2)), Math.max(0, Math.round(d.y - d.h / 2)), Math.min(W, Math.round(d.x + d.w / 2)), Math.min(HB, Math.round(d.y + d.h / 2))]; }
  // alles opnieuw op het raster zetten: na het begin en na het terugzetten van een toestand
  bouwWereld() {
    this.decor.fill(0); this.hard.fill(0);
    for (const d of this.el) { if (losMat(d.mat) || d.staat === 'weg') continue; const r = MAT[d.mat].hard ? this.hard : this.decor, [x0, y0, x1, y1] = this.vak(d); for (let y = y0; y < y1; y++) r.fill(d.id + 1, y * W + x0, y * W + x1); }
    if (this.m) for (let i = 0; i < W * HB; i++) this.zetPixel(i);
  }
  zetPixel(i) { const g = this.grond[i]; this.m[i] = g ? g : this.hard[i] && !(this.weg[i] & 2) ? 3 : 0; }
  grondVeranderd() { }

  toestand() { const uit = []; let v = this.weg[0], n = 0; for (const q of this.weg) { if (q === v) n++; else { uit.push(v, n); v = q; n = 1; } } uit.push(v, n); return { el: this.el.map(d => [d.staat, Math.round(d.schade * 100) / 100]), weg: uit.join(','), n: this.n, los: this.los, wacht: this.wacht }; }
  zetToestand(t) { t.el.forEach(([staat, schade], i) => Object.assign(this.el[i], { staat, schade })); const q = t.weg.split(',').map(Number); for (let i = 0, p = 0; i < q.length; i += 2) { this.weg.fill(q[i], p, p + q[i + 1]); p += q[i + 1]; } this.n = t.n || 0; this.los = !!t.los; this.wacht = t.wacht || 0; this.bouwWereld(); this.op('gaten', null); }
  herstart(t) { this.m.set(this.grond); this.zetToestand(t); }
  rnd() { this.n = (this.n * 1103515245 + 12345) % 2147483648; return this.n / 2147483648; }

  afstand(d, x, y) { return Math.hypot(Math.max(0, Math.abs(x - d.x) - d.w / 2), Math.max(0, Math.abs(y - d.y) - d.h / 2)); }

  // ---------- een klap ----------
  ontplof(x, y, straal, kracht, duw) {
    // losse spullen: schade naar afstand, en genoeg is genoeg
    const R = straal * 1.5 + 10;
    for (const d of this.el) if (d.staat === 'vast' && losMat(d.mat)) { const a = this.afstand(d, x, y); if (a > R) continue; d.schade += kracht * Math.pow(1 - a / R, 0.65); if (d.schade >= d.sterkte) this.blaasWeg(d, x, y, duw); }
    this.hap(x, y, Math.min(straal, kracht * 1.15), duw);
    this.kijkGrond(x, y, duw);
  }
  // Een rond, wat rafelig gat in alles wat vaststaat
  hap(x, y, r, duw = 200) {
    if (r < 5) return 0; const raak = new Map(); let n = 0;
    const x0 = Math.max(0, Math.floor(x - r)), x1 = Math.min(W - 1, Math.ceil(x + r)), y0 = Math.max(0, Math.floor(y - r)), y1 = Math.min(HB - 1, Math.ceil(y + r));
    for (let yy = y0; yy <= y1; yy++) for (let xx = x0; xx <= x1; xx++) {
      const i = yy * W + xx, dx = xx - x, dy = yy - y, hk = Math.atan2(dy, dx), rafel = 0.9 + 0.07 * Math.sin(hk * 5 + x) + 0.05 * Math.sin(hk * 11 + y), dd = dx * dx + dy * dy;
      for (const [raster, bit] of [[this.decor, 1], [this.hard, 2]]) { const k = raster[i]; if (!k || this.weg[i] & bit) continue; const d = this.el[k - 1], q = r * MAT[d.mat].gat * rafel; if (dd > q * q) continue; this.weg[i] |= bit; if (bit === 2) this.zetPixel(i); raak.set(k - 1, (raak.get(k - 1) || 0) + 1); n++; }
    }
    if (!n) return 0;
    this.op('hap', { x, y, r, duw, delen: [...raak].map(([id, aantal]) => ({ id, aantal })), vak: { x0, y0, x1, y1 } });
    this.los = true; this.telStaat(raak.keys()); return n;
  }
  // Wat nergens meer aan vastzit, valt: het verdwijnt met een wolk splinters. Op een raster van 2 bij 2, los voor decor en hard.
  kijkSteun() {
    const S = 2, B = Math.ceil(W / S), HH = Math.floor(HB / S), los = [];
    for (const [raster, bit] of [[this.decor, 1], [this.hard, 2]]) {
      const vol = new Uint8Array(B * HH), gezien = new Uint8Array(B * HH), rij = []; for (let y = 0; y < HH * S; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (raster[i] && !(this.weg[i] & bit)) vol[((y / S) | 0) * B + ((x / S) | 0)] = 1; }
      for (let cy = 0; cy < HH; cy++) for (let cx = 0; cx < B; cx++) if (vol[cy * B + cx]) { let g = false; const px = Math.min(W - 1, cx * S + 1); for (let k = 0; k < 5 && !g; k++) { const yy = cy * S + 1 - k; if (yy >= 0 && this.grond[yy * W + px]) g = true; } if (g) { gezien[cy * B + cx] = 1; rij.push(cx, cy); } }
      while (rij.length) { const cy = rij.pop(), cx = rij.pop(); for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) if (nx >= 0 && ny >= 0 && nx < B && ny < HH && !gezien[ny * B + nx] && vol[ny * B + nx]) { gezien[ny * B + nx] = 1; rij.push(nx, ny); } }
      for (let cy = 0; cy < HH; cy++) for (let cx = 0; cx < B; cx++) { if (gezien[cy * B + cx] || !vol[cy * B + cx]) continue; let k = 0; for (let yy = cy * S; yy < cy * S + S; yy++) for (let xx = cx * S; xx < Math.min(W, cx * S + S); xx++) { const i = yy * W + xx; if (raster[i] && !(this.weg[i] & bit)) { k = raster[i]; this.weg[i] |= bit; if (bit === 2) this.zetPixel(i); } } if (k) los.push({ id: k - 1, x: cx * S + 1, y: cy * S + 1 }); }
    }
    if (!los.length) return; this.telStaat(new Set(los.map(l => l.id))); this.op('valt', { n: los.length, stukken: los });
  }
  // een deel telt als weg als er bijna niets van over is (de computer zoekt dan geen dekking meer bij dat muurtje)
  telStaat(ids) {
    for (const id of ids) { const d = this.el[id]; if (d.staat !== 'vast') continue; const bit = MAT[d.mat].hard ? 2 : 1, [x0, y0, x1, y1] = this.vak(d); let n = 0, over = 0; for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) { n++; if (!(this.weg[y * W + x] & bit)) over++; } if (over < n * 0.3) d.staat = 'kapot'; }
  }
  blaasWeg(d, ex, ey, duw = 300) { // een los ding vliegt weg en is weg
    d.staat = 'kapot'; const dx = d.x - ex, dy = d.y - ey + 14, l = Math.hypot(dx, dy) || 1, v = Math.min(420, 140 + duw * 0.45);
    this.op('breek', { id: d.id, x: d.x, y: d.y, mat: d.mat, vx: dx / l * v, vy: Math.abs(dy / l) * v * 0.6 + 170 });
  }
  // kuil onder een los ding: staat het niet meer stevig, dan gaat het mee
  kijkGrond(x, y, duw) {
    for (const d of this.el) { if (d.staat !== 'vast' || !losMat(d.mat) || Math.abs(d.x - x) > d.w / 2 + 90) continue; const smal = d.tex === 's_boom' || d.tex === 's_lantaarn' ? 5 : d.w * 0.4, onder = Math.round(d.y - d.h / 2) - (d.tex === 's_glijbaan' ? 8 : 0); let n = 0, steun = 0; for (let xx = d.x - smal; xx <= d.x + smal; xx += 2) { const px = Math.round(xx); if (px < 0 || px >= W) continue; n++; for (let k = 0; k < 9; k++) if (this.grond[Math.max(0, onder - k) * W + px]) { steun++; break; } } if (n && steun < n * 0.55) this.blaasWeg(d, x, y, duw); }
  }
  // Vuur op deze plek: hout, haag en losse spullen branden weg. Geeft een brandbare plek in de buurt terug (daar kan het vuur heen).
  brand(x, y, mate = 0.6) {
    let buur = null, af = 60;
    for (const d of this.el) {
      if (d.staat !== 'vast' || !MAT[d.mat].brandt) continue; const a = this.afstand(d, x, y);
      if (a < 12) { if (losMat(d.mat)) { d.schade += d.sterkte * mate; if (d.schade >= d.sterkte) this.blaasWeg(d, x, y - 12, 60); } }
      else if (a < af) { af = a; buur = { x: d.x + Math.sign(x - d.x) * Math.min(d.w / 3, Math.abs(x - d.x)), y: d.y - d.h / 2 + 4 }; }
    }
    this.hapHout(x, y + 6, 20 * mate); return buur;
  }
  hapHout(x, y, r) { const i = Math.max(0, Math.min(HB - 1, Math.round(y))) * W + Math.max(0, Math.min(W - 1, Math.round(x))), k = this.hard[i] || this.decor[i]; if (k && MAT[this.el[k - 1].mat].brandt) this.hap(x, y, r, 40); }
  // hooguit tien keer per tel kijken wat er los hangt: een regen van sterren slaat veel gaatjes tegelijk
  stap() { if (this.los && ++this.wacht >= 12) { this.wacht = 0; this.los = false; this.kijkSteun(); } }
  delen() { return this.el.filter(d => d.staat === 'vast' || !losMat(d.mat) && d.staat !== 'weg'); }
}
