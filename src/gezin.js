// Eigen gezinnen samenstellen: vier figuren kiezen, namen geven. Bewaard op dit toestel; online gaat het gezin mee naar de kamer.
import { FIGUUR, NAMEN } from './regels.js';

export const FIGUREN = FIGUUR.flat();
const EIGEN_NAAM = Object.fromEntries(FIGUREN.map((f, i) => [f, NAMEN.flat()[i]]));
const SLEUTEL = ['burenruzie-gezin', 'burenruzie-buren'];
const $ = (id) => document.getElementById(id);
export const schoneNaam = (s, n = 12) => [...String(s ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e<>&"`]/g, '').trim()].slice(0, n).join('').trim();

// Van een ander toestel of uit de opslag: alleen bekende figuren en nette namen. null = geen (geldig) gezin
export function schoonGezin(g) {
  if (!g || typeof g !== 'object' || !Array.isArray(g.leden) || g.leden.length !== 4) return null;
  const leden = g.leden.map(l => FIGUREN.includes(l?.fig) ? { fig: l.fig, naam: schoneNaam(l.naam) || EIGEN_NAAM[l.fig] } : null);
  return leden.every(Boolean) ? { naam: schoneNaam(g.naam, 14), leden } : null;
}
export const standaardGezin = (t) => ({ naam: '', leden: FIGUUR[t].map(fig => ({ fig, naam: EIGEN_NAAM[fig] })) });
export function leesGezin(t) { try { return schoonGezin(JSON.parse(localStorage.getItem(SLEUTEL[t]))); } catch { return null; } }
export function portret(fig) { const i = document.createElement('i'); i.className = 'portret'; i.style.backgroundImage = `url(./assets/mooi/fig_${fig}.webp)`; return i; }

// Het venster. open(tabs, klaar): tabs = ook het gezin van de buren (tegen de computer of samen op één telefoon)
export class GezinVenster {
  constructor() {
    this.t = 0; this.plek = 0; this.g = [null, null];
    $('gezinTabs').addEventListener('click', ev => { const k = ev.target.closest('[data-gezin]'); if (k) { this.t = +k.dataset.gezin; this.plek = 0; this.teken(); } });
    $('gezinNaam').addEventListener('input', () => { this.g[this.t].naam = $('gezinNaam').value; });
    $('gezinKlaar').addEventListener('click', () => this.sluit());
    for (const f of FIGUREN) { const k = document.createElement('button'); k.className = 'kiesFiguur'; k.dataset.fig = f; k.setAttribute('aria-label', EIGEN_NAAM[f]); k.append(portret(f)); k.addEventListener('click', () => this.kies(f)); $('gezinKeuze').append(k); }
    for (let i = 0; i < 4; i++) {
      const d = document.createElement('div'), k = document.createElement('button'), n = document.createElement('input'); d.className = 'gezinslid'; k.className = 'lidPortret'; k.setAttribute('aria-label', `Figuur ${i + 1} kiezen`);
      Object.assign(n, { maxLength: 12, autocomplete: 'off', enterKeyHint: 'done' }); n.setAttribute('aria-label', `Naam van figuur ${i + 1}`);
      k.addEventListener('click', () => { this.plek = i; this.teken(); }); n.addEventListener('focus', () => { this.plek = i; this.merk(); });
      n.addEventListener('input', () => { this.g[this.t].leden[i].naam = n.value; }); n.addEventListener('keydown', ev => { if (ev.key === 'Enter') n.blur(); });
      d.append(k, n); $('gezinLeden').append(d);
    }
  }
  open(tabs, klaar) { this.klaar = klaar; this.t = this.plek = 0; this.g = [0, 1].map(t => leesGezin(t) || standaardGezin(t)); this.was = JSON.stringify(this.g); $('gezinTabs').classList.toggle('verborgen', !tabs); $('gezin').classList.remove('verborgen'); this.teken(); }
  kies(fig) { const l = this.g[this.t].leden[this.plek], naam = schoneNaam(l.naam); if (!naam || naam === EIGEN_NAAM[l.fig]) l.naam = EIGEN_NAAM[fig]; l.fig = fig; this.teken(); } // een zelf bedachte naam blijft staan
  teken() {
    const g = this.g[this.t]; $('gezinNaam').value = g.naam; $('gezin').dataset.team = this.t;
    document.querySelectorAll('#gezinTabs [data-gezin]').forEach(k => k.classList.toggle('aan', +k.dataset.gezin === this.t));
    [...$('gezinLeden').children].forEach((d, i) => { d.firstChild.replaceChildren(portret(g.leden[i].fig)); d.lastChild.value = g.leden[i].naam; }); this.merk();
  }
  merk() { [...$('gezinLeden').children].forEach((d, i) => d.classList.toggle('aan', i === this.plek)); document.querySelectorAll('.kiesFiguur').forEach(k => k.classList.toggle('aan', k.dataset.fig === this.g[this.t].leden[this.plek].fig)); }
  sluit() {
    document.activeElement?.blur?.(); const was = JSON.parse(this.was);
    this.g.forEach((g, t) => { if (JSON.stringify(g) !== JSON.stringify(was[t])) localStorage.setItem(SLEUTEL[t], JSON.stringify(schoonGezin(g))); });
    $('gezin').classList.add('verborgen'); this.klaar?.();
  }
}
