// Regressietest (Bob 24-12): loopknop vast na einde beurt, camera vast na een "verloren" vinger. node tools/vast.cjs [url]
const { chromium, devices } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/';
let fout = 0; const ok = (v, t) => { console.log((v ? 'goed ' : 'FOUT ') + t); if (!v) fout++; };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 }); const p = await ctx.newPage();
  const S = () => p.evaluate(() => { const s = window.__burenruzie.spel, e = s.actief(); return { team: s.beurt.team, fase: s.beurt.fase, x: e?.x, y: e?.y, nr: s.beurtNr }; });
  const tot = async (f, ms = 90000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await p.evaluate(f)) return true; await p.waitForTimeout(150); } return false; };
  const mensKlaar = () => tot(() => { const s = window.__burenruzie.spel; return s.beurt.team === 0 && s.beurt.fase === 'actie' && !s.schoten.length; });
  await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 }); await p.tap('[data-niveau="1"]');
  await mensKlaar(); await p.waitForTimeout(500);
  // 1. vinger op ▶, beurt eindigt (schot), knoppen verdwijnen, vinger komt nooit los
  await p.dispatchEvent('#kRechts', 'pointerdown', { pointerId: 31, pointerType: 'touch', isPrimary: true });
  await p.evaluate(() => { const s = window.__burenruzie.spel, e = s.actief(); s.vuur({ hoek: e.kijk > 0 ? 1.2 : Math.PI - 1.2, kracht: 0.3 }); });
  const nr = (await S()).nr; await tot(() => window.__burenruzie.spel.beurt.team === 1);
  await mensKlaar(); await p.waitForTimeout(400); const a = await S(); await p.waitForTimeout(2500); const c = await S();
  ok(a.nr > nr && Math.abs(c.x - a.x) < 1, `figuur loopt niet vanzelf na een vastgehouden knop (${a.x?.toFixed(1)} → ${c.x?.toFixed(1)})`);
  // 2. een vinger op het veld die nooit losgelaten wordt (gemist door de telefoon), daarna knijpen/rondkijken
  await p.dispatchEvent('canvas', 'pointerdown', { pointerId: 41, pointerType: 'touch', isPrimary: true, clientX: 300, clientY: 150, button: 0 });
  await p.dispatchEvent('canvas', 'pointerdown', { pointerId: 42, pointerType: 'touch', clientX: 400, clientY: 150, button: 0 });
  for (let i = 1; i <= 5; i++) await p.dispatchEvent('canvas', 'pointermove', { pointerId: 42, pointerType: 'touch', clientX: 400, clientY: 150 + i * 30 });
  await p.dispatchEvent('canvas', 'pointerup', { pointerId: 42, pointerType: 'touch', clientX: 400, clientY: 300 }); // 41 komt nooit los
  // lopen moet de camera terugbrengen naar het figuur
  await p.dispatchEvent('#kRechts', 'pointerdown', { pointerId: 51, pointerType: 'touch', isPrimary: true }); await p.waitForTimeout(1500);
  await p.dispatchEvent('#kRechts', 'pointerup', { pointerId: 51, pointerType: 'touch' }); await p.waitForTimeout(2500);
  const cam = await p.evaluate(() => { const B = window.__burenruzie.beeld, e = window.__burenruzie.spel.actief(), q = B.naarScherm(e.x, e.y + 15); return { x: q.x, y: q.y, b: B.b, h: B.h, vrij: window.__burenruzie.stand.vrij }; });
  ok(cam.x > 0 && cam.x < cam.b && cam.y > 0 && cam.y < cam.h, `camera volgt het figuur weer (figuur op ${cam.x.toFixed(0)},${cam.y.toFixed(0)} van ${cam.b}×${cam.h}, vrij=${cam.vrij})`);
  await p.screenshot({ path: '/tmp/beleg-test/vast-na.png' });
  const rustig = async (q) => { let v = null; for (let i = 0; i < 60; i++) { await q.waitForTimeout(400); const n = await q.evaluate(() => { const c = window.__burenruzie.beeld.cam; return [c.x, c.y, c.zicht]; }); if (i > 5 && v && n.every((a, j) => Math.abs(a - v[j]) < 0.3)) return; v = n; } };
  // 4. (regressie Bob 25-12) draaien terwijl de iPhone nog de oude hoogte meldt: het tekenvlak moet zich herstellen
  { const c2 = await b.newContext({ viewport: { width: 440, height: 880 }, isMobile: true, hasTouch: true });
    await c2.addInitScript(() => { localStorage.setItem('burenruzie-zoom-liggend', '1746'); const o = Object.getOwnPropertyDescriptor(Element.prototype, 'clientHeight'); Object.defineProperty(Element.prototype, 'clientHeight', { configurable: true, get() { return this.id === 'spel' && window.__oud ? window.__oud : o.get.call(this); } }); });
    const q = await c2.newPage(); await q.goto(url); await q.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
    await q.evaluate(() => window.__oud = 880); await q.setViewportSize({ width: 956, height: 440 }); await q.waitForTimeout(800); await q.evaluate(() => window.__oud = 0);
    await q.tap('[data-niveau="2"]'); await rustig(q);
    const r = await q.evaluate(() => { const B = window.__burenruzie.beeld, e = window.__burenruzie.spel.actief(), w = document.getElementById('kWapen').getBoundingClientRect(), v = document.getElementById('kVuur').getBoundingClientRect(); return { h: B.h, voet: B.naarScherm(e.x, e.y).y, los: w.right <= v.left }; });
    ok(r.h === 440 && r.voet > 60 && r.voet < 440, `na draaien: tekenvlak ${r.h} hoog, voeten op ${r.voet.toFixed(0)}`); ok(r.los, 'wapenknop staat los naast de vuurknop');
    await q.screenshot({ path: '/tmp/beleg-test/draai-na.png' }); await c2.close(); }
  // 3. (regressie Bob 25-12) bewaarde zoom: het figuur staat bij elke zoom en stand van de telefoon in beeld, onder de bovenbalk en niet achter de knoppen
  for (const [naam, vp] of [['dwars', { width: 667, height: 306 }], ['rechtop', { width: 390, height: 664 }]]) for (const zoom of [0, 260, 400, 900, 2100]) {
    const c2 = await b.newContext({ viewport: vp, isMobile: true, hasTouch: true }); if (zoom) await c2.addInitScript(([z, k]) => localStorage.setItem(k, String(z)), [zoom, 'burenruzie-zoom-' + (vp.width < vp.height ? 'staand' : 'liggend')]);
    const q = await c2.newPage(); await q.goto(url); await q.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 }); await q.tap('[data-niveau="2"]'); await rustig(q);
    const r = await q.evaluate(() => { const B = window.__burenruzie.beeld, e = window.__burenruzie.spel.actief(), kop = B.naarScherm(e.x, e.y + 40), voet = B.naarScherm(e.x, e.y); return { kop: kop.y, voet: voet.y, x: voet.x, b: B.b, h: B.h }; });
    ok(r.kop > 56 && r.voet < r.h - 70 && r.x > 0 && r.x < r.b, `${naam}, bewaarde zoom ${zoom || 'geen'}: figuur in beeld (hoofd ${r.kop.toFixed(0)}, voeten ${r.voet.toFixed(0)} van ${r.h})`);
    await c2.close();
  }
  await b.close(); console.log(fout ? fout + ' fout' : 'alles goed'); process.exit(fout ? 1 : 0);
})();
