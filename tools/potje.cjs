// Speel in de browser hele potjes tegen de computer (elk niveau) en kijk of beurten nooit vastlopen.
const { chromium } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/'; const beurten = +(process.argv[3] || 12);
(async () => { const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  let fout = 0;
  for (const niveau of [1, 2, 3]) {
    const p = await (await b.newContext({ viewport: { width: 900, height: 560 } })).newPage(); const fouten = [];
    p.on('pageerror', e => fouten.push(e.message));
    await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 60000 }); await p.click(`[data-niveau="${niveau}"]`);
    const log = []; let vorige = 0, vast = false;
    for (let i = 0; i < beurten; i++) {
      const t0 = Date.now(); let st;
      while (Date.now() - t0 < 150000) { st = await p.evaluate(() => { const s = window.__burenruzie.spel; return { nr: s.beurtNr, team: s.beurt.team, fase: s.beurt.fase, w: s.winnaar, hp: s.teams.map((t, i) => s.levend(i).reduce((a, e) => a + e.hp, 0)) }; }); if (st.w !== null || (st.team === 0 && st.fase === 'actie')) break; await p.waitForTimeout(300); }
      if (st.w !== null) { log.push('winnaar ' + st.w); break; }
      if (!(st.team === 0 && st.fase === 'actie')) { vast = true; log.push('VAST ' + JSON.stringify(st)); break; }
      if (st.nr <= vorige) { vast = true; log.push('beurt telde niet op'); }
      vorige = st.nr; log.push(`${st.nr}:${st.hp.join('/')}`);
      await p.evaluate(() => { const s = window.__burenruzie.spel, e = s.actief(), v = s.levend(1).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; const r = Math.sign(v.x - e.x) || 1; s.kiesWapen(['cobra', 'shell', 'vuurpijl', 'random', 'fontein'][Math.floor(Math.random() * 5)]); s.vuur({ hoek: r > 0 ? 0.6 + Math.random() * 0.5 : Math.PI - 0.6 - Math.random() * 0.5, kracht: 0.5 + Math.random() * 0.4 }); });
    }
    console.log(`niveau ${niveau}: ${log.join(' ')}${fouten.length ? ' FOUTEN: ' + fouten.slice(0, 3).join(' | ') : ''}`);
    if (vast || fouten.length) fout++;
    await p.context().close();
  }
  await b.close(); console.log(fout ? 'FOUT' : 'alles goed'); process.exit(fout ? 1 : 0);
})();
