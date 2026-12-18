// De computerspeler. Rekent schoten vooruit met dezelfde natuurkunde als het spel.
// Per beurt: kijk vanaf een paar plekken wat het beste schot is, loop daarheen, mik zichtbaar en schiet. Niet meer.
// Moeilijkheid: 1 = makkelijk (mikt slordig), 2 = normaal, 3 = moeilijk (mikt scherp).
import { WAPENS, LIJF } from './regels.js';
import { grondOnder, vast } from './wereld.js';

export const RUIS = { 1: { hoek: 0.1, kracht: 0.08 }, 2: { hoek: 0.035, kracht: 0.03 }, 3: { hoek: 0.012, kracht: 0.012 } };

// Geschatte waarde van een inslag op p
function waarde(spel, team, wapen, p, vanaf) {
  const w = WAPENS[wapen]; let s = 0;
  if (p.water || p.lucht) return -5;
  const R = w.straal * 1.45 + 12, keer = w.kogels ? 2.2 : 1;
  for (const u of spel.levend()) {
    const ux = u === vanaf.e ? vanaf.x : u.x, uy = u === vanaf.e ? vanaf.y : u.y;
    const d = Math.hypot(ux - p.x, uy + LIJF / 2 - p.y);
    let dmg = (u === p.eenheid ? (w.voltreffer || w.schade) : d < R ? w.schade * Math.pow(1 - d / R, 0.7) : 0) * keer;
    if (dmg < 1) continue;
    dmg = Math.min(dmg, u.hp);
    if (u.team === team) s -= dmg * 1.8 + (dmg >= u.hp ? 60 : 0);
    else s += dmg + (dmg >= u.hp ? 40 : 0) + (uy < 120 ? dmg * 0.3 : 0);
  }
  return s;
}

export function besteSchot(spel, e, wapen, vanaf = { e, x: e.x, y: e.y }) {
  const sx = vanaf.x, sy = vanaf.y + 18; let beste = null;
  const ox = e.x, oy = e.y; e.x = vanaf.x; e.y = vanaf.y; // even daar zetten, zodat de baan klopt
  const doel = (h, k) => {
    const p = spel.baan(sx, sy, h, k, wapen, 5, e.id);
    const v = waarde(spel, e.team, wapen, p, vanaf);
    if (!beste || v > beste.v) beste = { v, hoek: h, kracht: k, wapen, p };
  };
  const recht = !!WAPENS[wapen].kogels;
  for (let h = -0.5; h < Math.PI + 0.5; h += recht ? 0.03 : 0.09) for (let k = recht ? 1 : 0.2; k <= 1.001; k += 0.09) doel(h, k);
  if (beste && beste.v > 0) { const b0 = { ...beste }; for (let dh = -0.05; dh <= 0.051; dh += 0.0125) for (let dk = recht ? 0 : -0.05; dk <= (recht ? 0 : 0.051); dk += 0.0125) { const k = b0.kracht + dk; if (k > 0.1 && k <= 1) doel(b0.hoek + dh, k); } }
  e.x = ox; e.y = oy;
  return beste;
}

export class Computer {
  constructor(spel) { this.spel = spel; this.plan = null; }

  // Aan het begin van de beurt: waar heen en welk schot
  bedenk() {
    const s = this.spel, e = s.actief(); let beste = null;
    const plekken = [0, -90, 90, -170, 170].map(d => e.x + d).filter(x => x > 20 && x < 1980);
    for (const x of plekken) {
      let y = e.y; if (x !== e.x) { y = grondOnder(s.m, x, e.y + 45); if (y < 0 || Math.abs(y - e.y) > 45 || !this.bereikbaar(e, x)) continue; }
      for (const wp of s.wapens) {
        const z = besteSchot(s, e, wp, { e, x, y }); if (!z) continue;
        z.v -= Math.abs(x - e.x) * 0.03; // liever niet ver lopen
        if (!beste || z.v > beste.v) beste = { ...z, x };
      }
    }
    if (!beste) beste = { x: e.x, wapen: 'pistool', hoek: e.kijk > 0 ? 0.3 : Math.PI - 0.3, kracht: 1, v: 0 };
    // Niets te raken van hier: een flink stuk naar de dichtstbijzijnde vijand lopen (schieten gebeurt vanaf waar hij uitkomt)
    if (beste.v < 8) {
      const v = s.levend(1 - e.team).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0];
      if (v && Math.abs(v.x - e.x) > 120) beste = { ...beste, x: e.x + Math.sign(v.x - e.x) * Math.min(300, Math.abs(v.x - e.x) - 90), ver: true };
    }
    const r = RUIS[s.moeilijk] || RUIS[2], g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    this.plan = { ...beste, hoek: beste.hoek + g() * r.hoek, kracht: Math.min(1, Math.max(0.1, beste.kracht + g() * r.kracht)), gesprongen: 0, vastTijd: 0, vorigeX: e.x };
    return this.plan;
  }
  // Ruwe controle of je er lopend kunt komen (geen hoge wand ertussen)
  bereikbaar(e, doelX) {
    const m = this.spel.m, r = Math.sign(doelX - e.x); let y = e.y;
    for (let x = e.x; Math.abs(x - doelX) > 2; x += r * 2) {
      const ny = grondOnder(m, x, y + 30); if (ny < 0 || ny - y > 22 || y - ny > 60) return false;
      if (vast(m, x, ny + LIJF)) return false; y = ny;
    }
    return true;
  }
  // Tijdens het lopen: richting, of 0 als hij er is. Springt hooguit twee keer over een randje, daarna blijft hij staan.
  lopen(dt) {
    const s = this.spel, e = s.actief(), p = this.plan; if (!p || !e) return 0;
    if (Math.abs(p.x - e.x) < 3) return 0;
    if (!e.vliegt && Math.abs(e.x - p.vorigeX) < 0.05) p.vastTijd += dt; else p.vastTijd = 0;
    p.vorigeX = e.x;
    if (p.vastTijd > 0.3) { if (p.gesprongen < 2) { s.spring(); p.gesprongen++; p.vastTijd = 0; } else { p.x = e.x; return 0; } }
    return Math.sign(p.x - e.x);
  }
}
