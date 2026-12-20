// Schermafbeeldingen van de huizen, voor en na klappen: node tools/huis.cjs [url] [uitmap]
const { chromium } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/', uit = process.argv[3] || '/tmp/beleg-test';
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 1000, height: 640 } }); const p = await ctx.newPage(); const fouten = [];
  p.on('pageerror', e => fouten.push(e.message)); p.on('console', m => { if (m.type() === 'error') fouten.push(m.text()); });
  await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
  await p.click('[data-niveau="2"]'); await p.waitForTimeout(1500);
  const kijk = (x, y, z) => p.evaluate(([x, y, z]) => { const B = window.__burenruzie.beeld, st = window.__burenruzie.stand; st.vrij = true; st.vrijTot = performance.now() + 1e9; Object.assign(B.cam, { doelX: x, doelY: y, doelZicht: z, x, y, zicht: z }); }, [x, y, z]);
  await kijk(350, 260, 520); await p.waitForTimeout(1200); await p.screenshot({ path: `${uit}/h1-blauw.png` });
  await kijk(1650, 260, 520); await p.waitForTimeout(1200); await p.screenshot({ path: `${uit}/h2-rood.png` });
  await p.evaluate(() => { const s = window.__burenruzie.spel; s.ontplof(1556, 300, 'bazooka', null, { team: 0 }); });
  await p.waitForTimeout(500); await p.screenshot({ path: `${uit}/h3-bazooka.png` });
  await p.waitForTimeout(3000); await p.screenshot({ path: `${uit}/h4-na-bazooka.png` });
  await p.evaluate(() => { const s = window.__burenruzie.spel; s.ontplof(1690, 195, 'dynamiet', null, { team: 0 }); });
  await p.waitForTimeout(700); await p.screenshot({ path: `${uit}/h5-dynamiet.png` });
  await p.waitForTimeout(5000); await p.screenshot({ path: `${uit}/h6-puin.png` });
  await kijk(1000, 300, 2000); await p.waitForTimeout(1500); await p.screenshot({ path: `${uit}/h7-overzicht.png` });
  console.log('waarde', await p.evaluate(() => [0, 1].map(t => window.__burenruzie.spel.waarde(t))), 'fouten:', fouten.length ? fouten.slice(0, 5) : 'geen');
  await b.close();
})();
