// De computerspeler. Rekent schoten vooruit met dezelfde natuurkunde als het spel en kiest de beste zet.
// Moeilijkheid: 1 = makkelijk (mikt slordig, koopt weinig), 2 = normaal, 3 = moeilijk (mikt scherp, koopt slim).
import { WAPENS, SOORTEN, LIJF, LOOP_BUDGET, MAX_FIGUREN, TOREN, TOREN_SCHADE } from './regels.js';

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

function besteSchot(spel, e, wapen, fijn = true) {
  const sx = e.x, sy = e.y + 18; let beste = null;
  const doel = (h, k) => {
    const p = spel.baan(sx + Math.cos(h) * 14, sy + Math.sin(h) * 14, h, k, wapen, 6, e.id);
    const v = waarde(spel, e.team, wapen, p);
    if (!beste || v > beste.v) beste = { v, hoek: h, kracht: k, wapen, p };
  };
  for (let h = 0.05; h < Math.PI - 0.04; h += 0.07) for (let k = 0.2; k <= 1.001; k += 0.065) doel(h, k);
  if (fijn && beste && beste.v > 0) {
    const b0 = { ...beste };
    for (let dh = -0.06; dh <= 0.06; dh += 0.015) for (let dk = -0.05; dk <= 0.05; dk += 0.0125) { const k = b0.kracht + dk; if (k > 0.1 && k <= 1) doel(b0.hoek + dh, k); }
  }
  return beste;
}

// Geeft een plan: { koop: [...], eenheid, lopen (dx), actie: {soort, hoek, kracht, doel} }
export function kiesZet(spel, opties = {}) {
  const team = spel.beurt.team, t = spel.teams[team], niveau = spel.moeilijk;
  const plan = { koop: [], acties: [] };
  const eigen = spel.levend(team);
  let beste = null;
  const kan = (k) => t.goud >= WAPENS[k].prijs;
  const kandidaten = opties.alleenEenheid ? eigen.filter(e => e.id === opties.alleenEenheid) : (spel.beurt.budget < LOOP_BUDGET ? [spel.actief()] : eigen);
  for (const e of kandidaten) {
    const wapens = [...SOORTEN[e.soort].wapens];
    if (niveau >= 2 || t.goud > 120) { if (kan('katapult')) wapens.push('katapult'); if (kan('blijde') && niveau >= 2) wapens.push('blijde'); }
    for (const wp of wapens) {
      const w = WAPENS[wp];
      let z = null;
      if (w.soort === 'schot') { z = besteSchot(spel, e, wp, niveau >= 2); if (z && w.prijs) z.v -= w.prijs * 0.35; }
      else if (w.soort === 'slag') {
        for (const kijk of [1, -1]) {
          const doel = spel.levend().filter(u => u !== e && Math.sign(u.x - e.x) === kijk && Math.abs(u.x - e.x) < w.bereik && Math.abs(u.y - e.y) < 24);
          const v = doel.reduce((s, u) => s + (u.team === team ? -w.schade * 1.6 : Math.min(u.hp, w.schade) + 10), 0);
          if (doel.length && (!z || v > z.v)) z = { v, wapen: wp, kijk };
        }
      } else if (w.soort === 'genees') {
        for (const u of eigen) if (Math.hypot(u.x - e.x, u.y - e.y) <= w.bereik && u.hp < u.max - 10) {
          const v = Math.min(w.heel, u.max - u.hp) * (u.hp < 45 ? 1.3 : 0.8);
          if (!z || v > z.v) z = { v, wapen: wp, doel: u.id };
        }
      }
      if (z && (!beste || z.v > beste.v)) beste = { ...z, eenheid: e.id };
    }
  }
  // Te weinig te winnen: eerst een stukje lopen naar de tegenstander (alleen als er nog niet gelopen is)
  if ((!beste || beste.v < 10) && spel.beurt.budget >= LOOP_BUDGET && !opties.alleenEenheid) {
    const e = eigen.slice().sort((a, b) => Math.abs(a.x - spel.bron.x) - Math.abs(b.x - spel.bron.x))[0];
    const vijand = spel.levend(1 - team).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0];
    if (e && vijand) return { koop: [], eenheid: e.id, lopen: Math.sign(vijand.x - e.x) * LOOP_BUDGET * (0.6 + Math.random() * 0.35) };
  }
  if (!beste) return { koop: [], eenheid: eigen[0].id, actie: { soort: 'wachten' } };
  // Iets kopen: een strijder erbij als we er weinig hebben, soms een muur
  if (t.goud - (WAPENS[beste.wapen].prijs || 0) >= WAPENS.strijder.prijs + 10 && eigen.length < Math.min(MAX_FIGUREN, niveau + 2)) plan.koop.push('strijder');
  if (WAPENS[beste.wapen].koop) plan.koop.unshift(beste.wapen);
  plan.eenheid = beste.eenheid;
  const r = RUIS[niveau] || RUIS[2], g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  if (WAPENS[beste.wapen].soort === 'schot') plan.actie = { soort: 'schot', wapen: beste.wapen, hoek: beste.hoek + g() * r.hoek, kracht: Math.min(1, Math.max(0.1, beste.kracht + g() * r.kracht)), v: beste.v };
  else if (beste.wapen === 'zwaard') plan.actie = { soort: 'slag', kijk: beste.kijk, v: beste.v };
  else plan.actie = { soort: 'genees', doel: beste.doel, v: beste.v };
  return plan;
}
