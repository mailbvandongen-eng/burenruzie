// Geluid op de tv: alles staat uitgepakt klaar in één bestand (tools/tv-geluid.cjs), want mp3's uitpakken kost de tv te veel tijd.
// Zelfde functies als src/geluid.js, plus muziek en voor allebei een eigen sterkte (0 tot 10) en aan/uit.
import { NAMEN, STEMMEN, Geluid as Oud } from '../src/geluid.js';
import INHOUD from './geluid/inhoud.json';
export { NAMEN, STEMMEN };
const HZ = 22050, lees = (k, d) => { try { const v = localStorage.getItem('kortlontje-tv-' + k); return v === null ? d : v; } catch (e) { return d; } }, schrijf = (k, v) => { try { localStorage.setItem('kortlontje-tv-' + k, v); } catch (e) { /* mag niet: dan alleen nu */ } };
export class Geluid extends Oud {
  constructor() { super(); this.aan = true; this.stand = {}; for (const [k, d] of [['muziek', 5], ['effect', 8]]) this.stand[k] = { trap: Math.max(0, Math.min(10, Number(lees(k, d)) || 0)), aan: lees(k + '-aan', 'ja') === 'ja' }; }
  sterkte(k) { const s = this.stand[k]; return s.aan ? Math.pow(s.trap / 10, 1.6) * (k === 'muziek' ? 0.55 : 1) : 0; }
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended' && !document.hidden) this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.ctx = new AC(), rem = c.createDynamicsCompressor(); rem.threshold.value = -8; rem.ratio.value = 8; rem.connect(c.destination);
    this.uit = c.createGain(); this.muziekUit = c.createGain(); this.uit.gain.value = this.sterkte('effect'); this.muziekUit.gain.value = this.sterkte('muziek'); this.uit.connect(rem); this.muziekUit.connect(rem);
    const haal = (n) => fetch('./tv/geluid/' + n + '.pcm?v=' + INHOUD.code).then((r) => { if (!r.ok) throw Error(n); return r.arrayBuffer(); }).then((b) => new Int16Array(b));
    haal('effecten').then((d) => { this.ruw = d; const B = this.buf; for (const [n, van, tot] of INHOUD.effecten) Object.defineProperty(B, n, { configurable: true, enumerable: true, get: () => { const b = this.maak(d, van, tot); Object.defineProperty(B, n, { value: b, enumerable: true }); return b; } }); this.sfeer(); }).catch(() => { });
    haal('muziek').then((d) => this.rustig(d)).then((b) => { const s = this.ctx.createBufferSource(); s.buffer = b; s.loop = true; s.connect(this.muziekUit); s.start(); this.muziek = s; }).catch(() => { });
  }
  maak(d, van, tot) { const n = tot - van, b = this.ctx.createBuffer(1, n, HZ), u = b.getChannelData(0); for (let i = 0; i < n; i++) u[i] = d[van + i] / 32768; return b; }
  async rustig(d) { const b = this.ctx.createBuffer(1, d.length, HZ), u = b.getChannelData(0), N = 60000; for (let o = 0; o < d.length; o += N) { const e = Math.min(d.length, o + N); for (let i = o; i < e; i++) u[i] = d[i] / 32768; await new Promise((g) => setTimeout(g, 30)); } return b; }
  /** kanaal 'muziek' of 'effect' */
  zet(k, { trap, aan }) { const s = this.stand[k]; if (trap !== undefined) { s.trap = trap; s.aan = trap > 0; } if (aan !== undefined) { s.aan = aan; if (aan && !s.trap) s.trap = 5; } schrijf(k, s.trap); schrijf(k + '-aan', s.aan ? 'ja' : 'nee'); if (this.ctx) (k === 'muziek' ? this.muziekUit : this.uit).gain.setTargetAtTime(this.sterkte(k), this.ctx.currentTime, 0.05); }
  rust(ja) { if (this.ctx) ja ? this.ctx.suspend() : this.ctx.resume(); }
}
