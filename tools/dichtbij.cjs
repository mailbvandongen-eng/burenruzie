// Close-ups ter controle: toren, strijders, ontploffing, staand en donker. node tools/dichtbij.cjs
const { chromium, devices } = require('/root/tools/pw/node_modules/playwright-core');
const uit = '/tmp/beleg-test';
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const kleur of ['light', 'dark']) {
    const ctx = await b.newContext({ ...devices['iPhone 13 landscape'], deviceScaleFactor: 2, colorScheme: kleur }); const p = await ctx.newPage();
    await p.goto('http://127.0.0.1:8790/'); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 60000 });
    if (kleur === 'dark') { await p.waitForTimeout(800); await p.screenshot({ path: `${uit}/donker-begin.png` }); }
    await p.click('[data-niveau="2"]'); await p.waitForTimeout(1200);
    const kijk = async (x, y, zicht, naam, wacht = 1800) => { await p.evaluate(([x, y, z]) => { const st = __beleg.stand, c = __beleg.beeld.cam; st.vrij = true; c.doelX = x; c.doelY = y; c.doelZicht = z; }, [x, y, zicht]); await p.waitForTimeout(wacht); await p.screenshot({ path: `${uit}/${kleur}-${naam}.png` }); };
    const t = await p.evaluate(() => __beleg.spel.teams.map(t => t.kamp.toren));
    if (kleur === 'light') {
      await kijk(t[0].x + 30, t[0].y + 60, 260, 'toren');
      const e = await p.evaluate(() => { const e = __beleg.spel.actief(); return [e.x, e.y]; });
      await kijk(e[0], e[1] + 20, 140, 'strijder');
      await kijk(t[1].x - 30, t[1].y + 60, 260, 'toren-rood');
      // ontploffing van een blijde op het veld
      await p.evaluate(() => { const s = __beleg.spel, x = 1000; let y = 0; for (let yy = 899; yy > 0; yy--) if (s.m[yy * 2000 + x]) { y = yy; break; } __beleg.stand.vrij = true; const c = __beleg.beeld.cam; c.doelX = x; c.doelY = y; c.doelZicht = 500; c.x = x; c.y = y; c.zicht = 500; setTimeout(() => s.ontplof(x, y, 'blijde', { team: 0 }), 300); });
      await p.waitForTimeout(500); await p.screenshot({ path: `${uit}/light-knal.png` });
      await p.waitForTimeout(1500); await p.screenshot({ path: `${uit}/light-krater.png` });
    } else {
      await p.click('#menuKnop'); await p.waitForTimeout(400); await p.screenshot({ path: `${uit}/donker-menu.png` });
      await p.click('#menuMakers'); await p.waitForTimeout(300); await p.screenshot({ path: `${uit}/donker-makers.png` });
    }
    await ctx.close();
  }
  await b.close();
})();
