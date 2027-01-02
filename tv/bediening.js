// Afstandsbediening: pijltjes, OK en Terug. Richten en lopen gaan via het toetsenbord van het spel, menu's via de controller (voor.js).
// Terug tijdens je beurt zet de rand op het rijtje knoppen rechtsonder (DAX, wapen, springen, menu); nog een keer Terug sluit het.
import { taal, zetTaal, t } from './taal.js';
const $ = (id) => document.getElementById(id), dicht = (id) => $(id).classList.contains('verborgen');
export function koppel(K) {   // K: wat main.js deelt (zie tools/bouw-tv.mjs)
  const rij = $('tvRij'); let open = false;
  const zet = (ja) => { open = ja; document.body.classList.toggle('rijOpen', ja); };
  const sluit = () => zet(false);
  $('tvSpring').addEventListener('click', () => { sluit(); if (K.mijn()) K.spring(); }); $('tvMenu').addEventListener('click', () => { sluit(); menu(); });
  $('kWapen').addEventListener('click', sluit); $('kDax').addEventListener('click', sluit);
  const menu = () => { document.body.classList.toggle('inBegin', !dicht('begin')); $('menuVerder').dataset.t = dicht('begin') ? 'Verder' : 'Sluiten'; $('menuVerder').textContent = t($('menuVerder').dataset.t); toon(); $('menu').classList.remove('verborgen'); };
  $('tvBeginMenu').addEventListener('click', menu); $('menuKnop').addEventListener('click', menu);
  const weg = () => { if (window.parent !== window) window.parent.postMessage('tv-terug', '*'); else if (history.length > 1) history.back(); };
  // muziek en geluiden: een lont die langer wordt; links en rechts = zachter en harder, OK = aan of uit
  const LONT = [['volMuziek', 'muziek'], ['volEffect', 'effect']];
  const toon = () => { for (const [id, k] of LONT) { const s = K.geluid.stand[k], r = $(id); r.value = s.aan ? s.trap : 0; r.style.setProperty('--v', (s.aan ? s.trap : 0) * 10 + '%'); r.classList.toggle('uit', !s.aan); } };
  for (const [id, k] of LONT) { $(id).addEventListener('input', () => { K.geluid.start(); K.geluid.zet(k, { trap: Number($(id).value) }); toon(); if (k === 'effect') K.geluid.speel('plof', { volume: 0.8 }); }); $(id).addEventListener('click', () => { K.geluid.zet(k, { aan: !K.geluid.stand[k].aan }); toon(); }); }
  $('menuTaal').addEventListener('click', () => { zetTaal(taal() === 'en' ? 'nl' : 'en'); K.namen(); menu(); });
  zetTaal(); K.namen(); toon();
  // wat de opmaak niet zelf kan zien in deze oude browser
  const kijk = () => { document.body.classList.toggle('film', !dicht('film')); document.body.classList.toggle('gezinOpen', !dicht('gezin')); if (open && (!K.mijn() || K.laagZonder())) sluit(); };
  new MutationObserver(kijk).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', () => K.geluid.rust(document.hidden));
  window.KL = {
    laag: () => K.laag(), mijn: () => K.mijn(), doel: () => K.doelNodig(), wapens: () => K.wapens(),
    terug() { // de Terug-knop; waar = er is niets meer om te sluiten
      const l = K.laag(); if (!l) { if (K.mijn()) zet(true); else menu(); return; }
      if (l.id === 'begin') weg(); else if (l.id === 'einde') $('naarBegin').click(); else if (l.id === 'door') menu(); else l.back();
    },
  };
  return { laag: () => (open ? { id: 'rij', els: [$('kWapen'), $('kDax'), $('tvSpring'), $('tvMenu')].filter((e) => !e.disabled && !e.classList.contains('verborgen')), back: sluit, modal: true } : null), weg, menu };
}
