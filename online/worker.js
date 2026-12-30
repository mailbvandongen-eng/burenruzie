// Burenruzie online: één kamer (Durable Object) per potje. De telefoon die aan de beurt is rekent; de kamer geeft door,
// bewaart de stand aan het begin van elke beurt en laat een ander (met de computer) de beurt doen als iemand weg is.
import { DurableObject } from 'cloudflare:workers';

const MAG = [/^https:\/\/(www\.)?bobvindt\.nl$/, /^https:\/\/mailbvandongen-eng\.github\.io$/, /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/];
const WEG_NA = 20_000, BEURT_MAX = 100_000, BEWAAR = 7 * 24 * 3600_000, MAX_STAAT = 600_000, MAX_LIVE = 2_000;
const TEKENS = 'abcdefghjkmnpqrstuvwxyz23456789';
const willekeurig = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map(b => TEKENS[b % TEKENS.length]).join('');

export default {
  async fetch(req, env) {
    const url = new URL(req.url), oorsprong = req.headers.get('Origin') || '', mag = MAG.some(r => r.test(oorsprong));
    const kop = mag ? { 'Access-Control-Allow-Origin': oorsprong, 'Vary': 'Origin' } : {};
    if (!mag) return new Response('Niet toegestaan', { status: 403 });
    if (url.pathname === '/nieuw' && req.method === 'POST') {
      let id = null; for (let i = 0; i < 6 && !id; i++) { const c = willekeurig(5); if (await env.KAMER.get(env.KAMER.idFromName(c)).maak()) id = c; } // korte code om over te typen; bezet = een andere
      if (!id) return new Response('Probeer opnieuw', { status: 503, headers: kop });
      return Response.json({ id }, { headers: kop });
    }
    const m = url.pathname.match(/^\/kamer\/([a-z0-9]{12}|[a-z0-9]{5})$/);
    if (m && req.headers.get('Upgrade') === 'websocket') return env.KAMER.get(env.KAMER.idFromName(m[1])).fetch(req);
    return new Response('Niet gevonden', { status: 404, headers: kop });
  },
};

const TEAMS = { buren: ['b1', 'b2', 'b3', 'b4'], grote: ['f01', 'f02', 'f03', 'f04', 'f05', 'f06'], kleine: ['f07', 'f08', 'f09', 'f10', 'f11'], me: ['m1', 'm2', 'm3', 'm4'] };
const schoon = (s, n) => [...String(s ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e<>&"`]/g, '').trim()].slice(0, n).join('').trim();
// team van een speler: alleen bekende ploegen en figuren, korte namen (zelfde regels als src/gezin.js)
function schoonGezin(g) {
  if (!g || typeof g !== 'object' || !Object.hasOwn(TEAMS, g.team) || !Array.isArray(g.leden) || g.leden.length !== 4 || !g.leden.every(l => TEAMS[g.team].includes(l?.fig)) || new Set(g.leden.map(l => l.fig)).size !== 4) return null;
  return { team: g.team, naam: schoon(g.naam, 14), leden: g.leden.map(l => ({ fig: l.fig, naam: schoon(l.naam, 12) })) };
}

export class Kamer extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => { this.k = await ctx.storage.get('kamer'); });
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  async maak() {
    if (this.k) return false;
    this.k = { spelers: [], begonnen: false, afgelopen: false, nr: 0, wie: null, over: false, team: 0, j: 0 };
    await this.bewaar(); await this.ctx.storage.setAlarm(Date.now() + BEWAAR); return true;
  }
  bewaar() { this.k.laatst = Date.now(); return this.ctx.storage.put('kamer', this.k); }
  async fetch() {
    const { 0: klant, 1: ws } = new WebSocketPair(); this.ctx.acceptWebSocket(ws);
    if (!this.k) { ws.send(JSON.stringify({ t: 'nee', reden: 'weg' })); ws.close(4004, 'weg'); }
    return new Response(null, { status: 101, webSocket: klant });
  }

  // ---------- wie is er ----------
  wieIs(ws) { return ws.deserializeAttachment()?.id ?? null; }
  aanwezig(behalve = null) { return new Set(this.ctx.getWebSockets().filter(w => w !== behalve && w.readyState === 1).map(w => this.wieIs(w)).filter(x => x !== null)); }
  zend(d, behalve = null) { const s = typeof d === 'string' ? d : JSON.stringify(d); for (const w of this.ctx.getWebSockets()) if (w !== behalve && this.wieIs(w) !== null) try { w.send(s); } catch { } }
  zendKamer(weg = null) {
    const er = this.aanwezig(weg), k = this.k;
    for (const w of this.ctx.getWebSockets()) { const jij = this.wieIs(w); if (jij === null || w === weg) continue;
      try { w.send(JSON.stringify({ t: 'kamer', jij, baas: this.baas(er), spelers: k.spelers.map(s => ({ id: s.id, naam: s.naam, plek: s.plek, er: er.has(s.id), gezin: s.gezin || null, overkant: s.overkant || null, gewonnen: s.gewonnen || 0 })), begonnen: k.begonnen, afgelopen: k.afgelopen })); } catch { } }
  }
  baas(er) { return (this.k.spelers.find(s => er.has(s.id)) || this.k.spelers[0])?.id ?? null; } // de eerste die er is mag starten
  async staatBericht() { const k = this.k; return { t: 'staat', nr: k.nr, wie: k.wie, over: k.over, staat: await this.ctx.storage.get('staat') }; }
  // plek 0 en 2 = Blauw, 1 en 3 = Rood; de figuren van een gezin worden om en om verdeeld
  vanWie(team, j) { const l = this.k.spelers.filter(s => s.plek % 2 === team).sort((a, b) => a.plek - b.plek); return l.length ? l[j % l.length].id : this.k.spelers[0].id; }

  async webSocketMessage(ws, ruw) {
    if (typeof ruw !== 'string' || ruw.length > MAX_STAAT || !this.k) return;
    let d; try { d = JSON.parse(ruw); } catch { return; } if (!d || typeof d !== 'object') return;
    const k = this.k, ik = this.wieIs(ws);
    if (d.t === 'hallo') return ik === null ? this.hallo(ws, d) : undefined;
    if (ik === null) return;
    if (d.t === 'live') { if (ik === k.wie && d.nr === k.nr && !k.afgelopen && ruw.length <= MAX_LIVE) this.zend(ruw, ws); return; }
    if ((d.t === 'gezin' || d.t === 'plek') && (!k.begonnen || k.afgelopen)) { // in de wachtkamer: ander gezin of andere kant
      const s = k.spelers.find(s => s.id === ik); if (!s) return;
      if (d.t === 'gezin') Object.assign(s, { gezin: schoonGezin(d.gezin), overkant: schoonGezin(d.overkant) });
      else { if (![0, 1, 2, 3].includes(d.plek) || k.spelers.some(a => a.plek === d.plek)) return; s.plek = d.plek; }
      await this.bewaar(); this.zendKamer(); return;
    }
    if (d.t === 'start') {
      const er = this.aanwezig(); if ((k.begonnen && !k.afgelopen) || ik !== this.baas(er) || ![0, 1].every(t => k.spelers.some(s => er.has(s.id) && s.plek % 2 === t)) || !this.goed(d)) return;
      k.spelers = k.spelers.filter(s => er.has(s.id)); // wie weg is speelt niet mee
      Object.assign(k, { begonnen: true, afgelopen: false }); return this.nieuweBeurt(d, 1);
    }
    if (ik !== k.wie || !k.begonnen || k.afgelopen) return;
    if (d.t === 'beurt' && d.nr === k.nr && this.goed(d)) return this.nieuweBeurt(d, k.nr + 1);
    if (d.t === 'einde' && d.nr === k.nr && typeof d.staat === 'string') { k.afgelopen = true; if (d.winnaar === 0 || d.winnaar === 1) for (const s of k.spelers) if (s.plek % 2 === d.winnaar) s.gewonnen = (s.gewonnen || 0) + 1; await this.bewaar(); this.zend(ruw, ws); this.zendKamer(); await this.ctx.storage.setAlarm(Date.now() + BEWAAR); }
  }
  goed(d) { return typeof d.staat === 'string' && (d.team === 0 || d.team === 1) && Number.isInteger(d.j) && d.j >= 0 && d.j < 8; }
  async nieuweBeurt(d, nr) {
    Object.assign(this.k, { nr, team: d.team, j: d.j, wie: this.vanWie(d.team, d.j), over: false });
    await this.ctx.storage.put('staat', d.staat); await this.bewaar(); this.zendKamer(); this.zend(await this.staatBericht());
    await this.ctx.storage.setAlarm(Date.now() + (this.aanwezig().has(this.k.wie) ? BEURT_MAX : WEG_NA));
  }
  async hallo(ws, d) {
    const k = this.k, naam = schoon(d.naam, 12) || 'Buur', vrij = [0, 1, 2, 3].find(p => !k.spelers.some(s => s.plek === p));
    // iedereen in een kamer moet dezelfde spelregels hebben (v = versie van de stand); een lege kamer neemt de nieuwe versie over
    const v = Number.isInteger(d.v) ? d.v : 7; if ((!k.begonnen || k.afgelopen) && !this.aanwezig(ws).size) k.v = v;
    if ((k.v ?? 7) !== v) { ws.send(JSON.stringify({ t: 'nee', reden: 'oud' })); ws.close(4003, 'nee'); return; }
    let s = k.spelers.find(s => typeof d.geheim === 'string' && s.geheim === d.geheim);
    if (!s) {
      if (k.begonnen || k.spelers.length >= 4) { ws.send(JSON.stringify({ t: 'nee', reden: k.begonnen ? 'bezig' : 'vol' })); ws.close(4003, 'nee'); return; }
      const g = typeof d.geheim === 'string' && /^[a-z0-9-]{16,64}$/.test(d.geheim) ? d.geheim : crypto.randomUUID();
      s = { id: (k.volg = (k.volg || 0) + 1), geheim: g, naam, plek: vrij, gezin: schoonGezin(d.gezin), overkant: schoonGezin(d.overkant) }; k.spelers.push(s);
    } else if (!k.begonnen || k.afgelopen) Object.assign(s, { naam, gezin: schoonGezin(d.gezin), overkant: schoonGezin(d.overkant) });
    for (const w of this.ctx.getWebSockets()) if (w !== ws && this.wieIs(w) === s.id) { w.serializeAttachment(null); try { w.close(4001, 'elders'); } catch { } } // zelfde speler, nieuwe verbinding
    ws.serializeAttachment({ id: s.id }); await this.bewaar(); this.zendKamer();
    if (k.begonnen && !k.afgelopen) {
      ws.send(JSON.stringify(await this.staatBericht()));
      await this.ctx.storage.setAlarm(Date.now() + (this.aanwezig().has(k.wie) ? BEURT_MAX : WEG_NA));
    }
  }
  async webSocketClose(ws) { await this.weg(ws); }
  async webSocketError(ws) { await this.weg(ws); }
  async weg(ws) {
    const id = this.wieIs(ws); if (id === null || !this.k) return; ws.serializeAttachment(null); this.zendKamer(ws);
    const er = this.aanwezig(ws), k = this.k;
    if (!er.size) await this.ctx.storage.setAlarm(Date.now() + BEWAAR); else if (k.begonnen && !k.afgelopen && id === k.wie && !er.has(id)) await this.ctx.storage.setAlarm(Date.now() + WEG_NA);
  }
  async alarm() {
    const k = this.k, er = this.aanwezig(); if (!k) return;
    if (!er.size) { // pas wissen als er een week niemand is geweest
      const nog = (k.laatst || 0) + BEWAAR - Date.now(); if (nog > 60_000) { await this.ctx.storage.setAlarm(Date.now() + nog); return; }
      await this.ctx.storage.deleteAll(); this.k = undefined; return;
    }
    if (!k.begonnen || k.afgelopen) { await this.ctx.storage.setAlarm(Date.now() + BEWAAR); return; }
    // de speler is weg of reageert niet: iemand anders laat de computer deze beurt doen
    const ander = [...er].find(i => i !== k.wie) ?? [...er][0]; k.wie = ander; k.over = true; await this.bewaar();
    this.zend(await this.staatBericht()); await this.ctx.storage.setAlarm(Date.now() + BEURT_MAX);
  }
}
