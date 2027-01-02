// Draait op de tv vóór het spel: vult aan wat de browser van een Samsung-tv uit 2019 (Chrome 63) mist, en vertaalt de afstandsbediening.
window.globalThis = window; window.KORTLONTJE_TV = true;
const erbij = (o, n, f) => { if (!o[n]) Object.defineProperty(o, n, { value: f, writable: true, configurable: true }); };
erbij(Object, 'fromEntries', (l) => { const o = {}; for (const [k, v] of l) o[k] = v; return o; });
erbij(Object, 'hasOwn', (o, k) => Object.prototype.hasOwnProperty.call(o, k));
const at = function (i) { i = Math.trunc(i) || 0; return this[i < 0 ? this.length + i : i]; }; for (const T of [Array, String, Float32Array, Uint8Array]) erbij(T.prototype, 'at', at);
erbij(Array.prototype, 'flat', function (d = 1) { return this.reduce((u, x) => u.concat(Array.isArray(x) && d > 1 ? x.flat(d - 1) : x), []); });
erbij(Array.prototype, 'flatMap', function (f, t) { return this.map(f, t).flat(); });
erbij(String.prototype, 'matchAll', function (re) { const l = []; let m; const r = new RegExp(re.source, re.flags); while ((m = r.exec(this))) l.push(m); return l; });
erbij(window, 'queueMicrotask', (f) => Promise.resolve().then(f));
erbij(Element.prototype, 'replaceChildren', function (...l) { while (this.firstChild) this.removeChild(this.firstChild); this.append(...l); });
erbij(CanvasRenderingContext2D.prototype, 'roundRect', function (x, y, b, h, r) { r = Math.min(r, b / 2, h / 2); this.moveTo(x + r, y); this.arcTo(x + b, y, x + b, y + h, r); this.arcTo(x + b, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + b, y, r); this.closePath(); });
if (!window.AbortController) { window.AbortSignal = function () {}; window.AbortController = function () { this.signal = undefined; this.abort = () => {}; }; }
if (!AbortSignal.any) AbortSignal.any = () => undefined;
// Sorteren hield vóór Chrome 70 gelijke waarden niet op volgorde.
{ const oud = Array.prototype.sort; Array.prototype.sort = function (f) { if (!f || this.length < 11) return oud.call(this, f); const l = this.map((x, i) => ({ x, i })); oud.call(l, (a, b) => f(a.x, b.x) || a.i - b.i); for (let i = 0; i < l.length; i++) this[i] = l[i].x; return this; }; }
{ const oud = Math.hypot; Math.hypot = function (a, b, c) { return arguments.length === 2 ? Math.sqrt(a * a + b * b) : arguments.length === 3 ? Math.sqrt(a * a + b * b + c * c) : oud.apply(Math, arguments); }; }   // de eigen versie is in Chrome 63 tientallen keren trager
window.createImageBitmap = undefined;
document.body.classList.add('pad');
const maat = () => document.documentElement.style.setProperty('--u', innerHeight / 540 + 'px'); maat(); addEventListener('resize', maat);

// ---------- afstandsbediening ----------
const PIJL = { 38: [12, 'ArrowUp'], 40: [13, 'ArrowDown'], 37: [14, 'ArrowLeft'], 39: [15, 'ArrowRight'], 13: [0, 'Enter'] }, TERUG = [10009, 461, 27], SPEEL = [415, 19, 10252], houdt = {}, kort = {};
// de schakelaar CH op de afstandsbediening zoomt: omhoog dichterbij, omlaag verder weg (Bob 2-1-2027). Komt rechtstreeks binnen of via het beginscherm.
const CH = { 427: 12, 428: 13, 33: 12, 34: 13 }; function zoomToets(c, neer) { if (!neer) { delete houdt[c]; return; } if (!window.KL || KL.laag() || houdt[c]) return; houdt[c] = { knop: CH[c] }; kort[CH[c]] = 14; setTimeout(() => { delete houdt[c]; }, 1500); }
addEventListener('message', (e) => { const d = e.data; if (e.source === window.parent && d && CH[d.tvToets]) zoomToets(d.tvToets, d.neer); });
const naarSpel = (soort, key) => window.dispatchEvent(new KeyboardEvent(soort, { key, bubbles: true }));
addEventListener('keydown', (e) => {
  if (!e.isTrusted || !window.KL) return; const c = e.keyCode, p = PIJL[c];
  if (CH[c]) { e.preventDefault(); e.stopImmediatePropagation(); return zoomToets(c, true); }
  if (!p && !TERUG.includes(c) && !SPEEL.includes(c)) return; e.preventDefault(); e.stopImmediatePropagation(); document.body.classList.add('pad'); if (e.repeat || houdt[c]) return;
  if (TERUG.includes(c)) { houdt[c] = { niets: 1 }; return KL.terug(); }
  if (SPEEL.includes(c)) { houdt[c] = { niets: 1 }; if (!KL.laag() && KL.mijn()) KL.wapens(); return; }
  if (KL.laag()) { houdt[c] = { knop: p[0] }; kort[p[0]] = 2; }
  else if (KL.doel()) { houdt[c] = { knop: c === 13 ? 7 : undefined, as: c === 13 ? undefined : c }; if (c === 13) kort[7] = 2; }   // doel aanwijzen: de pijltjes schuiven het kruis
  else { houdt[c] = { key: p[1] }; naarSpel('keydown', p[1]); }
}, true);
addEventListener('keyup', (e) => { if (!e.isTrusted) return; const h = houdt[e.keyCode]; if (!h) return; delete houdt[e.keyCode]; e.preventDefault(); e.stopImmediatePropagation(); if (h.key) naarSpel('keyup', h.key); }, true);
addEventListener('blur', () => { for (const c in houdt) { if (houdt[c].key) naarSpel('keyup', houdt[c].key); delete houdt[c]; } });
// alle controllers en de afstandsbediening samen zijn één controller: samen spelen kan zo ook met twee
const echt = navigator.getGamepads ? navigator.getGamepads.bind(navigator) : () => [], KNOP = [], STEL = { index: 0, id: 'tv', connected: true, mapping: 'standard', axes: [0, 0, 0, 0], buttons: KNOP }; for (let i = 0; i < 17; i++) KNOP.push({ pressed: false, value: 0 });
Object.defineProperty(navigator, 'getGamepads', { configurable: true, value: () => {
  for (const k of KNOP) { k.pressed = false; k.value = 0; } const A = STEL.axes; A[0] = A[1] = A[2] = A[3] = 0;
  try { const g = echt(); for (let i = 0; i < g.length; i++) { const q = g[i]; if (!q || q.connected === false) continue; for (let j = 0; j < 17 && j < q.buttons.length; j++) { const b = q.buttons[j]; if (b.pressed || b.value > 0.5) { KNOP[j].pressed = true; KNOP[j].value = 1; } } for (let j = 0; j < 4; j++) if (Math.abs(q.axes[j] || 0) > Math.abs(A[j])) A[j] = q.axes[j]; } } catch (e) { /* geen controller */ }
  for (const c in houdt) { const h = houdt[c]; if (h.knop !== undefined) { KNOP[h.knop].pressed = true; KNOP[h.knop].value = 1; } if (h.as) { const v = [37, 39, 38, 40].indexOf(h.as), j = v < 2 ? 2 : 3; A[j] = v % 2 ? 0.8 : -0.8; } }
  for (const k in kort) if (kort[k] > 0) { kort[k]--; KNOP[k].pressed = true; KNOP[k].value = 1; }   // ook een heel korte druk telt
  return [STEL];
} });

// ---------- vlot houden en meten ----------
const TRAP = [1, 0.84, 0.67], lees = () => { try { return Number(localStorage.getItem('kortlontje-tv-trap')) || 0; } catch (e) { return 0; } }; let trap = Math.min(2, Math.max(0, lees())), n = 0, t0 = 0, traag = 0, lang = 0, v = 0;
const METEN = /[?&]meet/.test(location.search), meld = (soort, d) => { if (!METEN) return; const x = new XMLHttpRequest(); x.open('POST', '/meld'); x.setRequestHeader('content-type', 'application/json'); x.send(JSON.stringify({ soort, d })); };   // ?meet drukt zelf nergens op, het stuurt alleen de metingen naar de proefserver
addEventListener('error', (e) => meld('fout', String(e.message) + ' ' + e.lineno + ':' + e.colno)); addEventListener('unhandledrejection', (e) => meld('fout', String(e.reason && e.reason.stack || e.reason).slice(0, 900)));
window.TV_METING = []; window.TV_TRAP = () => TRAP[trap];
(function tel(t) {
  requestAnimationFrame(tel); n++; lang = Math.max(lang, t - v); v = t; if (t - t0 < 2500) return;
  const fps = Math.round(n * 1000 / (t - t0)), B = window.__burenruzie, L = window.KL && KL.laag(), s = !B || !B.spel ? 'begin' : L ? L.id : B.spel.beurt.fase; const m = { scherm: s, fps, langste: Math.round(lang), maat: TRAP[trap], opdrachten: B ? B.beeld.renderer.opdrachten : 0 }; n = 0; lang = 0; const eerste = !t0; t0 = t; if (eerste || document.hidden) return;
  TV_METING.push(m); if (TV_METING.length > 400) TV_METING.shift(); meld('fps', m);
  if (!B || !B.spel || L) { traag = 0; return; }
  if (fps < 33) { if (++traag >= 3 && trap < 2) { traag = 0; trap++; try { localStorage.setItem('kortlontje-tv-trap', trap); } catch (e) { /* alleen nu */ } B.beeld.renderer.zetMaat(TRAP[trap]); } } else traag = 0;
})(0);
