// Maakt icon-512/192/180/64.png uit tools/icoon.html
const { chromium } = require('/root/tools/pw/node_modules/playwright-core');
const { execSync } = require('child_process');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
  await p.goto('http://127.0.0.1:8790/tools/icoon.html'); await p.waitForFunction(() => window.klaar, null, { timeout: 30000 });
  await p.locator('#c').screenshot({ path: '/tmp/beleg-icoon.png' }); await b.close();
  execSync(`python3 -I -c "
from PIL import Image
im = Image.open('/tmp/beleg-icoon.png').convert('RGB')
for s in (512, 192, 180, 64): im.resize((s, s), Image.LANCZOS).save('icon-%d.png' % s)
"`, { cwd: __dirname + '/..' });
  console.log('iconen klaar');
})();
