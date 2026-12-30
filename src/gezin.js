// Teams samenstellen: welke ploeg, welke vier, en hoe ze heten. Bewaard op dit toestel; online gaat het team mee naar de kamer.
import { TEAMS, EIGEN_NAAM, standaardTeam } from './regels.js';

export const FIGUREN = Object.values(TEAMS).flatMap(t => t.figuren);
const SLEUTEL = ['burenruzie-team', 'burenruzie-overkant'];
const $ = (id) => document.getElementById(id);
export const schoneNaam = (s, n = 12) => [...String(s ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e<>&"`]/g, '').trim()].slice(0, n).join('').trim();
export const teamNaam = (g) => g?.naam || TEAMS[g?.team]?.naam || '';

// Van een ander toestel of uit de opslag: alleen bestaande teams en figuren, nette namen. null = geen geldig team
export function schoonGezin(g) {
  if (!g || typeof g !== 'object' || !Object.hasOwn(TEAMS, g.team) || !Array.isArray(g.leden) || g.leden.length !== 4) return null;
  const f = TEAMS[g.team].figuren, leden = g.leden.map(l => f.includes(l?.fig) ? { fig: l.fig, naam: schoneNaam(l.naam) || EIGEN_NAAM[l.fig] } : null);
  return leden.every(Boolean) && new Set(leden.map(l => l.fig)).size === 4 ? { team: g.team, naam: schoneNaam(g.naam, 14), leden } : null;
}
export const standaardGezin = standaardTeam;
export function leesGezin(t) { try { return schoonGezin(JSON.parse(localStorage.getItem(SLEUTEL[t]))); } catch { return null; } }
// Namen per figuur blijven bewaard, ook als je van ploeg wisselt
const leesNamen = () => { try { return JSON.parse(localStorage.getItem('burenruzie-namen')) || {}; } catch { return {}; } };
export const naamVan = (fig) => schoneNaam(leesNamen()[fig]) || EIGEN_NAAM[fig];
// Geplakte namenlijst "f01=Piet, f02=Riet": in één keer alle namen (van de eigen privépagina)
export function plakNamen(t) { const n = leesNamen(); let k = 0; for (const [, f, naam] of String(t).matchAll(/\b(f\d\d|b\d|m\d)\s*=\s*([^,;\n]+)/g)) if (FIGUREN.includes(f) && schoneNaam(naam)) { n[f] = schoneNaam(naam); k++; } if (!k) return 0; localStorage.setItem('burenruzie-namen', JSON.stringify(n)); for (const q of [0, 1]) { const g = leesGezin(q); if (g) { g.leden.forEach(l => { l.naam = naamVan(l.fig); }); localStorage.setItem(SLEUTEL[q], JSON.stringify(g)); } } return k; }
export function portret(fig) { const i = document.createElement('i'); i.className = 'portret'; i.style.backgroundImage = `url(./assets/klei/fig_${fig}.webp)`; return i; }

export class GezinVenster {
  constructor() {
    this.t = 0; this.plek = 0; this.g = [null, null];
    $('gezinTabs').addEventListener('click', ev => { const k = ev.target.closest('[data-gezin]'); if (k) { this.t = +k.dataset.gezin; this.plek = 0; this.teken(); } });
    for (const [id, tm] of Object.entries(TEAMS)) { const k = document.createElement('button'); k.dataset.team = id; k.className = 'ploeg'; k.append(...tm.figuren.slice(0, 3).map(portret)); const n = document.createElement('span'); n.textContent = tm.naam; k.append(n); k.addEventListener('click', () => this.ploeg(id)); $('gezinPloeg').append(k); }
    $('gezinNaam').addEventListener('input', () => { this.g[this.t].naam = $('gezinNaam').value; });
    $('gezinNaam').addEventListener('paste', ev => { const k = plakNamen(ev.clipboardData?.getData('text')); if (k) { ev.preventDefault(); this.g.forEach(g => g.leden.forEach(l => { l.naam = naamVan(l.fig); })); this.teken(); } });
    $('gezinKlaar').addEventListener('click', () => this.sluit());
    for (let i = 0; i < 4; i++) {
      const d = document.createElement('div'), k = document.createElement('button'), n = document.createElement('input'); d.className = 'gezinslid'; k.className = 'lidPortret'; k.setAttribute('aria-label', `Figuur ${i + 1} wisselen`);
      Object.assign(n, { maxLength: 12, autocomplete: 'off', enterKeyHint: 'done' }); n.setAttribute('aria-label', `Naam van figuur ${i + 1}`);
      k.addEventListener('click', () => this.wissel(i)); n.addEventListener('input', () => { this.g[this.t].leden[i].naam = n.value; }); n.addEventListener('keydown', ev => { if (ev.key === 'Enter') n.blur(); });
      d.append(k, n); $('gezinLeden').append(d);
    }
  }
  open(tabs, klaar) { this.klaar = klaar; this.t = 0; this.g = [0, 1].map(t => leesGezin(t) || standaardTeam(t)); this.was = JSON.stringify(this.g); $('gezinTabs').classList.toggle('verborgen', !tabs); $('gezin').classList.remove('verborgen'); this.teken(); }
  ploeg(id) { const g = this.g[this.t]; if (g.team === id) return; Object.assign(g, { team: id, leden: TEAMS[id].figuren.slice(0, 4).map(fig => ({ fig, naam: naamVan(fig) })) }); this.teken(); }
  wissel(i) { // tik op een figuur: de volgende uit deze ploeg die nog niet meedoet
    const g = this.g[this.t], f = TEAMS[g.team].figuren, vrij = f.filter(q => !g.leden.some(l => l.fig === q)); if (!vrij.length) { const a = g.leden[i], j = (i + 1) % 4; g.leden[i] = g.leden[j]; g.leden[j] = a; } else { const na = f.indexOf(g.leden[i].fig), fig = vrij.find(q => f.indexOf(q) > na) || vrij[0]; g.leden[i] = { fig, naam: naamVan(fig) }; } this.teken();
  }
  teken() {
    const g = this.g[this.t]; $('gezinNaam').value = g.naam; $('gezinNaam').placeholder = TEAMS[g.team].naam; $('gezin').dataset.kant = this.t; $('gezin').dataset.meer = TEAMS[g.team].figuren.length > 4 ? 1 : 0;
    document.querySelectorAll('#gezinTabs [data-gezin]').forEach(k => k.classList.toggle('aan', +k.dataset.gezin === this.t)); document.querySelectorAll('.ploeg').forEach(k => k.classList.toggle('aan', k.dataset.team === g.team));
    [...$('gezinLeden').children].forEach((d, i) => { d.firstChild.replaceChildren(portret(g.leden[i].fig)); d.lastChild.value = g.leden[i].naam; });
  }
  sluit() {
    document.activeElement?.blur?.(); const was = JSON.parse(this.was), n = leesNamen();
    this.g.forEach((g, t) => { if (JSON.stringify(g) !== JSON.stringify(was[t])) { localStorage.setItem(SLEUTEL[t], JSON.stringify(schoonGezin(g))); for (const l of g.leden) if (schoneNaam(l.naam)) n[l.fig] = schoneNaam(l.naam); } }); localStorage.setItem('burenruzie-namen', JSON.stringify(n));
    $('gezin').classList.add('verborgen'); this.klaar?.();
  }
}
