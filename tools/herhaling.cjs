// De herhaling is alleen beeld (regressie 30-12: hij draaide bommen en weglopen terug), en menu open = pauze. node tools/herhaling.cjs [url]
const { chromium } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/'; let fout = 0; const ok = (v, t) => { console.log((v ? 'goed ' : 'FOUT ') + t); if (!v) fout++; };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: 700, height: 340 }, hasTouch: true, isMobile: true })).newPage(), fouten = []; p.on('pageerror', e => fouten.push(e.message));
  const tot = async (f, ms = 90000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await p.evaluate(f)) return true; await p.waitForTimeout(150); } return false; };
  await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 }); await p.tap('[data-niveau="1"]'); await tot(() => window.__burenruzie.spel.beurt.fase === 'actie');
  await p.tap('#menuKnop'); await p.waitForTimeout(800); const tijd = () => p.evaluate(() => window.__burenruzie.spel.beurt.tijd), t0 = await tijd(); await p.waitForTimeout(3000); ok(await tijd() === t0, 'menu open: de klok staat stil'); await p.tap('#menuVerder'); await p.waitForTimeout(1500); ok(await tijd() < t0, 'menu dicht: de klok loopt weer');
  for (const wapen of ['cobra', 'drone']) {
    if (!await tot(() => { const s = window.__burenruzie.spel; return s.beurt.team === 0 && s.beurt.fase === 'actie'; }, 150000)) { ok(false, 'aan de beurt voor ' + wapen); break; }
    await p.evaluate(wapen => { const g = window.__burenruzie, s = g.spel, e = s.actief(), v = s.levend(1).sort((a, b) => b.hp - a.hp)[0]; window.__r = { herhaald: 0 };
      s.op('schot', () => { if (g.stand.herhaling?.bezig) window.__r.herhaald++; }); s.op('klaar', () => { window.__r.eind ??= JSON.stringify(s.eenheden.map(u => [Math.round(u.x), Math.round(u.y), u.hp])); });
      const m = s.maakMomentopname.bind(s); s.maakMomentopname = a => { if (a === null) window.__r.echt = JSON.stringify(s.eenheden.map(u => [Math.round(u.x), Math.round(u.y), u.hp])); return m(a); };
      if (wapen === 'drone') { s.heeftVoor = () => true; } s.kiesWapen(wapen); s.beurt.wapen = wapen; s.vuur({ hoek: 0.9, kracht: 0.8 }); if (wapen === 'cobra') { const k = s.schoten[0]; s.momentopname.arg = { hoek: 0.9, kracht: 0.8 }; k.x = v.x; k.y = v.y + 60; k.vx = 0; k.vy = -200; } else { const h = s.vliegers[0]; h.x = v.x; h.y = 600; h.vx = 0; h.vy = 0; window.__r.voor = v.hp; window.__r.id = v.id; s.bomLos(); } }, wapen);
    ok(await tot(() => window.__r.eind, 150000), wapen + ': beurt loopt af'); const r = await p.evaluate(() => window.__r);
    if (wapen === 'cobra') ok(r.herhaald === 1 && r.echt === r.eind, 'na de herhaling geldt de echte uitslag'); else ok(!r.herhaald, 'helikopter: geen herhaling, de bom telt');
  }
  ok(!fouten.length, 'geen fouten ' + fouten.slice(0, 2).join(' | ')); await b.close(); console.log(fout ? 'FOUT' : 'alles goed'); process.exit(fout ? 1 : 0);
})().catch(e => { console.log('AFGEBROKEN', e.message.split('\n')[0]); process.exit(1); });
