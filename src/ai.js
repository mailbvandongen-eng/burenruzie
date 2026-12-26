// De computerspeler. Gebruikt precies dezelfde natuurkunde, wapens en informatie als de mens (wind is voor iedereen zichtbaar).
// Hij rekent schoten vooruit, kiest de beste, en mikt daarna bewust onnauwkeurig naar zijn niveau:
//   1 makkelijk: grote richtfouten, kiest vaak een minder goed wapen, denkt lang na.
//   2 normaal: redelijk nauwkeurig, af en toe een fout.
//   3 moeilijk: richt goed, gebruikt terrein (loopt naar een betere plek) en sterke wapens slim.
import { WAPENS, LIJF } from './regels.js';
import { grondOnder, vast, W, H } from './wereld.js';

export const NIVEAU = {
  1: { hoek: 0.34, kracht: 0.26, slordig: 0.4, denk: [2200, 3200], plekken: [0], sterk: 0.2 },
  2: { hoek: 0.12, kracht: 0.1, slordig: 0.12, denk: [1300, 2000], plekken: [0, -60, 60], sterk: 0.6 },
  3: { hoek: 0.03, kracht: 0.03, slordig: 0, denk: [900, 1400], plekken: [0, -60, 60, -130, 130], sterk: 1 },
};

function waarde(spel, team, k, p, ik) {
  const w = WAPENS[k]; if (!p || p.water || p.lucht) return -5;
  let s = 0; const R = w.straal * 1.5 + 10;
  for (const u of spel.levend()) {
    const ux = u === ik.e ? ik.x : u.x, uy = u === ik.e ? ik.y : u.y, d = Math.hypot(ux - p.x, uy + LIJF / 2 - p.y);
    let dmg = u === p.eenheid ? w.schade * 1.1 : d < R ? w.schade * Math.pow(1 - d / R, 0.65) : 0;
    if (dmg < 1) continue; dmg = Math.min(dmg, u.hp);
    if (u.team === team) s -= dmg * 2 + (dmg >= u.hp ? 60 : 0);
    else s += dmg + (dmg >= u.hp ? 40 : 0) + (uy < spel.water + 60 ? dmg * 0.4 : 0);
  }
  return s;
}

export class Computer {
  constructor(spel) { this.spel = spel; this.plan = null; }
  get n() { return NIVEAU[this.spel.moeilijk] || NIVEAU[2]; }

  // Zoek het beste schot vanaf een plek (zonder fouten); de fouten komen er pas bij het mikken bij
  besteSchot(e, k, x, y) {
    const s = this.spel, w = WAPENS[k], ik = { e, x, y }; let beste = null;
    const ox = e.x, oy = e.y; e.x = x; e.y = y;
    const probeer = (hoek, kracht, extra = {}) => {
      let p;
      if (w.soort === 'schot') p = this.lijn(e, hoek, w.bereik);
      else p = s.baan(x, y + 16, hoek, kracht, k, 6, e.id, extra);
      const v = waarde(s, e.team, k, p, ik) * (w.soort === 'schot' ? 1.6 : 1);
      if (!beste || v > beste.v) beste = { v, hoek, kracht, k, ...extra };
    };
    if (w.soort === 'schot') for (let h = -1.4; h <= Math.PI + 1.4; h += 0.025) probeer(h, 1);
    else if (w.soort === 'gooi') for (const lont of [2, 3, 4]) for (let h = -0.3; h < Math.PI + 0.3; h += 0.1) for (let kr = 0.25; kr <= 1.001; kr += 0.1) probeer(h, kr, { lont });
    else if (w.doel) { const v = this.doelwit(e); if (v) for (let h = 0.6; h < Math.PI - 0.6; h += 0.3) probeer(h, 0.6, { doelX: v.x, doelY: v.y + 14 }); }
    else for (let h = -0.3; h < Math.PI + 0.3; h += 0.07) for (let kr = 0.25; kr <= 1.001; kr += 0.075) probeer(h, kr);
    if (beste && beste.v > 0 && w.soort !== 'schot' && !w.doel) { const b0 = { ...beste }; for (let dh = -0.06; dh <= 0.061; dh += 0.015) for (let dk = -0.05; dk <= 0.051; dk += 0.0125) { const kr = b0.kracht + dk; if (kr > 0.1 && kr <= 1) probeer(b0.hoek + dh, kr, b0.lont ? { lont: b0.lont } : {}); } }
    e.x = ox; e.y = oy; return beste;
  }
  lijn(e, hoek, bereik) {
    const s = this.spel, sx = e.x + Math.cos(hoek) * 14, sy = e.y + 16 + Math.sin(hoek) * 14;
    for (let d = 0; d < bereik; d += 3) { const x = sx + Math.cos(hoek) * d, y = sy + Math.sin(hoek) * d; if (y < s.water) return { water: true }; const u = s.levend().find(u => u !== e && Math.abs(u.x - x) < 10 && y > u.y && y < u.y + LIJF); if (u) return { x, y, eenheid: u }; if (vast(s.m, x, y)) return { x, y }; }
    return { lucht: true };
  }
  doelwit(e) { return this.spel.levend(1 - e.team).sort((a, b) => a.hp - b.hp || Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; }

  // Aan het begin van de beurt: plek, wapen en schot kiezen
  bedenk() {
    const s = this.spel, e = s.actief(), n = this.n; let beste = null;
    const kan = (k) => s.heeft(k);
    const wapens = ['bazooka', 'granaat', 'shotgun'];
    if (Math.random() < n.sterk) for (const k of ['homing', 'luchtaanval', 'dynamiet']) if (kan(k)) wapens.push(k);
    // elke beurt twee andere burenwapens overwegen: zo blijft hij verrassend, en rekent hij niet te lang
    const extra = ['brandbom', 'vuurwerk', 'gasfles', 'mestbom'].filter(kan).sort(() => Math.random() - 0.5).slice(0, 2); wapens.push(...extra); if (kan('maaier')) wapens.push('maaier'); if (kan('brander')) wapens.push('brander'); if (kan('knalmat')) wapens.push('knalmat'); if (kan('napalm') && Math.random() < n.sterk * 0.5) wapens.push('napalm');
    for (const dx of n.plekken) {
      const x = Math.round(e.x + dx); if (x < 20 || x > W - 20) continue;
      const y = dx ? this.aankomst(e, x) : e.y; if (y === null) continue;
      for (const k of wapens) {
        const w = WAPENS[k]; let z = null;
        if (w.soort === 'doel') { // luchtaanval: wie staat open en bloot?
          const v = s.levend(1 - e.team).map(u => ({ u, open: grondOnder(s.m, u.x, H - 1) - u.y < 6 })).filter(a => a.open).sort((a, b) => a.u.hp - b.u.hp)[0];
          if (v) z = { v: k === 'napalm' ? 48 : 45, k, doel: { x: v.u.x, y: v.u.y } };
        } else if (k === 'maaier') { // iemand op dezelfde hoogte vóór hem, zonder eigen volk ertussen
          const r = e.team ? -1 : 1, v = s.levend(1 - e.team).filter(u => (u.x - x) * r > 50 && (u.x - x) * r < 480 && Math.abs(u.y - y) < 45).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
          if (v && !s.levend(e.team).some(u => u !== e && (u.x - x) * r > 0 && (u.x - x) * r < (v.x - x) * r + 40)) z = { v: 40, k, kijk: r };
        } else if (w.soort === 'straal') {
          const v = s.levend(1 - e.team).map(u => ({ u, a: Math.hypot(u.x - x, u.y - y) })).filter(q => q.a < w.bereik + 5).sort((a, b) => a.a - b.a)[0];
          if (v) z = { v: 52, k, hoek: Math.atan2(v.u.y + 14 - y - 20, v.u.x - x), kracht: 1 };
        } else if (w.soort === 'leg') { // dynamiet alleen als er een vijand pal naast staat
          const v = s.levend(1 - e.team).find(u => Math.abs(u.x - x) < 30 && Math.abs(u.y - y) < 20);
          if (v && !s.levend(e.team).some(u => u !== e && Math.abs(u.x - x) < 90)) z = { v: k === 'knalmat' ? 42 : 55, k };
        } else z = this.besteSchot(e, k, x, y);
        if (z && w.na && z.v > 5) z.v += { plas: 9, sterren: 8, vuur: 5, mest: 10 }[w.na] || 0;
        if (z) { z.v -= Math.abs(dx) * 0.04 + (w.aantal ? 6 : 0); if (!beste || z.v > beste.v) beste = { ...z, x }; }
      }
    }
    if (!beste || beste.v < 4) beste = { k: 'bazooka', x: e.x, hoek: e.kijk > 0 ? 0.7 : Math.PI - 0.7, kracht: 0.7, v: 0 };
    // makkelijk: soms gewoon een minder goed wapen
    if (Math.random() < n.slordig) { const k = ['bazooka', 'granaat', 'shotgun'][Math.floor(Math.random() * 3)]; const z = this.besteSchot(e, k, e.x, e.y); if (z) beste = { ...z, x: e.x }; }
    this.plan = { ...beste, gesprongen: 0, vastTijd: 0, vorigeX: e.x };
    return this.plan;
  }
  aankomst(e, doelX) {
    const sp = this.spel, r = Math.sign(doelX - e.x); let y = e.y, sprongen = 0;
    const grondOnderF = (x, y) => { for (let yy = Math.round(y); yy >= 0; yy--) if (sp.vastF(x, yy)) return yy + 1; return -1; }; // deuren tellen niet
    for (let x = e.x; Math.abs(x - doelX) > 2; x += r * 2) {
      let ny = grondOnderF(x, y + 8); if (ny < 0) return null;
      if (this.spel.vastF(x, y + 8) || this.spel.vastF(x, y + 20)) { ny = grondOnderF(x, y + 50); if (ny - y > 48 || ++sprongen > 1) return null; }
      else if (y - ny > 60) return null;
      if (this.spel.vastF(x, ny + LIJF - 2) || ny < this.spel.water + 10) return null; y = ny;
    }
    return y;
  }
  lopen(dt) {
    const s = this.spel, e = s.actief(), p = this.plan; if (!p || !e) return 0;
    if (Math.abs(p.x - e.x) < 3) return 0;
    if (!e.vliegt && Math.abs(e.x - p.vorigeX) < 0.05) p.vastTijd += dt; else p.vastTijd = 0;
    p.vorigeX = e.x;
    if (p.vastTijd > 0.25) { if (p.gesprongen < 1) { s.spring(); p.gesprongen++; p.vastTijd = 0; } else { p.x = e.x; return 0; } }
    return Math.sign(p.x - e.x);
  }
  // Het echte schot: opnieuw rekenen vanaf de plek waar hij staat, en dan menselijke fouten erbij
  mik() {
    const s = this.spel, e = s.actief(), p = this.plan, w = WAPENS[p.k], n = this.n, g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    if (w.soort === 'doel') return { k: p.k, doel: p.doel ? { x: p.doel.x + g() * n.hoek * 400, y: p.doel.y } : null };
    if (p.kijk) e.kijk = p.kijk; if (w.soort === 'leg' || w.soort === 'voertuig') return { k: p.k };
    if (w.soort === 'straal') return { k: p.k, hoek: p.hoek + g() * n.hoek * 0.6, kracht: 1 };
    const z = this.besteSchot(e, p.k, e.x, e.y) || p;
    return { k: p.k, hoek: z.hoek + g() * n.hoek, kracht: Math.min(1, Math.max(0.1, z.kracht + g() * n.kracht)), lont: z.lont, doel: z.doelX !== undefined ? { x: z.doelX + g() * n.hoek * 300, y: z.doelY } : null };
  }
}
