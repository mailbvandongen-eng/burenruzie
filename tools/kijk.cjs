// Schermafbeeldingen op telefoonformaat: node tools/kijk.cjs [url] [uitmap]
const { chromium, devices } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/'; const uit = process.argv[3] || '/tmp/beleg-test';
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const [naam, opt] of [['staand', { ...devices['iPhone 13'], colorScheme: 'dark' }], ['liggend', { ...devices['iPhone 13 landscape'] }]]) {
    const ctx = await b.newContext({ ...opt, deviceScaleFactor: 1 }); const p = await ctx.newPage(); const fouten = [];
    p.on('pageerror', e => fouten.push(e.message)); p.on('console', m => { if (m.type() === 'error') fouten.push(m.text()); });
    await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 60000 });
    await p.waitForTimeout(1500); await p.screenshot({ path: `${uit}/${naam}-begin.png` });
    await p.click('[data-niveau="2"]'); await p.waitForTimeout(1500); await p.screenshot({ path: `${uit}/${naam}-kamp.png` });
    await p.click('#kampStrijders .strijder >> nth=2'); await p.waitForTimeout(1800); await p.screenshot({ path: `${uit}/${naam}-spel.png` });
    console.log(naam, 'fouten:', fouten.length ? fouten : 'geen');
    await ctx.close();
  }
  await b.close();
})();
