// Speelt Burenruzie echt in de browser (iPhone liggend): lopen, kaarten kiezen en spelen met hun gebaar,
// computerbeurt, herhaling, herladen. node tools/speel.cjs [url] → beelden in /tmp/beleg-test
const { chromium, devices } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/', uit = '/tmp/beleg-test';
let fout = 0; const zeker = (v, wat) => { console.log((v ? 'goed ' : 'FOUT ') + wat); if (!v) fout++; };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 }); const p = await ctx.newPage(); const fouten = [];
  p.on('pageerror', e => fouten.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) fouten.push(m.text()); });
  await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
  await p.click('[data-niveau="2"]'); await p.waitForTimeout(1800);
  const st = () => p.evaluate(() => { const s = __burenruzie.spel, e = s.actief(); return { team: s.beurt.team, fase: s.beurt.fase, x: e?.x, y: e?.y, hand: s.beurt.hand, kaart: s.beurt.kaart, gespeeld: s.beurt.gespeeld, winnaar: s.winnaar, schoten: s.schoten.length, knok: s.levend(-1).length, vliegers: s.vliegers.length }; });
  const hand = (h) => p.evaluate(h => { const s = __burenruzie.spel; s.beurt.hand = h; s.beurt.kaart = null; __burenruzie.vulHand(); }, h);
  const kies = async (k) => { await p.click(`#hand [data-kaart="${k}"]`); await p.waitForTimeout(250); };
  const scherm = (x, y) => p.evaluate(([x, y]) => __burenruzie.beeld.naarScherm(x, y), [x, y]);
  const wachtOpBeurt = async (team, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const s = await st(); if (s.team === team && s.fase === 'actie' && !s.gespeeld) return true; await p.waitForTimeout(300); } return false; };
  let s = await st(); zeker(s.fase === 'actie' && s.team === 0, 'beurt begint');
  zeker(await p.locator('#hand .kaart').count() === 3, 'hand van 3 kaarten');
  await p.screenshot({ path: `${uit}/c1-beurt.png` });
  // lopen: tik op de vloer rechts van vader
  const d = await scherm(s.x + 40, s.y + 2); await p.mouse.click(d.x, d.y); await p.waitForTimeout(1500);
  const x1 = (await st()).x; zeker(Math.abs(x1 - s.x) > 20, `tik op de grond: lopen (${s.x.toFixed(0)} → ${x1.toFixed(0)})`);
  // verhuisdoos: tik een plek
  await hand(['verhuisdoos', 'kabouter', 'stoeptegel']); await kies('verhuisdoos');
  s = await st(); const pl = await scherm(s.x - 35, s.y + 8); await p.mouse.click(pl.x, pl.y); await p.waitForTimeout(400);
  zeker((await st()).gespeeld === 'verhuisdoos', 'verhuisdoos neergezet');
  // computer
  zeker(await wachtOpBeurt(1, 30000) || (await st()).team === 1, 'computer aan zet');
  let gespeeld = null; const t0 = Date.now(); while (Date.now() - t0 < 30000) { const q = await st(); if (q.team === 1 && q.gespeeld) { gespeeld = q.gespeeld; break; } await p.waitForTimeout(200); }
  zeker(!!gespeeld, 'computer speelt een kaart (' + gespeeld + ')');
  await p.waitForTimeout(700); await p.screenshot({ path: `${uit}/c2-computer.png` });
  zeker(await wachtOpBeurt(0), 'weer aan zet');
  // kabouter gooien: spannen vanaf het figuur, eerst naar buiten lopen
  await hand(['kabouter', 'koekenpan', 'knokploeg']);
  s = await st(); await kies('kabouter');
  const ik = await scherm(s.x, s.y + 18); await p.mouse.move(ik.x, ik.y); await p.mouse.down(); await p.mouse.move(ik.x - 70, ik.y + 50, { steps: 8 }); await p.waitForTimeout(300);
  await p.screenshot({ path: `${uit}/c3-spannen.png` });
  zeker(await p.evaluate(() => !!__burenruzie.stand.richten), 'spannen met band en vizier'); await p.mouse.up(); await p.waitForTimeout(300);
  zeker((await st()).gespeeld === 'kabouter', 'kabouter gegooid');
  await p.waitForTimeout(1200); await p.screenshot({ path: `${uit}/c4-kabouter.png` });
  zeker(await wachtOpBeurt(1, 30000), 'computer'); zeker(await wachtOpBeurt(0), 'weer aan zet');
  // knokploeg: kies rechts
  await hand(['knokploeg', 'kabouter', 'stoeptegel']); await kies('knokploeg');
  zeker(await p.isVisible('#kantR'), 'knokploeg: pijlen links en rechts'); await p.screenshot({ path: `${uit}/c5-kant.png` });
  await p.click('#kantR'); await p.waitForTimeout(1500);
  zeker((await st()).knok === 3, 'knokploeg rent het veld op'); await p.screenshot({ path: `${uit}/c6-knokploeg.png` });
  zeker(await wachtOpBeurt(1, 40000), 'computer'); zeker(await wachtOpBeurt(0, 60000), 'weer aan zet');
  // vliegtuigje: lijn trekken over het huis van Rood
  await hand(['vliegtuig', 'kabouter', 'stoeptegel']); await kies('vliegtuig');
  await p.evaluate(() => { const c = __burenruzie.beeld.cam; __burenruzie.stand.vrij = true; __burenruzie.stand.vrijTot = performance.now() + 1e5; c.doelX = c.x = 1660; c.doelY = c.y = 260; c.doelZicht = c.zicht = 700; });
  await p.waitForTimeout(400);
  const a1 = await scherm(1560, 330), a2 = await scherm(1780, 330);
  await p.mouse.move(a1.x, a1.y); await p.mouse.down(); await p.mouse.move(a2.x, a2.y, { steps: 10 }); await p.waitForTimeout(200);
  await p.screenshot({ path: `${uit}/c7-lijn.png` }); await p.mouse.up(); await p.waitForTimeout(300);
  zeker((await st()).vliegers === 1, 'vliegtuigje vliegt de lijn');
  await p.evaluate(() => { __burenruzie.stand.vrij = false; });
  await p.waitForTimeout(1600); await p.screenshot({ path: `${uit}/c8-vliegtuig.png` });
  // herladen en verder
  await p.waitForTimeout(3000);
  await p.reload(); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
  zeker(await p.isVisible('#verder'), 'verder spelen na herladen');
  await p.click('#verder'); await p.waitForTimeout(800);
  zeker(await p.evaluate(() => __burenruzie.spel.eenheden.length >= 8), 'hervat');
  zeker(fouten.length === 0, 'geen fouten in de console ' + (fouten.length ? JSON.stringify(fouten).slice(0, 600) : ''));
  await b.close(); console.log(fout ? `${fout} FOUT` : 'alles goed'); process.exit(fout ? 1 : 0);
})();
