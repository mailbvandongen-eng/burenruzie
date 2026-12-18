// Speelt echt in de browser (iPhone liggend): kamp, strijder kiezen, sturen, aanvallen (vanzelf en zelf mikken),
// computerbeurt, kopen, katapult en muur gebruiken, herladen. node tools/speel.cjs [url] → beelden in /tmp/beleg-test
const { chromium, devices } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/', uit = '/tmp/beleg-test';
let fout = 0; const zeker = (v, wat) => { console.log((v ? 'goed ' : 'FOUT ') + wat); if (!v) fout++; };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 }); const p = await ctx.newPage(); const fouten = [];
  p.on('pageerror', e => fouten.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fouten.push(m.text()); });
  await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
  await p.click('[data-niveau="2"]'); await p.waitForTimeout(800);
  const st = () => p.evaluate(() => { const s = __beleg.spel, e = s.actief(); return { team: s.beurt.team, fase: s.beurt.fase, tijd: s.beurt.tijd, soort: e?.soort, x: e?.x, goud: s.teams.map(t => t.goud), schoten: s.schoten.length, winnaar: s.winnaar, munitie: s.beurt.munitie }; });
  zeker(await p.isVisible('#kamp'), 'kampscherm open bij de start');
  await p.screenshot({ path: `${uit}/a1-kamp.png` });
  // strijder kiezen: de schutter
  await p.click('#kampStrijders [aria-label="schutter"]'); await p.waitForTimeout(400);
  let s = await st(); zeker(s.fase === 'actie' && s.soort === 'schutter', 'schutter begint de actie');
  zeker(await p.isVisible('#stuur') && await p.isVisible('#aanval'), 'stuurknop en aanvalsknop zichtbaar');
  // sturen: duim op de stuurknop, naar rechts schuiven
  const sk = await p.locator('#stuur').boundingBox(); const cx = sk.x + sk.width / 2, cy = sk.y + sk.height / 2;
  await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 40, cy, { steps: 4 }); await p.waitForTimeout(900);
  await p.screenshot({ path: `${uit}/a2-rennen.png` });
  await p.mouse.up(); const x1 = (await st()).x; zeker(x1 - s.x > 20, `strijder rent (${s.x.toFixed(0)} → ${x1.toFixed(0)})`);
  // springen: stuurknop omhoog
  await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx, cy - 45, { steps: 3 });
  const sprong = await p.evaluate(() => __beleg.spel.actief().vliegt); await p.mouse.up(); zeker(sprong, 'omhoog duwen = springen');
  await p.waitForTimeout(700);
  // aanvallen: tik = vanzelf mikken
  const ak = await p.locator('#aanval').boundingBox(); const ax = ak.x + ak.width / 2, ay = ak.y + ak.height / 2;
  const m0 = (await st()).munitie.kruisboog;
  await p.mouse.click(ax, ay); await p.waitForTimeout(250);
  await p.screenshot({ path: `${uit}/a3-schot.png` });
  zeker((await st()).munitie.kruisboog === m0 - 1, 'tik op aanvalsknop schiet');
  // zelf mikken: vasthouden en schuiven
  await p.waitForTimeout(900);
  await p.mouse.move(ax, ay); await p.mouse.down(); await p.mouse.move(ax - 60, ay - 60, { steps: 6 }); await p.waitForTimeout(200);
  await p.screenshot({ path: `${uit}/a4-mikken.png` });
  const richt = await p.evaluate(() => __beleg.stand.richten); zeker(richt && richt.kracht > 0.4, 'zelf mikken toont richting en kracht');
  await p.mouse.up(); await p.waitForTimeout(200); zeker((await st()).munitie.kruisboog === m0 - 2, 'loslaten schiet');
  // tijd laten aflopen → computer
  let t0 = Date.now(); while ((await st()).team !== 1 && Date.now() - t0 < 40000) await p.waitForTimeout(300);
  zeker((await st()).team === 1, 'na de tijd is de computer aan zet');
  zeker(!(await p.isVisible('#kamp')), 'geen kampscherm tijdens de computerbeurt');
  await p.waitForTimeout(3500); await p.screenshot({ path: `${uit}/a5-computer.png` });
  const cs = await st(); zeker(cs.fase === 'actie', 'computer speelt live');
  t0 = Date.now(); while (!((await st()).team === 0 && (await st()).fase === 'kies') && Date.now() - t0 < 45000) await p.waitForTimeout(300);
  zeker((await st()).fase === 'kies' && (await st()).team === 0, 'weer in het kamp');
  // kopen
  await p.evaluate(() => { __beleg.spel.teams[0].goud = 300; }); await p.evaluate(() => __beleg.spel.zend('goud', { team: 0, d: 0 }));
  await p.click('[data-waar="katapult"]'); await p.click('[data-waar="muur"]'); await p.waitForTimeout(300);
  await p.click('[data-waar="strijder"]'); await p.waitForTimeout(200); await p.screenshot({ path: `${uit}/a6-kopen.png` });
  await p.click('#kampWerven [data-soort="magier"]'); await p.waitForTimeout(300);
  zeker(await p.evaluate(() => { const t = __beleg.spel.teams[0]; return t.voorraad.katapult === 1 && t.voorraad.muur === 1 && t.goud === 300 - 40 - 20 - 60; }), 'katapult, muur en magiër gekocht');
  await p.click('#kampStrijders [aria-label="magier"]'); await p.waitForTimeout(400);
  zeker(await p.locator('#extra [data-wapen]').count() === 3, 'magiër heeft knoppen voor genezen, katapult en muur');
  await p.screenshot({ path: `${uit}/a7-knoppen.png` });
  await p.click('#extra [data-wapen="muur"]'); await p.waitForTimeout(300);
  zeker(await p.evaluate(() => __beleg.spel.teams[0].voorraad.muur === 0), 'muur gebouwd');
  await p.click('#extra [data-wapen="katapult"]'); await p.waitForTimeout(500);
  zeker(await p.evaluate(() => __beleg.spel.teams[0].voorraad.katapult === 0), 'katapult afgevuurd');
  await p.screenshot({ path: `${uit}/a8-katapult.png` });
  await p.waitForTimeout(1500); await p.screenshot({ path: `${uit}/a9-inslag.png` });
  // herladen en verder
  await p.reload(); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
  zeker(await p.isVisible('#verder'), 'verder spelen na herladen');
  await p.click('#verder'); await p.waitForTimeout(300);
  zeker(await p.evaluate(() => { const s = __beleg.spel; return s.eenheden.length >= 9 && (s.beurt.fase === 'kies' || s.teams[s.beurt.team].ai); }), 'hervat aan het begin van een beurt');
  zeker(fouten.length === 0, 'geen fouten in de console ' + (fouten.length ? JSON.stringify(fouten).slice(0, 600) : ''));
  await b.close(); console.log(fout ? `${fout} FOUT` : 'alles goed'); process.exit(fout ? 1 : 0);
})();
