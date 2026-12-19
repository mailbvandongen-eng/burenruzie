// De computerspeler. Rekent kaarten vooruit met dezelfde natuurkunde als het spel en kiest de beste uit zijn hand.
// Per beurt: kies kaart, plek en doel; loop daarheen; speel de kaart. Moeilijkheid 1 (slordig) – 3 (scherp).
import { KAARTEN, LIJF, GEZIN } from './regels.js';
import { grondOnder, vast, GROND, W, H, HUIS } from './wereld.js';

export const RUIS = { 1: { hoek: 0.1, kracht: 0.08 }, 2: { hoek: 0.035, kracht: 0.03 }, 3: { hoek: 0.012, kracht: 0.012 } };

function schadeBij(spel, team, x, y, straal, schade, direct, vanaf) {
  let s = 0; const R = straal * 1.45 + 12;
  for (const u of spel.levend()) {
    const ux = u === vanaf?.e ? vanaf.x : u.x, uy = u === vanaf?.e ? vanaf.y : u.y;
    const d = Math.hypot(ux - x, uy + LIJF / 2 - y);
    let dmg = u === direct ? schade * 1.25 : d < R ? schade * Math.pow(1 - d / R, 0.7) : 0;
    if (dmg < 1) continue; dmg = Math.min(dmg, u.hp);
    if (u.team === team) s -= dmg * 1.8 + (dmg >= u.hp ? 60 : 0);
    else if (u.team >= 0) s += dmg + (dmg >= u.hp ? 40 : 0) + (uy < 100 ? dmg * 0.3 : 0);
  }
  // het naambordje van de ander
  for (const t of spel.teams) { if (t.nr === team || !t.bordje) continue; const b = t.huis.bordje; const d = Math.hypot(b.x - x, b.y + b.h / 2 - y); if (d < straal * 1.2) s += 20; }
  return s;
}
function waarde(spel, team, k, p, vanaf) {
  const w = KAARTEN[k]; if (p.water || p.lucht) return -5;
  return schadeBij(spel, team, p.x, p.y, w.straal, w.schade, p.eenheid, vanaf) + (w.glad ? 4 : 0) + (w.vonken ? 6 : 0);
}

export function besteSchot(spel, e, k, vanaf = { e, x: e.x, y: e.y }) {
  const sx = vanaf.x, sy = vanaf.y + 18, worp = GEZIN[e.soort]?.worp || 1; let beste = null;
  const ox = e.x, oy = e.y; e.x = vanaf.x; e.y = vanaf.y;
  const doel = (h, kr) => {
    const p = spel.baan(sx, sy, h, kr * worp, k, 5, e.id), v = waarde(spel, e.team, k, p, vanaf);
    if (!beste || v > beste.v) beste = { v, hoek: h, kracht: kr, p };
  };
  for (let h = -0.4; h < Math.PI + 0.4; h += 0.09) for (let kr = 0.2; kr <= 1.001; kr += 0.09) doel(h, kr);
  if (beste && beste.v > 0) { const b0 = { ...beste }; for (let dh = -0.05; dh <= 0.051; dh += 0.0125) for (let dk = -0.05; dk <= 0.051; dk += 0.0125) { const kr = b0.kracht + dk; if (kr > 0.1 && kr <= 1) doel(b0.hoek + dh, kr); } }
  e.x = ox; e.y = oy;
  return beste;
}

export class Computer {
  constructor(spel) { this.spel = spel; this.plan = null; }

  bedenk() {
    const s = this.spel, e = s.actief(), team = e.team, hand = s.beurt.hand; let beste = null;
    const kandidaat = (z) => { if (z && (!beste || z.v > beste.v)) beste = z; };
    const vijanden = s.gezin(1 - team), eigen = s.gezin(team);
    const h = s.teams[team].huis, tuin = h.spiegel ? h.x0 - 1 : h.x0 + HUIS.b + 1, uit = h.spiegel ? -1 : 1;
    const plekken = [...new Set([0, -80, 80, -160, 160].map(d => Math.round(e.x + d)).concat([tuin + uit * 40, tuin + uit * 130, tuin + uit * 230]))].filter(x => x > 20 && x < W - 20);
    for (const k of new Set(hand)) {
      const w = KAARTEN[k];
      if (w.soort === 'gooi') for (const x of plekken) {
        let y = e.y; if (x !== e.x) { y = this.aankomst(e, x); if (y === null) continue; }
        const z = besteSchot(s, e, k, { e, x, y }); if (z) kandidaat({ ...z, kaart: k, x, v: z.v - Math.abs(x - e.x) * 0.03 });
      }
      if (w.soort === 'tik') for (const u of vijanden) {
        const kant = Math.sign(e.x - u.x) || 1, x = u.x + kant * 22;
        if (Math.abs(x - e.x) > 260 || this.aankomst(e, x) === null || Math.abs(this.aankomst(e, x) - u.y) > 20) continue;
        kandidaat({ kaart: k, x, doel: u.id, v: Math.min(u.hp, w.schade) + (u.hp <= w.schade ? 40 : 0) + 6 - Math.abs(x - e.x) * 0.03 });
      }
      if (w.soort === 'plek') kandidaat({ kaart: k, x: e.x, plek: { x: e.x + e.kijk * 40, y: e.y + 10 }, v: 3 });
      if (w.soort === 'kant') for (const kant of [-1, 1]) {
        const x0 = kant < 0 ? 150 : W - 150; let v = 0;
        for (const u of s.gezin()) { const d = Math.abs(u.x - x0); if (d < 420) v += (u.team === team ? -12 : 14) * (1 - d / 420); }
        kandidaat({ kaart: k, x: e.x, kant, v: v + 8 });
      }
      if (w.soort === 'lucht') for (const u of vijanden) {
        // lading valt van boven: waar komt hij neer (dak en vloeren vangen hem op)?
        const x = u.x, iy = grondOnder(s.m, x, H - 1);
        let v;
        if (k === 'vliegtuig') { v = 0; for (const p of s.gezin()) if (Math.abs(p.x - x) < 150 && grondOnder(s.m, p.x, H - 1) - p.y < 30) v += p.team === team ? -18 : 18; }
        else { const lading = KAARTEN[w.lading === 'wasmachine' ? 'machine' : w.lading]; v = schadeBij(s, team, x, iy, lading.straal, lading.schade, null) * (w.aantal > 1 ? 1.6 : 1) + (lading.stank ? 10 : 0); }
        kandidaat({ kaart: k, x: e.x, doelPunt: { x, y: u.y + 10 }, v: v * 0.85 });
      }
      if (w.soort === 'rijder') for (const kant of [-1, 1]) {
        const doel = vijanden.find(u => Math.sign(u.x - e.x) === kant && Math.abs(u.x - e.x) < 360 && Math.abs(u.y - e.y) < 30);
        if (doel) kandidaat({ kaart: k, x: e.x, doelPunt: { x: e.x + kant * 100, y: e.y }, v: 26 });
      }
    }
    // niets goeds: een stuk naar de vijand lopen en met de eerste pijnkaart gooien
    if (!beste || beste.v < 6) {
      const v = vijanden.sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0];
      const k = hand.find(k => KAARTEN[k].soort === 'gooi') || hand[0];
      if (v) beste = { kaart: k, x: e.x + Math.sign(v.x - e.x) * Math.min(260, Math.max(0, Math.abs(v.x - e.x) - 120)), v: 0, ver: true };
    }
    // makkelijk speelt chaotischer: soms gewoon een andere kaart
    if (s.moeilijk === 1 && Math.random() < 0.25) { const k = hand[Math.floor(Math.random() * hand.length)]; if (KAARTEN[k].soort === 'gooi') beste = { kaart: k, x: e.x, v: 0, ver: true }; }
    this.plan = { ...beste, gesprongen: 0, vastTijd: 0, vorigeX: e.x };
    return this.plan;
  }
  // Kan hij er lopend (met hooguit twee sprongen) komen? Geeft de hoogte waar hij uitkomt, of null.
  aankomst(e, doelX) {
    const m = this.spel.m, r = Math.sign(doelX - e.x); let y = e.y, sprongen = 0;
    for (let x = e.x; Math.abs(x - doelX) > 2; x += r * 2) {
      let ny = grondOnder(m, x, y + 8);
      if (ny < 0) return null;
      if (vast(m, x, y + 8) || vast(m, x, y + 20)) { // iets hoogs in de weg: springen (tot ~60 hoog)
        ny = grondOnder(m, x, y + 62); if (ny - y > 60 || ++sprongen > 2) return null;
        for (let k = 4; k < LIJF; k += 4) if (vast(m, x, ny + k)) return null;
      } else if (y - ny > 70) return null; // te diep naar beneden
      if (vast(m, x, ny + LIJF - 2)) return null;
      y = ny;
    }
    return y;
  }
  lopen(dt) {
    const s = this.spel, e = s.actief(), p = this.plan; if (!p || !e) return 0;
    if (Math.abs(p.x - e.x) < 3) return 0;
    if (!e.vliegt && Math.abs(e.x - p.vorigeX) < 0.05) p.vastTijd += dt; else p.vastTijd = 0;
    p.vorigeX = e.x;
    if (p.vastTijd > 0.2) { if (p.gesprongen < 3) { s.spring(); p.gesprongen++; p.vastTijd = 0; } else { p.x = e.x; return 0; } }
    return Math.sign(p.x - e.x);
  }
  // Na het lopen: de echte zet
  zet() {
    const s = this.spel, e = s.actief(), p = this.plan, k = p.kaart, w = KAARTEN[k], r = RUIS[s.moeilijk] || RUIS[2], g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    if (w.soort === 'gooi') { let z = besteSchot(s, e, k); if (!z || z.v <= 0) { const v = s.gezin(1 - e.team)[0]; z = { hoek: v && v.x < e.x ? Math.PI - 0.8 : 0.8, kracht: 0.75 }; } return { hoek: (z?.hoek ?? (e.kijk > 0 ? 0.8 : Math.PI - 0.8)) + g() * r.hoek, kracht: Math.min(1, Math.max(0.12, (z?.kracht ?? 0.6) + g() * r.kracht)) }; }
    if (w.soort === 'tik') { const u = s.gezin(1 - e.team).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; return { doel: u?.id }; }
    if (w.soort === 'plek') return { x: e.x + e.kijk * 40, y: e.y + 10 };
    if (w.soort === 'kant' && p.kant === undefined) return { kant: e.x < W / 2 ? 1 : -1 };
    if (w.soort === 'kant') return { kant: p.kant };
    if (w.soort === 'lucht' || w.soort === 'rijder') { if (p.doelPunt) return p.doelPunt; const v = s.gezin(1 - e.team).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; return v ? { x: v.x, y: v.y + 10 } : { x: e.x + e.kijk * 100, y: e.y }; }
  }
}
