// De computerspeler. Rekent schoten vooruit met dezelfde natuurkunde als het spel en kiest de beste zet.
// Moeilijkheid: 1 = makkelijk (mikt slordig, koopt weinig), 2 = normaal, 3 = moeilijk (mikt scherp, koopt slim).
import { WAPENS, SOORTEN, LIJF, MAX_FIGUREN, TOREN, TOREN_SCHADE, VOLGORDE } from './regels.js';

const RUIS = { 1: { hoek: 0.11, kracht: 0.09 }, 2: { hoek: 0.04, kracht: 0.035 }, 3: { hoek: 0.012, kracht: 0.012 } };

// Geschatte waarde van een inslag op (x, y)
function waarde(spel, team, wapen, p) {
  const w = WAPENS[wapen]; let s = 0;
  if (p.water || p.lucht) return -5;
  const R = w.straal * 1.45 + 12;
  for (const u of spel.levend()) {
    const d = Math.hypot(u.x - p.x, u.y + LIJF / 2 - p.y);
    let dmg = u === p.eenheid ? (w.voltreffer || w.schade) : d < R ? w.schade * Math.pow(1 - d / R, 0.7) : 0;
    if (dmg < 1) continue;
    dmg = Math.min(dmg, u.hp);
    if (u.team === team) s -= dmg * 1.6 + (dmg >= u.hp ? 50 : 0);
    else s += dmg + (dmg >= u.hp ? 35 : 0) + (u.y < 120 ? dmg * 0.2 : 0);
  }
  for (const t of spel.teams) {
    const tw = t.kamp.toren, cx = tw.x, cy = tw.y + TOREN.h / 2;
    const dx = Math.max(0, Math.abs(p.x - cx) - TOREN.b / 2), dy = Math.max(0, Math.abs(p.y - cy) - TOREN.h / 2), d = Math.hypot(dx, dy);
    if (d >= R) continue;
    const dmg = Math.min(t.vlag, w.schade * TOREN_SCHADE * Math.pow(1 - d / R, 0.6));
    s += t.nr === team ? -dmg * 1.5 : dmg * 0.9 + (dmg >= t.vlag ? 200 : 0);
  }
  return s;
}

export function besteSchot(spel, e, wapen, fijn = true, grof = false) {
  const sx = e.x, sy = e.y + 18; let beste = null;
  const doel = (h, k) => {
    const p = spel.baan(sx + Math.cos(h) * 14, sy + Math.sin(h) * 14, h, k, wapen, grof ? 3.5 : 6, e.id);
    const v = waarde(spel, e.team, wapen, p);
    if (!beste || v > beste.v) beste = { v, hoek: h, kracht: k, wapen, p };
  };
  for (let h = 0.05; h < Math.PI - 0.04; h += grof ? 0.11 : 0.07) for (let k = 0.2; k <= 1.001; k += grof ? 0.1 : 0.065) doel(h, k);
  if (fijn && beste && beste.v > 0) {
    const b0 = { ...beste };
    for (let dh = -0.06; dh <= 0.06; dh += 0.015) for (let dk = -0.05; dk <= 0.05; dk += 0.0125) { const k = b0.kracht + dk; if (k > 0.1 && k <= 1) doel(b0.hoek + dh, k); }
  }
  return beste;
}

// De computer tijdens zijn beurt: eerst kopen en een strijder kiezen, dan 15 seconden live spelen.
export class Computer {
  constructor(spel) { this.spel = spel; this.denk = 0; this.vast = 0; this.vorigeX = null; this.loopTot = 0; this.richting = 0; }

  // Kamp: kopen en de beste strijder kiezen. Geeft het id van de strijder.
  kamp() {
    const s = this.spel, team = s.beurt.team, t = s.teams[team], niveau = s.moeilijk, eigen = s.levend(team);
    if (eigen.length < Math.min(MAX_FIGUREN, niveau + 2) && t.goud >= 70) s.koop('strijder', VOLGORDE[Math.floor(Math.random() * 4)]);
    if (niveau >= 2 && t.goud >= 80) s.koop('katapult');
    if (niveau >= 3 && t.goud >= 120) s.koop('blijde');
    let beste = null;
    for (const e of s.levend(team)) {
      let v;
      const vijand = s.levend(1 - team).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0];
      const afstand = vijand ? Math.abs(vijand.x - e.x) : 999;
      if (e.soort === 'ridder' || e.soort === 'barbaar' && afstand < 120) v = 60 - afstand * 0.12;
      else { const z = besteSchot(s, e, SOORTEN[e.soort].wapens[0], false, true); v = z ? z.v : 0; }
      if (e.soort === 'magier' && s.levend(team).some(u => u.hp < u.max * 0.6 && Math.hypot(u.x - e.x, u.y - e.y) < 150)) v += 25;
      v += Math.random() * 8;
      if (!beste || v > beste.v) beste = { v, id: e.id };
    }
    return beste.id;
  }

  // Eén stap tijdens de actie. Geeft { lopen: -1|0|1 } terug en doet zelf de aanvallen.
  stap(dt) {
    const s = this.spel, e = s.actief(); if (!e || !s.inActie()) return { lopen: 0 };
    const team = e.team, b = s.beurt, niveau = s.moeilijk;
    const vijanden = s.levend(1 - team), dichtst = vijanden.sort((a, c) => Math.abs(a.x - e.x) - Math.abs(c.x - e.x))[0];
    // vastgelopen tegen een wand? springen
    if (this.richting && !e.vliegt) { if (this.vorigeX !== null && Math.abs(e.x - this.vorigeX) < 0.05) this.vast += dt; else this.vast = 0; if (this.vast > 0.35) { s.spring(); this.vast = 0; } }
    this.vorigeX = e.x;
    // laatste seconden: wegwezen bij de vijand
    if (b.tijd < 2.2 && dichtst && Math.abs(dichtst.x - e.x) < 120) { this.richting = -Math.sign(dichtst.x - e.x) || 1; return { lopen: this.richting }; }
    this.denk -= dt; if (this.loopTot > 0) { this.loopTot -= dt; if (this.denk > 0) return { lopen: this.richting }; }
    if (this.denk > 0) return { lopen: this.richting };
    this.denk = 0.25; this.richting = 0;
    const r = { 1: { hoek: 0.1, kracht: 0.08 }, 2: { hoek: 0.04, kracht: 0.035 }, 3: { hoek: 0.015, kracht: 0.015 } }[niveau] || { hoek: 0.04, kracht: 0.035 };
    const g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    // zware wapens uit de voorraad eerst
    for (const w of ['blijde', 'katapult']) if (s.klaarVoor(w) === 1) {
      const z = besteSchot(s, e, w, false, true);
      if (z && z.v > 25) { this.schiet(w, z, r, g); this.denk = 0.8; return { lopen: 0 }; }
    }
    if (e.soort === 'ridder') {
      const doel = dichtst; const toren = s.teams[1 - team].kamp.toren;
      const naarToren = !doel || Math.abs(toren.x - e.x) < Math.abs(doel.x - e.x) - 40;
      const tx = naarToren ? toren.x : doel.x;
      if (Math.abs(tx - e.x) < (naarToren ? 30 : 26) && (naarToren || Math.abs(doel.y - e.y) < 24)) { e.kijk = Math.sign(tx - e.x) || e.kijk; s.slaan(); this.denk = 0.15; return { lopen: 0 }; }
      this.richting = Math.sign(tx - e.x); this.denk = 0.1; return { lopen: this.richting };
    }
    if (e.soort === 'magier' && s.klaarVoor('genezen') === 1 && s.levend(team).some(u => u.hp < u.max * 0.6 && Math.hypot(u.x - e.x, u.y - e.y) <= WAPENS.genezen.bereik)) { s.genees(); this.denk = 0.6; return { lopen: 0 }; }
    const wapen = SOORTEN[e.soort].wapens[0];
    if (s.klaarVoor(wapen) === 1) {
      const z = besteSchot(s, e, wapen, false, true);
      if (z && z.v > 6) { this.schiet(wapen, z, r, g); this.denk = 0.45; return { lopen: 0 }; }
      // niets te raken van hier: een stuk lopen
      if (dichtst) { this.richting = Math.abs(dichtst.x - e.x) < 70 ? -Math.sign(dichtst.x - e.x) : Math.sign(dichtst.x - e.x); this.loopTot = 0.9; this.denk = 0.9; return { lopen: this.richting }; }
    }
    if (s.klaarVoor(wapen) < 0 && dichtst) { this.richting = -Math.sign(dichtst.x - e.x) || 1; this.denk = 0.5; return { lopen: this.richting }; } // op: terugtrekken
    return { lopen: 0 };
  }
  schiet(w, z, r, g) { this.spel.vuur(z.hoek + g() * r.hoek, Math.min(1, Math.max(0.1, z.kracht + g() * r.kracht)), w); }
}
