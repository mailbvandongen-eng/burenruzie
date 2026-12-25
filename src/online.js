// Online met vrienden: verbinding met de kamer (online/worker.js), wachtkamer en doorgeven van beurten.
// Wie aan de beurt is rekent; de anderen krijgen zijn bewegingen live en spelen het schot na. Aan het eind van de beurt
// laadt iedereen dezelfde stand. main.js bepaalt wat er met het spel gebeurt (opStaat, opLive, opEinde, begin).
const LOKAAL = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
const SERVER = LOKAAL ? 'http://127.0.0.1:8842' : 'https://burenruzie-online.bobvindt.nl';
const $ = (id) => document.getElementById(id);
const toon = (id, aan) => $(id).classList.toggle('verborgen', !aan);

export class Online {
  constructor(haken) {
    Object.assign(this, { haken, id: null, ws: null, aan: false, jij: null, spelers: [], nr: 0, wie: null, over: false, begonnen: false, afgelopen: false, baas: null, laatsteStaat: null, wachtrij: null, poging: 0 });
    $('onlineKnop').addEventListener('click', () => this.open(null));
    $('onlineNaamRij').addEventListener('submit', ev => { ev.preventDefault(); this.naamKlaar(); });
    $('onlineWeg').addEventListener('click', () => this.verlaat());
    $('onlineStart').addEventListener('click', () => { if (this.ikBenBaas() && this.verbonden()) this.stuur({ t: 'start', ...haken.nieuwSpel() }); });
    $('onlineKopie').addEventListener('click', async () => { try { await navigator.clipboard.writeText(this.link()); $('onlineKopie').textContent = 'Gekopieerd'; } catch { prompt('Link', this.link()); } setTimeout(() => { $('onlineKopie').textContent = 'Kopieer de link'; }, 1800); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && this.aan) this.controleer(); });
    addEventListener('online', () => { if (this.aan) this.controleer(); });
    setInterval(() => { if (this.aan && !document.hidden) this.controleer(); }, 12000);
    const m = new URLSearchParams(location.search).get('potje'); this.uitLink = /^[a-z0-9]{12}$/.test(m || '') ? m : null;
  }
  link() { return `${location.origin}${location.pathname}?potje=${this.id}`; }
  ikBenBaas() { return this.jij !== null && this.jij === this.baas; }
  mijnBeurt() { return this.aan && this.wie === this.jij; }
  verbonden() { return this.ws?.readyState === 1 && this.jij !== null; }
  speler(id) { return this.spelers.find(s => s.id === id); }
  // zelfde verdeling als de server: plek 0 en 2 = Blauw, 1 en 3 = Rood, figuren om en om
  vanWie(team, j) { const l = this.spelers.filter(s => s.plek % 2 === team).sort((a, b) => a.plek - b.plek); return l.length ? l[j % l.length] : null; }

  // ---------- wachtkamer ----------
  open(id) {
    this.id = id; this.aan = true; this.kamerKlaar = false; toon('begin', false); toon('online', true); this.meld('');
    toon('onlineNaamRij', true); toon('onlineKamer', false); $('onlineNaam').value = localStorage.getItem('burenruzie-naam') || '';
    $('onlineIn').textContent = id ? 'Doe mee' : 'Maak een potje';
  }
  async naamKlaar() {
    const naam = $('onlineNaam').value.trim().slice(0, 12); if (!naam) { $('onlineNaam').focus(); return; }
    localStorage.setItem('burenruzie-naam', naam); $('onlineNaam').blur(); $('onlineIn').disabled = true;
    try {
      if (!this.id) { const r = await fetch(SERVER + '/nieuw', { method: 'POST' }); if (!r.ok) throw 0; this.id = (await r.json()).id; }
      history.replaceState(null, '', '?potje=' + this.id); localStorage.setItem('burenruzie-potje', this.id); this.verbind();
    } catch { this.meld('Geen verbinding. Probeer het zo nog eens.'); }
    $('onlineIn').disabled = false;
  }
  meld(t) { $('onlineMelding').textContent = t; toon('onlineMelding', !!t); }
  geheim() { let g = localStorage.getItem('burenruzie-speler'); if (!g) { g = crypto.randomUUID ? crypto.randomUUID() : [...crypto.getRandomValues(new Uint8Array(18))].map(b => b.toString(16).padStart(2, '0')).join(''); localStorage.setItem('burenruzie-speler', g); } return g; }
  tekenKamer() {
    toon('onlineNaamRij', false); toon('onlineKamer', true); const p = $('onlinePlekken'); p.textContent = '';
    for (let i = 0; i < 4; i++) { const s = this.spelers.find(s => s.plek === i), d = document.createElement('div'); d.className = `plek ${i % 2 ? 'rood' : ''} ${s ? '' : 'leeg'} ${s && !s.er ? 'weg' : ''} ${s?.id === this.jij ? 'jij' : ''}`; d.textContent = s ? s.naam : ''; p.append(d); }
    $('onlineApp').href = 'https://wa.me/?text=' + encodeURIComponent('Burenruzie! Kom jij je huis verdedigen? ' + this.link());
    const n = this.spelers.filter(s => s.er).length; toon('onlineStart', this.ikBenBaas()); $('onlineStart').disabled = n < 2; $('onlineStart').textContent = this.afgelopen ? 'Nog een keer' : 'Start';
    for (const id of ['onlineApp', 'onlineKopie']) toon(id, !this.begonnen);
  }
  toonKamer() { toon('online', true); this.tekenKamer(); }
  verlaat() { this.aan = false; this.jij = null; this.wachtrij = null; const w = this.ws; this.ws = null; try { w?.close(); } catch { } this.spelers = []; this.begonnen = this.afgelopen = false; this.nr = 0; this.wie = null; this.laatsteStaat = null; toon('geenVerbinding', false); toon('online', false); this.id = this.uitLink = null; this.geladen = false; localStorage.removeItem('burenruzie-potje'); history.replaceState(null, '', location.pathname); this.haken.weg(); }

  // ---------- verbinding (herstelt zichzelf: iPhone legt hem stil zodra je naar WhatsApp gaat) ----------
  verbind() {
    clearTimeout(this.klok); if (!this.aan || !this.id) return; const oud = this.ws; this.ws = null; try { oud?.close(); } catch { }
    const ws = this.ws = new WebSocket(SERVER.replace(/^http/, 'ws') + '/kamer/' + this.id);
    ws.onopen = () => { if (ws === this.ws) ws.send(JSON.stringify({ t: 'hallo', naam: localStorage.getItem('burenruzie-naam') || '', geheim: this.geheim() })); };
    ws.onmessage = ev => { if (ws !== this.ws) return; this.pong = performance.now(); if (ev.data === 'pong') return; let d; try { d = JSON.parse(ev.data); } catch { return; } this.bericht(d); };
    ws.onclose = () => { if (ws !== this.ws) return; this.ws = null; if (!this.aan) return; toon('geenVerbinding', this.kamerKlaar); this.klok = setTimeout(() => this.verbind(), Math.min(5000, 500 * 2 ** this.poging++)); };
  }
  controleer() {
    if (!this.id || !this.kamerKlaar) return; if (!this.ws) return this.verbind();
    if (this.ws.readyState !== 1) return; const t = performance.now(), ws = this.ws; try { ws.send('ping'); } catch { }
    setTimeout(() => { if (ws === this.ws && !((this.pong || 0) >= t)) this.verbind(); }, 5000);
  }
  stuur(d) { if (this.ws?.readyState === 1) { this.ws.send(JSON.stringify(d)); return true; } return false; }
  live(d) { this.stuur({ ...d, t: 'live', nr: this.nr }); }
  // einde van mijn beurt: moet aankomen, dus bewaren tot de server verder is
  klaar(d) { this.wachtrij = { ...d, nr: this.nr }; this.stuur(this.wachtrij); }
  bericht(d) {
    if (d.t === 'nee') { this.id = null; this.ws = null; toon('onlineNaamRij', false); this.meld({ vol: 'Dit potje zit vol.', bezig: 'Dit potje is al begonnen.', weg: 'Dit potje bestaat niet meer.' }[d.reden] || 'Dat lukt niet.'); return; }
    if (d.t === 'kamer') {
      this.poging = 0; if (d.afgelopen) { this.wachtrij = null; this.geladen = false; } toon('geenVerbinding', false); const eerst = !this.kamerKlaar; this.kamerKlaar = true;
      Object.assign(this, { jij: d.jij, baas: d.baas, spelers: d.spelers, begonnen: d.begonnen, afgelopen: d.afgelopen });
      if (!$('online').classList.contains('verborgen') || (eerst && !d.begonnen)) this.tekenKamer(); this.haken.opSpelers(); return;
    }
    if (d.t === 'staat') {
      if (this.wachtrij) { if (d.nr === this.wachtrij.nr && d.wie === this.jij && !d.over) { this.stuur(this.wachtrij); return; } this.wachtrij = null; }
      if (d.nr === this.nr && d.wie === this.wie && d.over === this.over && this.geladen) return; // zelfde beurt, verbinding was even weg
      Object.assign(this, { nr: d.nr, wie: d.wie, over: d.over, geladen: true }); toon('online', false); this.haken.opStaat(d.staat); return;
    }
    if (d.t === 'live' && d.nr === this.nr) this.haken.opLive(d);
    if (d.t === 'einde' && d.nr === this.nr) this.haken.opEinde(d);
  }
}
