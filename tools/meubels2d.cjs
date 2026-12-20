// node tools/meubels2d.cjs → assets/2d/m_*.png: inboedel van opzij (Kenney Furniture Kit, CC0), voor de huizen in doorsnede
const { chromium } = require('/root/tools/pw/node_modules/playwright-core'); const { execSync } = require('child_process');
const LIJST = [['loungeSofa', '0,0,0'], ['cabinetTelevision', '0,0,0'], ['televisionModern', '0,0,0'], ['lampRoundFloor', '0,0,0'], ['kitchenCabinet', '0,0,0'], ['kitchenFridge', '0,0,0'], ['kitchenStove', '0,0,0'], ['bedDouble', '0,-1.5708,0'], ['desk', '0,0,0'], ['computerScreen', '0,0,0'], ['bookcaseClosed', '0,0,0'], ['cardboardBoxClosed', '0,0.4,0'], ['washer', '0,0,0'], ['bathtub', '0,0,0'], ['toilet', '0,-1.5708,0'], ['pottedPlant', '0,0,0'], ['chair', '0,-1.5708,0'], ['tableCoffee', '0,0,0']];
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 512, height: 512 } });
  for (const [n, d] of LIJST) { await p.goto(`http://127.0.0.1:8790/tools/render2d.html?p=../assets/modellen/${n}.glb&d=${d}`); await p.waitForFunction(() => window.klaar, null, { timeout: 30000 }); await p.locator('#c').screenshot({ path: `/tmp/m_${n}.png`, omitBackground: true }); }
  await b.close();
  require('fs').writeFileSync('/tmp/m_snij.py', `from PIL import Image
for n in ${JSON.stringify(LIJST.map(x => x[0]))}:
    im = Image.open('/tmp/m_%s.png' % n).convert('RGBA'); im = im.crop(im.getbbox()); im.thumbnail((256, 256)); im.save('assets/2d/m_%s.png' % n, optimize=True); print(n, im.size)
`);
  execSync('python3 -I /tmp/m_snij.py', { cwd: __dirname + '/..', stdio: 'inherit' });
})();
