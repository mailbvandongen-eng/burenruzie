// Een losse controller: GameSir, Backbone, Razer Kishi, Xbox of PlayStation, via de Gamepad-API van de browser
// (ook Safari op de iPhone). Alle merken geven dezelfde 'standaard' indeling. Elk beeld lezen we de knoppen en sticks uit.
// Weet niets van het spel: wat een knop doet, bepaalt main.js (press/release/move/look). Het knoppenschema staat in README.md.
// (Overgenomen uit het steentijdspel, homo-game v4, zodat beide spellen hetzelfde werken.)
// Schermlagen (menu's, wapenmenu) bedien je met de kruistoetsen (of de stick) en A; een oranje rand laat zien waar je staat.
// Gebruik je de controller of het toetsenbord, dan verdwijnen de knoppen die alleen voor vingers zijn; tik je het scherm aan,
// dan zijn ze er weer (body.pad, zie index.html).

// standaardindeling: 0 A/✕, 1 B/○, 2 X/□, 3 Y/△, 4 L1, 5 R1, 6 L2, 7 R2, 8 Select/Share, 9 Start/Options, 10 L3, 11 R3, 12-15 kruistoetsen
export const PAD = { A: 0, B: 1, X: 2, Y: 3, L1: 4, R1: 5, L2: 6, R2: 7, SELECT: 8, START: 9, L3: 10, R3: 11, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };
const DEAD = 0.18;   // speling van de sticks: een rustende duim laat je niet wegdrijven
const axis = (v) => (Math.abs(v || 0) < DEAD ? 0 : (v - Math.sign(v) * DEAD) / (1 - DEAD));
const DIRS = { [PAD.UP]: [0, -1], [PAD.DOWN]: [0, 1], [PAD.LEFT]: [-1, 0], [PAD.RIGHT]: [1, 0] };

export function initGamepad({ layer, press, release, move, look, first }) {
  const prev = new Map();          // per controller: welke knoppen het vorige beeld ingedrukt waren
  const pending = new Set();       // knoppen uit de eerste druk (Safari geeft de controller pas na een druk aan de pagina)
  const toGame = new Set();        // knoppen die het spel kreeg: die krijgen ook hun loslaten, ook als er intussen een menu open is
  let on = false, used = false;
  const P = { get on() { return on; }, held: new Set() };

  function setOn(v) {
    if (on === v) return;
    on = v; document.body.classList.toggle('pad', v);
    if (!v) setFocus(null);
  }
  addEventListener('gamepadconnected', (e) => {
    const g = e.gamepad;
    if (g && g.buttons) g.buttons.forEach((b, i) => { if (b && (b.pressed || b.value > 0.5)) pending.add(i); });
  });
  addEventListener('gamepaddisconnected', () => { if (!pads().length) { setOn(false); move(0, 0); } });
  addEventListener('pointerdown', () => setOn(false), true);   // vinger of muis: de schermknoppen zijn er weer
  addEventListener('keydown', (e) => { if (!e.repeat && !e.metaKey && !e.ctrlKey) setOn(true); }, true);

  function pads() { return navigator.getGamepads ? [...navigator.getGamepads()].filter((g) => g && g.connected !== false) : []; }

  // ---------- de oranje rand in een schermlaag ----------
  let focus = null, focusKey = null, lastLayer = null;
  const nav = { dir: null, t: 0, lock: false };
  const keyOf = (el) => el.id || el.dataset.do || el.dataset.area || el.dataset.m || (el.dataset.k !== undefined ? 'k' + el.dataset.k : null) ||
    (el.dataset.v !== undefined && el.closest('.pick') ? el.closest('.pick').dataset.key + ':' + el.dataset.v : null);
  const shown = (el) => { if (!el || !el.isConnected) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  function setFocus(el) {
    if (focus === el) return;
    if (focus) focus.classList.remove('pf');
    focus = el;
    if (el) { el.classList.add('pf'); focusKey = keyOf(el); try { el.scrollIntoView({ block: 'nearest' }); } catch (e) { /* oude browser */ } }
  }
  const mid = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  // de dichtstbijzijnde knop in die richting
  function step(els, dx, dy) {
    if (!focus) { setFocus(els[0]); return; }
    const [cx, cy] = mid(focus); let best = null, bs = Infinity;
    for (const el of els) {
      if (el === focus) continue;
      const [x, y] = mid(el), vx = x - cx, vy = y - cy, along = vx * dx + vy * dy;
      if (along <= 4) continue;
      const s = along + Math.abs(vx * dy - vy * dx) * 2.5;
      if (s < bs) { bs = s; best = el; }
    }
    if (best) setFocus(best);
  }
  function slide(el, dx) {   // een schuifje (instellingen): links en rechts verschuiven het
    const st = +el.step || 0.1, v = Math.min(+el.max, Math.max(+el.min, +el.value + dx * st));
    el.value = String(+v.toFixed(3));
    el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function inLayer(L, hit, dir, ry, dt) {
    if (L.id !== lastLayer) { lastLayer = L.id; focusKey = null; setFocus(null); }
    const els = L.els.filter(shown);
    if (!els.includes(focus)) setFocus((focusKey && els.find((e) => keyOf(e) === focusKey)) || els[0] || null);
    if (L.scroll && ry) L.scroll.scrollTop += ry * dt * 700;
    if (dir) {
      if (focus && focus.type === 'range' && dir[0]) slide(focus, dir[0]);
      else if (els.length) step(els, dir[0], dir[1]);
    }
    if (hit(PAD.A)) { if (focus) focus.click(); else L.back(); }
    else if (hit(PAD.B)) L.back();
  }

  // elk beeld
  P.step = (dt) => {
    const list = pads(), g = list.find((x) => x.mapping === 'standard') || list[0];
    if (!g) { if (pending.size) pending.clear(); return; }
    const now = g.buttons.map((b) => !!(b && (b.pressed || b.value > 0.5)));
    const old = prev.get(g.index) || []; prev.set(g.index, now);
    const hit = (i) => (now[i] && !old[i]) || pending.has(i);
    const lx = axis(g.axes[0]), ly = axis(g.axes[1]), rx = axis(g.axes[2]), ry = axis(g.axes[3]);
    const any = now.some(Boolean) || pending.size || lx || ly || rx || ry;
    if (any) { setOn(true); if (!used) { used = true; if (first) first(); } }
    P.held.clear(); now.forEach((v, i) => { if (v) P.held.add(i); });

    const L = layer();
    // richting voor schermlagen: kruistoetsen, of (in menu en kaart) de linkerstick; vasthouden herhaalt
    let want = null;
    for (const i of [PAD.UP, PAD.DOWN, PAD.LEFT, PAD.RIGHT]) if (now[i] || pending.has(i)) want = DIRS[i];
    if (!want && L && L.modal && Math.hypot(lx, ly) > 0.55) want = Math.abs(lx) > Math.abs(ly) ? [Math.sign(lx), 0] : [0, Math.sign(ly)];
    // gaat er net een laag open (bijvoorbeeld met → de keuzes van je rechterhand), dan schuift diezelfde druk de rand nog niet op
    if (L && L.id !== lastLayer) nav.lock = true;
    if (!want) nav.lock = false;
    let dir = null;
    if (!want || nav.lock) nav.dir = null;
    else if (!nav.dir || nav.dir[0] !== want[0] || nav.dir[1] !== want[1]) { nav.dir = want; nav.t = 0.42; dir = want; }
    else { nav.t -= dt; if (nav.t <= 0) { nav.t = 0.16; dir = want; } }

    if (!L && lastLayer) { lastLayer = null; setFocus(null); }
    // Start (menu) gaat altijd naar het spel; in een laag bedienen A, B en de richting de knoppen
    const mine = L ? new Set([PAD.A, PAD.B, PAD.UP, PAD.DOWN, PAD.LEFT, PAD.RIGHT, ...(L.modal ? [PAD.X, PAD.Y, PAD.L1, PAD.R1, PAD.L2, PAD.R2, PAD.L3, PAD.R3, PAD.SELECT] : [])]) : new Set();
    for (let i = 0; i < now.length; i++) {
      if (hit(i) && !mine.has(i)) { toGame.add(i); press(i); }
      if (!now[i] && (old[i] || pending.has(i)) && toGame.has(i)) { toGame.delete(i); release(i); }
    }
    pending.clear();
    if (L) {
      inLayer(L, hit, dir, ry, dt);
      if (L.modal) { move(0, 0); return; }
      move(lx, ly); look(rx, ry, dt);   // keuzes en tas: het spel loopt door, je kunt blijven lopen
      return;
    }
    move(lx, ly); look(rx, ry, dt);
  };
  return P;
}
