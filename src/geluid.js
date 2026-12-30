// Echte opnames (Freesound, Kenney) en de stemmen van de gezinnen (eigen opnames van Bob), afgespeeld met Web Audio. Bronnen in README.
const NAMEN = ['inslag', 'knal', 'plof', 'plons', 'val', 'juich', 'klang', 'vuur', 'au1', 'au2', 'au3', 'kraak', 'steen', 'stap1', 'stap2', 'doek', 'pan', 'vliegtuig', 'fluit', 'splat', 'motor', 'heli', 'drone', 'radio', 'klik', 'kliko', 'stofzuiger', 'sis', 'hoest', 'walkie', 'glas', 'maaier', 'scheet', 'vlam', 'vuurwerk', 'ratel', 'brander', 'giert', 'blaf', 'grom', 'tape', 'sirene', 'straal', 'schiettuig', 'kurk', 'verte'];
export const STEMMEN = ['amazing', 'boring', 'brilliant', 'bummer', 'byebye', 'comeonthen', 'coward', 'drop', 'excellent', 'fatality', 'fire', 'firstblood', 'flawless', 'goaway', 'grenade', 'hello', 'hurry', 'illgetyou', 'incoming', 'jump1', 'jump2', 'justyouwait', 'laugh', 'leavemealone', 'missed', 'nooo', 'ohdear', 'oinutter', 'ooff1', 'ooff2', 'ooff3', 'oops', 'orders', 'ouch', 'ow1', 'ow2', 'ow3', 'perfect', 'revenge', 'runaway', 'stupid', 'takecover', 'traitor', 'uhoh', 'victory', 'watchthis', 'whatthe', 'yessir', 'youllregretthat'];
export class Geluid {
  constructor() { this.buf = {}; this.aan = localStorage.getItem('beleg-geluid') !== 'uit'; this.ctx = null; this.sfeerBron = null; }
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    this.ctx = new AC(); this.uit = this.ctx.createGain(); this.uit.gain.value = this.aan ? 1 : 0; this.uit.connect(this.ctx.destination);
    for (const n of STEMMEN) fetch(`./assets/geluid/stem/${n}.mp3`).then(r => r.arrayBuffer()).then(b => this.ctx.decodeAudioData(b)).then(d => { this.buf['stem:' + n] = d; }).catch(() => {});
    for (const n of NAMEN) fetch(`./assets/geluid/${n}.mp3`).then(r => r.arrayBuffer()).then(b => this.ctx.decodeAudioData(b)).then(d => { this.buf[n] = d; if (n === 'verte') this.sfeer(); }).catch(() => {});
  }
  zetAan(aan) { this.aan = aan; localStorage.setItem('beleg-geluid', aan ? 'aan' : 'uit'); if (this.uit) this.uit.gain.setTargetAtTime(aan ? 1 : 0, this.ctx.currentTime, 0.05); }
  speel(naam, { volume = 1, toon = 1, variatie = 0.06, x = null, camX = null } = {}) {
    const b = this.buf[naam]; if (!b || !this.ctx || this.stil) return;
    const bron = this.ctx.createBufferSource(); bron.buffer = b; bron.playbackRate.value = toon * (1 + (Math.random() - 0.5) * variatie * 2);
    const g = this.ctx.createGain(); g.gain.value = volume; let laatste = g;
    if (x !== null && camX !== null && this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = Math.max(-0.8, Math.min(0.8, (x - camX) / 500)); g.connect(p); laatste = p; }
    bron.connect(g); laatste.connect(this.uit); bron.start(); return bron;
  }
  // Eén stem tegelijk (zoals in de klassieke spellen): een nieuwe kreet wacht niet, hij valt weg als er al iemand praat.
  // namen: één naam of een lijst (dan een willekeurige). belangrijk: onderbreekt de stem die nu praat.
  stem(namen, { toon = 1, x = null, camX = null, belangrijk = false, volume = 0.95 } = {}) {
    if (!this.ctx) return null; const nu = this.ctx.currentTime;
    if (!belangrijk && this.stemTot > nu) return null;
    const lijst = Array.isArray(namen) ? namen : [namen], naam = lijst[Math.floor(Math.random() * lijst.length)], b = this.buf['stem:' + naam]; if (!b) return null;
    if (belangrijk && this.stemBron) try { this.stemBron.stop(); } catch { }
    const bron = this.speel('stem:' + naam, { volume, toon, variatie: 0.03, x, camX }); this.stemBron = bron; this.stemTot = nu + b.duration / toon + 0.15; return bron;
  }
  sfeer() {
    if (this.sfeerBron || !this.buf.verte) return;
    const b = this.ctx.createBufferSource(); b.buffer = this.buf.verte; b.loop = true; const g = this.ctx.createGain(); g.gain.value = 0.35; b.connect(g); g.connect(this.uit); b.start(); this.sfeerBron = b;
  }
}
