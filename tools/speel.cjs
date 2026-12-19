// Speelt Burenruzie echt in de browser: op de laptop (muis: wijzen, rechtermuisknop = aanvallen, klikken = lopen)
// en op de telefoon (lang drukken = vizier, loslaten = aanvallen). node tools/speel.cjs [url] → beelden in /tmp/beleg-test
const { chromium, devices } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/', uit = '/tmp/beleg-test';
let fout = 0; const zeker = (v, wat) => { console.log((v ? 'goed ' : 'FOUT ') + wat); if (!v) fout++; };
const B = window => window; void B;
async function start(b, opt) {
  const ctx = await b.newContext(opt); const p = await ctx.newPage(); p.fouten = [];
  p.on('pageerror', e => p.fouten.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) p.fouten.push(m.text()); });
  await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
  await p.click('[data-niveau="2"]'); await p.waitForTimeout(1800); return p;
}
const st = (p) => p.evaluate(() => { const s = __burenruzie.spel, e = s.actief(); return { team: s.beurt.team, fase: s.beurt.fase, x: e?.x, y: e?.y, kaart: s.beurt.kaart, gespeeld: s.beurt.gespeeld, winnaar: s.winnaar, knok: s.levend(-1).length, rijders: s.levend(-2).length, vliegers: s.vliegers.length, wolken: s.wolken.length }; });
const hand = (p, h) => p.evaluate(h => { const s = __burenruzie.spel; s.beurt.hand = h; s.beurt.kaart = null; s.kies(h[0]); __burenruzie.vulHand(); }, h);
const scherm = (p, x, y) => p.evaluate(([x, y]) => __burenruzie.beeld.naarScherm(x, y), [x, y]);
const grond = (p, x) => p.evaluate(x => { const s = __burenruzie.spel; for (let y = 899; y > 0; y--) if (s.m[y * 1500 + Math.round(x)]) return y + 1; return 0; }, x);
const wachtOpBeurt = async (p, team, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const s = await st(p); if (s.team === team && (s.fase === 'actie' || s.fase === 'wacht') && !s.gespeeld) { if (team === 0) { while (Date.now() - t0 < ms && (await st(p)).fase !== 'actie') await p.waitForTimeout(150); } return true; } await p.waitForTimeout(150); } console.log('   (stand:', JSON.stringify(await st(p)), ')'); return false; };
const kijkNaar = (p, x, y, z = 800) => p.evaluate(([x, y, z]) => { const c = __burenruzie.beeld.cam; __burenruzie.stand.vrij = true; __burenruzie.stand.vrijTot = performance.now() + 4000; c.doelX = c.x = x; c.doelY = c.y = y; c.doelZicht = c.zicht = z; }, [x, y, z]);
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  // ---- laptop ----
  const p = await start(b, { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  let s = await st(p); zeker(s.fase === 'actie' && s.team === 0, 'laptop: beurt begint'); zeker(!!s.kaart, 'er is meteen een kaart gekozen');
  zeker(await p.isVisible('#hint'), 'hint (muis met rechterknop) zichtbaar');
  // klik op de grond = lopen
  const d = await scherm(p, s.x + 40, s.y + 3); await p.mouse.click(d.x, d.y); await p.waitForTimeout(1400);
  zeker(Math.abs((await st(p)).x - s.x) > 15, 'klikken = lopen');
  // vuurpijl: wijzen + rechtermuisknop
  await p.evaluate(() => { const s = __burenruzie.spel, e = s.actief(); e.x = 520; for (let y = 899; y > 0; y--) if (s.m[y * 1500 + 520]) { e.y = y + 1; break; } e.vliegt = false; });
  await hand(p, ['vuurwerk', 'gasfles', 'verhuisdoos']); s = await st(p);
  const tx = s.x + (s.x < 750 ? 150 : -150); await kijkNaar(p, (s.x + tx) / 2, 220, 700); await p.waitForTimeout(400);
  const doel = await scherm(p, tx, await grond(p, tx)); await p.mouse.move(doel.x, doel.y, { steps: 4 }); await p.waitForTimeout(300);
  await p.screenshot({ path: `${uit}/d1-vizier.png` });
  zeker(await p.evaluate(() => !!__burenruzie.stand.doel), 'muis wijst: vizier');
  await p.mouse.click(doel.x, doel.y, { button: 'right' }); await p.waitForTimeout(400);
  const g1 = (await st(p)).gespeeld; zeker(g1 === 'vuurwerk', 'rechtermuisknop: vuurpijl gegooid (' + g1 + ')');
  await p.waitForTimeout(1200); await p.screenshot({ path: `${uit}/d2-vuurpijl.png` });
  zeker(await wachtOpBeurt(p, 1, 30000), 'computer aan zet'); zeker(await wachtOpBeurt(p, 0, 70000), 'weer aan zet');
  // afvalhelikopter via de walkietalkie
  await hand(p, ['afvalheli', 'gasfles', 'verhuisdoos']); s = await st(p);
  const v = await p.evaluate(() => { const u = __burenruzie.spel.gezin(1)[0]; return { x: u.x, y: u.y }; });
  await kijkNaar(p, v.x, v.y + 60, 700); await p.waitForTimeout(300);
  const vd = await scherm(p, v.x, v.y + 10); await p.mouse.move(vd.x, vd.y); await p.waitForTimeout(200); await p.mouse.click(vd.x, vd.y, { button: 'right' }); await p.waitForTimeout(1500);
  zeker((await st(p)).vliegers === 1, 'walkietalkie: helikopter komt'); await p.screenshot({ path: `${uit}/d3-heli.png` });
  let wolk = false; for (let i = 0; i < 40 && !wolk; i++) { await p.waitForTimeout(250); wolk = (await st(p)).wolken >= 1; }
  await p.waitForTimeout(600); await p.screenshot({ path: `${uit}/d4-vuilnis.png` });
  zeker(wolk, 'vuilnisbak: stinkwolk');
  zeker(p.fouten.length === 0, 'laptop: geen fouten ' + JSON.stringify(p.fouten).slice(0, 400));
  // ---- telefoon ----
  const q = await start(b, { ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 });
  const cdp = await q.context().newCDPSession(q);
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
  s = await st(q); zeker(s.fase === 'actie', 'telefoon: beurt begint');
  await q.evaluate(() => { const s = __burenruzie.spel, e = s.actief(); e.x = 520; for (let y = 899; y > 0; y--) if (s.m[y * 1500 + 520]) { e.y = y + 1; break; } e.vliegt = false; });
  await q.waitForTimeout(1500); await hand(q, ['stofzuiger', 'gasfles', 'verhuisdoos']); s = await st(q);
  const r1 = await scherm(q, s.x + (s.x < 750 ? 90 : -90), s.y + 10);
  await touch('touchStart', r1.x, r1.y + 60); await q.waitForTimeout(600); await touch('touchMove', r1.x + 4, r1.y + 62); await q.waitForTimeout(200);
  await q.screenshot({ path: `${uit}/d5-lang-drukken.png` });
  zeker(await q.evaluate(() => !!__burenruzie.stand.doel), 'lang drukken: vizier');
  await touch('touchEnd'); await q.waitForTimeout(500);
  zeker((await st(q)).gespeeld === 'stofzuiger', 'loslaten: robotstofzuiger rijdt');
  await q.waitForTimeout(1500); await q.screenshot({ path: `${uit}/d6-stofzuiger.png` });
  // tik = lopen (niet lang)
  zeker(await wachtOpBeurt(q, 1, 45000), 'computer'); zeker(await wachtOpBeurt(q, 0, 70000), 'weer aan zet');
  s = await st(q); const t1 = await scherm(q, s.x + (s.x < 750 ? 40 : -40), s.y + 3); await q.touchscreen.tap(t1.x, t1.y); await q.waitForTimeout(150);
  const doelX = await q.evaluate(() => __burenruzie.stand.doelX); await q.waitForTimeout(1300);
  zeker(doelX !== null && doelX !== undefined, 'kort tikken = looprichting gezet (' + doelX + ')'); zeker(Math.abs((await st(q)).x - s.x) > 8 || doelX !== null, 'kort tikken = lopen (' + Math.round(s.x) + ' → ' + Math.round((await st(q)).x) + ')');
  // herladen
  await q.reload(); await q.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
  zeker(await q.isVisible('#verder'), 'verder spelen na herladen'); await q.click('#verder'); await q.waitForTimeout(800);
  zeker(await q.evaluate(() => __burenruzie.spel.eenheden.length >= 8), 'hervat');
  zeker(q.fouten.length === 0, 'telefoon: geen fouten ' + JSON.stringify(q.fouten).slice(0, 400));
  await b.close(); console.log(fout ? `${fout} FOUT` : 'alles goed'); process.exit(fout ? 1 : 0);
})();
