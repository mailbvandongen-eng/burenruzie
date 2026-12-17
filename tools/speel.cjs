// Speelt een stukje echt in de browser (iPhone-formaat): richten met de vinger, schieten, computerbeurt, kopen, opslaan/herladen.
// node tools/speel.cjs [url]   → schermafbeeldingen in /tmp/beleg-test
const { chromium, devices } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/', uit = '/tmp/beleg-test';
let fout = 0; const zeker = (v, wat) => { console.log((v ? 'goed ' : 'FOUT ') + wat); if (!v) fout++; };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 }); const p = await ctx.newPage(); const fouten = [];
  p.on('pageerror', e => fouten.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fouten.push(m.text()); });
  await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 60000 });
  await p.click('[data-niveau="2"]'); await p.waitForTimeout(1500);
  const st = () => p.evaluate(() => { const s = __beleg.spel; return { team: s.beurt.team, actie: s.beurt.actie, nr: s.beurtNr, goud: s.teams.map(t => t.goud), hp: s.eenheden.map(e => e.hp), winnaar: s.winnaar, schoten: s.schoten.length, wapen: s.beurt.wapen }; });
  let s = await st(); zeker(s.team === 0, 'speler begint');
  // lopen
  const x0 = await p.evaluate(() => __beleg.spel.actief().x);
  const r = await p.locator('#rechts').boundingBox();
  await p.touchscreen.tap(r.x + 10, r.y + 10);
  await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.waitForTimeout(1200); await p.mouse.up();
  const x1 = await p.evaluate(() => __beleg.spel.actief().x); zeker(x1 !== x0, `strijder loopt (${x0.toFixed(0)} → ${x1.toFixed(0)})`);
  await p.screenshot({ path: `${uit}/speel-1-lopen.png` });
  // wissel naar de barbaar is na lopen niet meer mogelijk: we schieten met wat er is; kies via de wereld een schot-wapen
  await p.evaluate(() => { const s = __beleg.spel; s.beurt.budget = 230; const b = s.levend(0).find(e => e.soort === 'barbaar'); s.kiesEenheid(b.id); });
  await p.waitForTimeout(1200); s = await st(); zeker(s.wapen === 'vuurpot', 'barbaar met vuurpot gekozen');
  // richten: slepen vanaf de strijder
  const pos = await p.evaluate(() => { const e = __beleg.spel.actief(); return __beleg.beeld.naarScherm(e.x, e.y + 18); });
  await p.mouse.move(pos.x, pos.y); await p.mouse.down(); await p.mouse.move(pos.x + 60, pos.y - 70, { steps: 8 }); await p.waitForTimeout(300);
  await p.screenshot({ path: `${uit}/speel-2-richten.png` });
  const richt = await p.evaluate(() => __beleg.stand.richten); zeker(richt && richt.kracht > 0.4, 'richten werkt (kracht ' + richt?.kracht?.toFixed(2) + ')');
  await p.mouse.up(); await p.waitForTimeout(700);
  await p.screenshot({ path: `${uit}/speel-3-vlucht.png` });
  s = await st(); zeker(s.actie, 'schot gelost');
  // wachten op de computer
  let t0 = Date.now(); while ((await st()).team !== 1 && Date.now() - t0 < 30000) await p.waitForTimeout(300);
  zeker((await st()).team === 1, 'computer aan zet');
  await p.waitForTimeout(2600); await p.screenshot({ path: `${uit}/speel-4-computer-richt.png` });
  t0 = Date.now(); while ((await st()).team !== 0 && Date.now() - t0 < 60000) await p.waitForTimeout(300);
  zeker((await st()).team === 0, 'weer de speler aan zet');
  await p.screenshot({ path: `${uit}/speel-5-terug.png` });
  // kopen: geef goud, open winkel, koop katapult
  await p.evaluate(() => { __beleg.spel.teams[0].goud = 300; }); await p.evaluate(() => document.getElementById('winkelKnop').disabled = false);
  await p.click('#winkelKnop'); await p.waitForTimeout(300); await p.screenshot({ path: `${uit}/speel-6-winkel.png` });
  await p.click('[data-waar="katapult"]'); await p.waitForTimeout(500);
  s = await st(); zeker(s.wapen === 'katapult' && s.goud[0] === 260, 'katapult gekocht');
  await p.screenshot({ path: `${uit}/speel-7-katapult.png` });
  // strijder werven
  const voor = await p.evaluate(() => __beleg.spel.levend(0).length);
  await p.click('#winkelKnop'); await p.click('[data-waar="strijder"]'); await p.waitForTimeout(300); await p.screenshot({ path: `${uit}/speel-8-werven.png` });
  await p.click('[data-soort="magier"]'); await p.waitForTimeout(600);
  zeker(await p.evaluate(() => __beleg.spel.levend(0).length) === voor + 1, 'magiër geworven');
  // muur: winkel → muur → tik in de wereld
  await p.waitForTimeout(2500); await p.click('#winkelKnop'); await p.click('[data-waar="muur"]'); await p.waitForTimeout(1500);
  const mp = await p.evaluate(() => { const s = __beleg.spel, e = s.actief(); const x = [70, -70, 110, -110, 140, -140].map(d => e.x + d).find(x => !s.levend().some(u => Math.abs(u.x - x) < 30)); let y = 0; for (let yy = 899; yy > 0; yy--) if (s.m[yy * 2000 + Math.round(x)]) { y = yy + 1; break; } return __beleg.beeld.naarScherm(x, y + 10); });
  await p.mouse.click(mp.x, mp.y); await p.waitForTimeout(500);
  zeker(await p.evaluate(() => __beleg.spel.beurt.gekocht.muur === 1), 'muur gebouwd');
  await p.screenshot({ path: `${uit}/speel-9-muur.png` });
  // opslaan en herladen
  await p.reload(); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 60000 });
  zeker(await p.isVisible('#verder'), 'verder spelen zichtbaar na herladen');
  await p.click('#verder'); await p.waitForTimeout(1200);
  zeker(await p.evaluate(() => __beleg.spel.eenheden.length >= 8 && !!__beleg.spel.actief()), 'spel hervat');
  await p.screenshot({ path: `${uit}/speel-10-hervat.png` });
  zeker(fouten.length === 0, 'geen fouten in de console ' + (fouten.length ? JSON.stringify(fouten).slice(0, 500) : ''));
  await b.close(); console.log(fout ? `${fout} FOUT` : 'alles goed'); process.exit(fout ? 1 : 0);
})();
