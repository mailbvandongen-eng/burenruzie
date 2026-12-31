// De computerspeler. Gebruikt precies dezelfde natuurkunde, wapens en informatie als de mens (wind is voor iedereen zichtbaar).
// Hij rekent schoten vooruit en mikt daarna bewust onnauwkeurig. Een leuke tegenstander, geen rekenmachine:
//   1 makkelijk: grote richtfouten, vaak een domme zet, blijft meestal staan na zijn schot.
//   2 normaal: redelijk nauwkeurig, schiet zich in, duikt vaak weg achter een muurtje.
//   3 moeilijk: richt goed, zoekt een plek met dekking en kiest slim, maar vergist zich ook wel eens.
// Meten: node tools/balans.mjs
import { WAPENS, LIJF } from './regels.js';
import { grondOnder, vast, W, H } from './wereld.js';

// hoek/kracht: richtfout · fout: kans op een tactische fout · dekking: kans dat hij na het schot wegduikt
// gril: hoeveel toeval in de keuze · leert: hoeveel beter hij mikt als hij nog eens op dezelfde schiet
export const NIVEAU = {
  1: { hoek: 0.42, kracht: 0.32, fout: 0.45, dekking: 0.3, gril: 40, leert: 0.08, denk: [1600, 2400], plekken: [0, -50, 50], sterk: 0.25 },
  2: { hoek: 0.14, kracht: 0.11, fout: 0.2, dekking: 0.75, gril: 16, leert: 0.25, denk: [1200, 1800], plekken: [0, -60, 60], sterk: 0.6 },
  3: { hoek: 0.035, kracht: 0.03, fout: 0.08, dekking: 1, gril: 12, leert: 0.3, denk: [900, 1400], plekken: [0, -60, 60, -130, 130], sterk: 1 },
};
export const MENS = { hoek: 0.12, kracht: 0.1, fout: 0.12, dekking: 0.5, gril: 16, leert: 0.25, denk: [0, 0], plekken: [0, -60, 60], sterk: 0.5 }; // een gewone speler, voor de balansmeting
// Wat een burenwapen in het echt aanricht (de klap zelf is klein, het vuur en de sterren doen het werk)
const ECHT = { stinkbom: { schade: 38, straal: 36 }, traangas: { schade: 40, straal: 40 }, eieren: { schade: 40, straal: 18 }, kaars: { schade: 46, straal: 22 }, kaars3: { schade: 80, straal: 26 }, vuurpijl: { schade: 62, straal: 44 }, shell: { schade: 34, straal: 38 }, reus: { schade: 70, straal: 80 }, fontein: { schade: 46, straal: 34 }, random: { schade: 34, straal: 34 } };
const VASTE = { familie: ['cobra', 'kaars', 'random'], kinderen: ['katapult', 'ballon', 'eieren'], me: ['traangas', 'rubber', 'flits'] }; // onbeperkt voorraad

function waarde(spel, team, k, p, ik, roekeloos) {
  const w = ECHT[k] || WAPENS[k]; if (!p || p.water || p.lucht) return -5;
  let s = 0, dichtst = 1e9; const R = w.straal * 1.5 + 10;
  for (const u of spel.levend()) {
    const ux = u === ik.e ? ik.x : u.x, uy = u === ik.e ? ik.y : u.y, d = Math.hypot(ux - p.x, uy + LIJF / 2 - p.y);
    let dmg = u === p.eenheid ? w.schade * 1.1 : d < R ? w.schade * Math.pow(1 - d / R, 0.65) : 0;
    if (u.team !== team) dichtst = Math.min(dichtst, d);
    if (dmg < 1) continue; dmg = Math.min(dmg, u.hp);
    if (u.team === team) s -= roekeloos ? 0 : dmg * 2 + (dmg >= u.hp ? 60 : 0);
    else s += dmg + (dmg >= u.hp ? 40 : 0) + (uy < spel.water + 60 ? dmg * 0.4 : 0);
  }
  return s + Math.max(0, 9 - dichtst / 20); // niet raak, wel vlakbij: dan gaat in elk geval de muur eraan
}

export class Computer {
  constructor(spel, eigen = null) { this.spel = spel; this.plan = null; this.eigen = eigen; this.vorige = []; this.inschiet = {}; }
  get n() { return this.eigen || NIVEAU[this.spel.moeilijk] || NIVEAU[2]; }

  // Zoek het beste schot vanaf een plek (zonder fouten); de fouten komen er pas bij het mikken bij
  besteSchot(...a) { return leeg(this.zoekSchot(...a)); }
  // In stukjes (yield), zodat het beeld tijdens het nadenken gewoon doorloopt. Bij elke yield staat het figuur weer op zijn eigen plek.
  *zoekSchot(e, k, x, y, rond = null) {
    const s = this.spel, w = WAPENS[k], ik = { e, x, y }, roekeloos = this.fout === 'roekeloos'; let beste = null, n = 0;
    const probeer = (hoek, kracht, extra = {}) => {
      let p; const ox = e.x, oy = e.y, wind = s.wind; e.x = x; e.y = y; if (this.fout === 'wind') s.wind = 0; // vergeet de wind
      if (w.soort === 'schot') p = this.lijn(e, hoek, w.bereik);
      else if (w.top) { p = s.baan(x, y + 16, hoek, kracht, k, 6, e.id, extra); if (p && !p.water && !p.lucht) { let vx = 0, xx = p.x; const gy = s.opGrond(Math.max(3, Math.min(W - 3, p.x)), p.y); for (let t = 0; t < (p.y - gy) / 88; t += 0.1) { vx += (s.wind * 210 - vx) * 0.17; xx += vx * 0.1; } p = { x: xx, y: gy + 12 }; } } // shell: waar dwarrelt het neer met deze wind?
      else p = s.baan(x, y + 16, hoek, kracht, k, 6, e.id, extra);
      e.x = ox; e.y = oy; s.wind = wind;
      const v = waarde(s, e.team, k, p, ik, roekeloos) * (w.soort === 'schot' ? 1.6 : 1);
      if (!beste || v > beste.v) beste = { v, hoek, kracht, k, ...extra };
      return ++n % 12 === 0;
    };
    const fijn = function* () { // rond het beste schot nog eens nauwkeurig kijken
      const b0 = { ...beste };
      for (let dh = -0.06; dh <= 0.061; dh += 0.015) for (let dk = -0.05; dk <= 0.051; dk += 0.0125) { const kr = b0.kracht + dk; if (kr > 0.1 && kr <= 1 && probeer(b0.hoek + dh, kr, b0.lont ? { lont: b0.lont } : {})) yield; }
    };
    if (rond && w.soort !== 'schot' && !w.doel) { probeer(rond.hoek, rond.kracht, rond.lont ? { lont: rond.lont } : {}); yield* fijn(); return beste; }
    if (w.direct || w.bal && w.soort === 'straal') { for (let h = -0.4; h < Math.PI + 0.4; h += 0.03) if (probeer(h, 1)) yield; return beste; }
    if (w.soort === 'schot') { for (let h = -1.4; h <= Math.PI + 1.4; h += 0.025) if (probeer(h, 1)) yield; }
    else if (w.soort === 'gooi') { for (const lont of [2, 3, 4]) for (let h = -0.3; h < Math.PI + 0.3; h += 0.14) for (let kr = 0.25; kr <= 1.001; kr += 0.125) if (probeer(h, kr, { lont })) yield; }
    else if (w.doel) { const v = this.doelwit(e); if (v) for (let h = 0.6; h < Math.PI - 0.6; h += 0.3) if (probeer(h, 0.6, { doelX: v.x, doelY: v.y + 14 })) yield; }
    else for (let h = -0.3; h < Math.PI + 0.3; h += 0.07) for (let kr = 0.25; kr <= 1.001; kr += 0.075) if (probeer(h, kr)) yield;
    if (beste && beste.v > 0 && w.soort !== 'schot' && !w.doel) yield* fijn();
    return beste;
  }
  lijn(e, hoek, bereik) {
    const s = this.spel, sx = e.x + Math.cos(hoek) * 14, sy = e.y + 16 + Math.sin(hoek) * 14;
    for (let d = 0; d < bereik; d += 3) { const x = sx + Math.cos(hoek) * d, y = sy + Math.sin(hoek) * d; if (y < s.water) return { water: true }; const u = s.levend().find(u => u !== e && Math.abs(u.x - x) < 10 && y > u.y && y < u.y + LIJF); if (u) return { x, y, eenheid: u }; if (vast(s.m, x, y)) return { x, y }; }
    return { lucht: true };
  }
  doelwit(e) { return this.spel.levend(1 - e.team).sort((a, b) => a.hp - b.hp || Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; }

  // Aan het begin van de beurt: plek, wapen en schot kiezen
  bedenk() { return leeg(this.denk()); }
  *denk() {
    const s = this.spel, e = s.actief(), n = this.n; let beste = null;
    const kan = (k) => s.heeft(k), schud = l => l.map(k => [Math.random(), k]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
    this.fout = Math.random() < n.fout ? ['wind', 'roekeloos', 'kort', 'ver', 'blijf'][Math.floor(Math.random() * 5)] : null;
    // elke beurt een andere greep uit de schuur: zo blijft hij verrassend, en rekent hij niet te lang
    const soort = s.teams[e.team].soort, rest = s.arsenaal(e.team).filter(k => !VASTE[soort].includes(k) && kan(k)), van = (...t) => rest.filter(k => t.includes(WAPENS[k].soort));
    const wapens = [...schud(VASTE[soort]).slice(0, n.sterk === 1 ? 3 : 2), ...schud(van('schiet', 'gooi').filter(k => !WAPENS[k].doel)).slice(0, 2), ...van('leg', 'straal'), ...schud(van('doel')).slice(0, 1)];
    if (Math.random() < n.sterk * 0.6) wapens.push(...rest.filter(k => WAPENS[k].doel));
    const straf = {}; this.vorige.forEach((k, i) => { straf[k] = (straf[k] || 0) + (i ? 16 : 26) * (n.sterk === 1 ? 0.7 : 1); }); // liever niet steeds hetzelfde
    const luim = {}; for (const k of wapens) luim[k] = Math.random() * n.gril;
    const plekken = this.fout === 'blijf' ? [0] : [...n.plekken]; if (this.fout !== 'blijf' && n.dekking > 0.6) for (const x of this.muurtjes(e, 170).slice(0, 2)) plekken.push(x - e.x);
    const pakjes = s.objecten.filter(o => o.soort === 'pakket' && !o.weg && !o.vliegt); if (this.fout !== 'blijf') for (const o of pakjes) if (Math.abs(o.x - e.x) < 230) plekken.push(o.x - e.x);
    for (const dx of plekken) {
      const x = Math.round(e.x + dx); if (x < 20 || x > W - 20) continue;
      const y = dx ? this.aankomst(e, x) : e.y; if (y === null || dx && this.gevaar(x, y)) continue;
      const schuil = (this.dekkingOp(x, y, e.team) ? 8 * n.dekking : 0) + (pakjes.some(o => Math.abs(o.x - x) < 14) ? 30 : 0); // een pakketje is een omweg waard
      for (const k of wapens) {
        const w = WAPENS[k]; let z = null;
        if (w.soort === 'doel') { // luchtaanval: wie staat open en bloot?
          const v = s.levend(1 - e.team).map(u => ({ u, open: grondOnder(s.m, u.x, H - 1) - u.y < 6 })).filter(a => a.open).sort((a, b) => a.u.hp - b.u.hp)[0];
          if (v) z = { v: w.jet ? 44 + Math.random() * 12 : 45, k, doel: { x: v.u.x, y: v.u.y } };
        } else if (k === 'charge') { // iemand op dezelfde hoogte vóór hem, zonder eigen volk ertussen
          const r = e.team ? -1 : 1, vrij = u => { let yy = y; for (let q = x; Math.abs(q - u.x) > 16; q += r * 8) { let h = 0; while (h < 40 && s.vastF(q, yy + h)) h++; if (h > 28) return false; } return true; }, v = s.levend(1 - e.team).filter(u => (u.x - x) * r > 50 && (u.x - x) * r < 560 && Math.abs(u.y - y) < 45 && vrij(u)).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
          if (v && !s.levend(e.team).some(u => u !== e && (u.x - x) * r > 0 && (u.x - x) * r < (v.x - x) * r + 40)) z = { v: 40, k, kijk: r };
        } else if (w.soort === 'straal' && !w.bal) {
          const v = s.levend(1 - e.team).map(u => ({ u, a: Math.hypot(u.x - x, u.y - y) })).filter(q => q.a < w.bereik + 5).sort((a, b) => a.a - b.a)[0];
          if (v) z = { v: 52, k, hoek: Math.atan2(v.u.y + 14 - y - 20, v.u.x - x), kracht: 1 };
        } else if (w.soort === 'leg') { // dynamiet alleen als er een vijand pal naast staat
          const v = s.levend(1 - e.team).find(u => Math.abs(u.x - x) < 30 && Math.abs(u.y - y) < 20);
          if (v && !s.levend(e.team).some(u => u !== e && Math.abs(u.x - x) < 90)) z = { v: k === 'rol' ? 42 : 55, k };
        } else z = yield* this.zoekSchot(e, k, x, y);
        yield;
        if (z && w.na && z.v > 5) z.v += { plas: 9, sterren: 8, vuur: 5, mest: 10, gas: 6, nat: 3 }[w.na] || 0;
        if (z) { z.puur = z.v; z.v -= Math.abs(dx) * 0.04 + (w.aantal ? 6 : 0) + (z.v > 0 ? (straf[k] || 0) - luim[k] - schuil : 0); if (!beste || z.v > beste.v) beste = { ...z, x }; }
      }
    }
    if (!beste || beste.puur < 4) { // niets te raken: een stuk naar de buren toe lopen en van daar opnieuw kijken
      const r = e.team ? -1 : 1; for (const d of [200, 140, 80]) { const y = this.aankomst(e, e.x + r * d); if (y === null || this.gevaar(e.x + r * d, y)) continue; const z = yield* this.zoekSchot(e, VASTE[s.teams[e.team].soort][0], e.x + r * d, y); if (z && z.v > (beste?.puur ?? 0)) beste = { ...z, puur: z.v, x: e.x + r * d }; break; }
    }
    if (!beste || beste.puur <= 0) beste = { k: VASTE[s.teams[e.team].soort][0], x: e.x, hoek: e.kijk > 0 ? 0.7 : Math.PI - 0.7, kracht: 0.7, v: 0 };
    this.vorige = [beste.k, ...this.vorige].slice(0, 2);
    return this.loopNaar(beste.x, beste);
  }
  loopNaar(x, rest = {}) { const e = this.spel.actief(); return this.plan = { ...rest, x, gesprongen: 0, vastTijd: 0, vorigeX: e.x }; }

  // ---------- dekking ----------
  dekkingOp(x, y, team) { const r = team ? -1 : 1, p = (dx, dy) => this.spel.pixel(x + r * dx, y + dy) === 3; for (let d = 7; d <= 20; d += 3) if (p(d, 10) && p(d, 18)) return true; return false; } // iets tussen hem en de buren
  muurtjes(e, ver) { const kant = e.team ? 1 : -1; return this.spel.bouw.el.filter(d => d.tex === 'muurtje_boven' && d.staat === 'vast').map(d => d.x + kant * 13).filter(x => Math.abs(x - e.x) < ver).sort((a, b) => Math.abs(a - e.x) - Math.abs(b - e.x)); }
  gevaar(x, y) { const s = this.spel; return s.zones.some(z => z.soort !== 'rook' && Math.hypot(z.x - x, z.y - y) < (z.r || 16) + 14) || s.objecten.some(o => !o.weg && o.soort === 'mijn' && Math.hypot(o.x - x, o.y - y) < 40); }
  // Na het schot: achter iets wegduiken, of anders een stukje bij de buren vandaan. Soms blijft hij gewoon staan kijken.
  terugtrekken() {
    const e = this.spel.actief(); if (!e) return; let beste = { s: this.gevaar(e.x, e.y) ? -60 : this.dekkingOp(e.x, e.y, e.team) ? 30 : 0, x: e.x };
    if (Math.random() < this.n.dekking || beste.s < 0) {
      const weg = e.team ? 1 : -1;
      for (const x of [...this.muurtjes(e, 200), ...[-180, -150, -120, -90, -60, -30, 30, 60, 90, 120, 150, 180].map(d => e.x + d)]) {
        if (x < 130 || x > W - 130) continue; const y = this.aankomst(e, x); if (y === null || this.gevaar(x, y)) continue;
        const v = (this.dekkingOp(x, y, e.team) ? 30 : 0) + (x - e.x) * weg * 0.05 - Math.abs(x - e.x) * 0.02 - (this.spel.levend(e.team).some(u => u !== e && Math.abs(u.x - x) < 24) ? 12 : 0);
        if (v > beste.s) beste = { s: v, x };
      }
    }
    return this.loopNaar(beste.x);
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
    if ((p.duur = (p.duur || 0) + dt) > 7) { p.x = e.x; return 0; } // komt er niet: dan maar vanaf hier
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
    if (w.direct || w.bal && w.soort === 'straal') { const z = this.besteSchot(e, p.k, e.x, e.y) || p; return { k: p.k, hoek: z.hoek + g() * n.hoek * 0.7, kracht: 1 }; }
    if (w.soort === 'straal') return { k: p.k, hoek: p.hoek + g() * n.hoek * 0.6, kracht: 1 };
    const z = this.besteSchot(e, p.k, e.x, e.y, p.hoek !== undefined && Math.abs(p.x - e.x) < 4 && s.beurt.schoten === 0 ? p : null) || p;
    // inschieten: het eerste schot op iemand is het wildst, daarna mikt hij beter
    const v = this.doelwit(e), sl = e.id + ':' + (v ? Math.round(v.x / 60) : 0), keer = this.inschiet[sl] || 0; this.inschiet[sl] = keer + 1;
    const maat = Math.max(0.5, 1.15 - keer * n.leert), maal = this.fout === 'kort' ? 0.82 : this.fout === 'ver' ? 1.15 : 1;
    const maak = () => ({ k: p.k, hoek: z.hoek + g() * n.hoek * maat, kracht: Math.min(1, Math.max(0.1, z.kracht * maal + g() * n.kracht * maat)), lont: z.lont, doel: z.doelX !== undefined ? { x: z.doelX + g() * n.hoek * 300, y: z.doelY } : null });
    let uit = maak(); if (w.soort === 'schot' || w.doel) return uit;
    // misschieten mag, maar niet beurt na beurt zijn eigen huis of familie opblazen (dat is alleen grappig als het af en toe gebeurt)
    for (let i = 0; i < 4 && this.fout !== 'roekeloos'; i++) { const b = s.baan(e.x, e.y + 16, uit.hoek, uit.kracht, p.k, 6, e.id, uit.lont ? { lont: uit.lont } : {}); if (waarde(s, e.team, p.k, b, { e, x: e.x, y: e.y }) > -8) break; uit = maak(); }
    return uit;
  }
}
function leeg(gen) { let r; do r = gen.next(); while (!r.done); return r.value; }
