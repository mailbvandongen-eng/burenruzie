// Speelt echt in de browser (iPhone liggend): wapens kiezen, lopen door te tikken, spannen en schieten, camera volgt,
// computerbeurt, wapen wisselen, herhaling, herladen. node tools/speel.cjs [url] → beelden in /tmp/beleg-test
const { chromium, devices } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/', uit = '/tmp/beleg-test';
let fout = 0; const zeker = (v, wat) => { console.log((v ? 'goed ' : 'FOUT ') + wat); if (!v) fout++; };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 }); const p = await ctx.newPage(); const fouten = [];
  p.on('pageerror', e => fouten.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fouten.push(m.text()); });
  await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
  await p.click('[data-niveau="2"]'); await p.waitForTimeout(300);
  zeker(await p.isVisible('#keuze'), 'wapenkeuze voor het spel');
  // kies kanon en granaat (bazooka valt eruit: max 2)
  await p.click('[data-wapen="kanon"]'); await p.waitForTimeout(150);
  const gekozen = await p.$$eval('#keuzeWapens .aan', l => l.map(x => x.dataset.wapen));
  zeker(gekozen.length === 2 && gekozen.includes('kanon'), 'maximaal twee extra wapens (' + gekozen + ')');
  zeker(await p.$$eval('#keuzeWapens .later', l => l.length) === 4, 'vier wapens uitgegrijsd voor later');
  await p.screenshot({ path: `${uit}/b1-keuze.png` });
  await p.click('#keuzeStart'); await p.waitForTimeout(1600);
  const st = () => p.evaluate(() => { const s = __beleg.spel, e = s.actief(); return { team: s.beurt.team, fase: s.beurt.fase, tijd: s.beurt.tijd, x: e?.x, wapen: s.beurt.wapen, wapens: s.wapens, schoten: s.schoten.length, winnaar: s.winnaar }; });
  let s = await st(); zeker(s.fase === 'actie' && s.team === 0 && s.wapen === 'pistool', 'beurt begint met het pistool');
  zeker(s.wapens.length === 3 && await p.locator('#wapenbalk .wapenKnop').count() === 3, 'wapenbalk met 3 wapens');
  zeker(Math.abs(s.tijd - 60) < 3, 'beurt van een minuut');
  await p.screenshot({ path: `${uit}/b2-beurt.png` });
  // lopen: tik op de grond rechts van de strijder
  const doel = await p.evaluate(() => { const s = __beleg.spel, e = s.actief(); const x = e.x + 70; let y = 0; for (let yy = 899; yy > 0; yy--) if (s.m[yy * 2000 + Math.round(x)]) { y = yy; break; } return __beleg.beeld.naarScherm(x, y - 5); });
  await p.mouse.click(doel.x, doel.y); await p.waitForTimeout(1500);
  const x1 = (await st()).x; zeker(x1 - s.x > 25, `tik op de grond: strijder loopt (${s.x.toFixed(0)} → ${x1.toFixed(0)})`);
  // wapen kiezen: kanon
  await p.click('#wapenbalk [data-wapen="kanon"]'); await p.waitForTimeout(300);
  zeker((await st()).wapen === 'kanon', 'kanon gekozen');
  // spannen en loslaten
  const pos = await p.evaluate(() => { const e = __beleg.spel.actief(); return __beleg.beeld.naarScherm(e.x, e.y + 18); });
  await p.mouse.move(pos.x, pos.y); await p.mouse.down(); await p.mouse.move(pos.x - 80, pos.y + 55, { steps: 8 }); await p.waitForTimeout(400);
  await p.screenshot({ path: `${uit}/b3-spannen.png` });
  const r = await p.evaluate(() => __beleg.stand.richten); zeker(r && r.kracht > 0.5 && Math.cos(r.hoek) > 0, 'naar achteren trekken = naar voren mikken');
  await p.mouse.up(); await p.waitForTimeout(500);
  zeker((await st()).fase === 'na', 'losgelaten: schot');
  await p.screenshot({ path: `${uit}/b4-vlucht.png` });
  let t0 = Date.now(); while ((await st()).schoten && Date.now() - t0 < 10000) await p.waitForTimeout(100);
  await p.waitForTimeout(250); await p.screenshot({ path: `${uit}/b5-inslag.png` });
  // computer
  t0 = Date.now(); while ((await st()).team !== 1 && Date.now() - t0 < 40000) await p.waitForTimeout(300);
  zeker((await st()).team === 1, 'computer aan zet'); zeker(!(await p.isVisible('#wapenbalk')), 'geen wapenbalk tijdens de computerbeurt');
  let sprongen = 0; await p.evaluate(() => { window.__spr = 0; __beleg.spel.op('sprong', () => window.__spr++); });
  await p.waitForTimeout(2600); await p.screenshot({ path: `${uit}/b6-computer-mikt.png` });
  t0 = Date.now(); while ((await st()).team !== 0 && Date.now() - t0 < 60000) await p.waitForTimeout(300);
  sprongen = await p.evaluate(() => window.__spr);
  zeker((await st()).team === 0, 'computer schoot, weer aan zet'); zeker(sprongen <= 2, `computer sprong hooguit 2× (${sprongen})`);
  // herhaling: zet een vijand pal voor het kanon zodat de schade groot is
  await p.waitForTimeout(1200);
  await p.evaluate(() => { const s = __beleg.spel; s.kiesWapen('kanon'); const e = s.actief(), v = s.levend(1)[0]; v.x = e.x + 70 * e.kijk; let y = 0; for (let yy = 899; yy > 0; yy--) if (s.m[yy * 2000 + Math.round(v.x)]) { y = yy + 1; break; } v.y = y; v.vliegt = false; window.__film = 0; });
  await p.waitForTimeout(300);
  await p.evaluate(() => { const s = __beleg.spel, e = s.actief(); s.vuur(e.kijk > 0 ? 0.08 : Math.PI - 0.08, 0.7); });
  t0 = Date.now(); let film = false; while (Date.now() - t0 < 15000) { if (await p.isVisible('#film')) { film = true; break; } await p.waitForTimeout(100); }
  zeker(film, 'flinke treffer: vertraagde herhaling met filmstroken');
  await p.waitForTimeout(500); await p.screenshot({ path: `${uit}/b7-herhaling.png` });
  t0 = Date.now(); while ((await p.isVisible('#film')) && Date.now() - t0 < 20000) await p.waitForTimeout(200);
  zeker(!(await p.isVisible('#film')), 'herhaling klaar');
  t0 = Date.now(); while ((await st()).team !== 1 && Date.now() - t0 < 10000 && (await st()).winnaar === null) await p.waitForTimeout(200);
  zeker((await st()).team === 1 || (await st()).winnaar !== null, 'na de herhaling gaat het spel verder');
  // herladen
  await p.reload(); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
  zeker(await p.isVisible('#verder'), 'verder spelen na herladen');
  await p.click('#verder'); await p.waitForTimeout(500);
  zeker(await p.evaluate(() => __beleg.spel.wapens.includes('kanon')), 'hervat met dezelfde wapens');
  zeker(fouten.length === 0, 'geen fouten in de console ' + (fouten.length ? JSON.stringify(fouten).slice(0, 600) : ''));
  await b.close(); console.log(fout ? `${fout} FOUT` : 'alles goed'); process.exit(fout ? 1 : 0);
})();
