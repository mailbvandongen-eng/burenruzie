// Echte opnames (Freesound, Kenney), afgespeeld met Web Audio. Bronnen in README.
const NAMEN = ['inslag', 'knal', 'plof', 'plons', 'val', 'juich', 'klang', 'vuur', 'au1', 'au2', 'au3', 'kraak', 'steen', 'stap1', 'stap2', 'doek', 'sfeer', 'pan', 'vliegtuig', 'fluit', 'splat', 'motor', 'heli', 'drone', 'radio', 'klik', 'kliko', 'stofzuiger', 'sis', 'hoest', 'walkie', 'glas'];
export class Geluid {
  constructor() { this.buf = {}; this.aan = localStorage.getItem('beleg-geluid') !== 'uit'; this.ctx = null; this.sfeerBron = null; }
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    this.ctx = new AC(); this.uit = this.ctx.createGain(); this.uit.gain.value = this.aan ? 1 : 0; this.uit.connect(this.ctx.destination);
    for (const n of NAMEN) fetch(`./assets/geluid/${n}.mp3`).then(r => r.arrayBuffer()).then(b => this.ctx.decodeAudioData(b)).then(d => { this.buf[n] = d; if (n === 'sfeer') this.sfeer(); }).catch(() => {});
  }
  zetAan(aan) { this.aan = aan; localStorage.setItem('beleg-geluid', aan ? 'aan' : 'uit'); if (this.uit) this.uit.gain.setTargetAtTime(aan ? 1 : 0, this.ctx.currentTime, 0.05); }
  speel(naam, { volume = 1, toon = 1, variatie = 0.06, x = null, camX = null } = {}) {
    const b = this.buf[naam]; if (!b || !this.ctx) return;
    const bron = this.ctx.createBufferSource(); bron.buffer = b; bron.playbackRate.value = toon * (1 + (Math.random() - 0.5) * variatie * 2);
    const g = this.ctx.createGain(); g.gain.value = volume; let laatste = g;
    if (x !== null && camX !== null && this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = Math.max(-0.8, Math.min(0.8, (x - camX) / 500)); g.connect(p); laatste = p; }
    bron.connect(g); laatste.connect(this.uit); bron.start(); return bron;
  }
  sfeer() {
    if (this.sfeerBron || !this.buf.sfeer) return;
    const b = this.ctx.createBufferSource(); b.buffer = this.buf.sfeer; b.loop = true; const g = this.ctx.createGain(); g.gain.value = 0.35; b.connect(g); g.connect(this.uit); b.start(); this.sfeerBron = b;
  }
}
