// node tools/render2d.cjs → assets/2d/w_*.png (bijgesneden)
const { chromium } = require('/root/tools/pw/node_modules/playwright-core'); const { execSync } = require('child_process');
const LIJST = [['bazooka', '0,1.5708,0'], ['granaat', '0,0,0'], ['dynamiet', '0,0.3,0'], ['shotgun', '0,0,0'], ['heli2', '0,0,0']];
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 512, height: 512 } });
  for (const [n, d] of LIJST) { await p.goto(`http://127.0.0.1:8790/tools/render2d.html?m=${n}&d=${d}`); await p.waitForFunction(() => window.klaar, null, { timeout: 30000 }); await p.locator('#c').screenshot({ path: `/tmp/r_${n}.png`, omitBackground: true }); }
  await b.close();
  require('fs').writeFileSync('/tmp/r_snij.py', `from PIL import Image
for n in ${JSON.stringify(LIJST.map(x => x[0]))}:
    im = Image.open('/tmp/r_%s.png' % n).convert('RGBA'); im = im.crop(im.getbbox()); im.thumbnail((256, 256)); im.save('assets/2d/w_%s.png' % n.replace('heli2', 'heli'), optimize=True); print(n, im.size)
`);
  execSync('python3 -I /tmp/r_snij.py', { cwd: __dirname + '/..', stdio: 'inherit' });
})();
