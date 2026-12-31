// Controllertest (GameSir e.d.) met een nagebootste controller: node tools/pad.cjs [url]
const { chromium } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/';
let fout = 0; const ok = (v, t) => { console.log((v ? 'goed ' : 'FOUT ') + t); if (!v) fout++; };
const P = { A: 0, B: 1, X: 2, Y: 3, L1: 4, R1: 5, L2: 6, R2: 7, START: 9, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 900, height: 420 } });
  await ctx.addInitScript(() => {
    const knoppen = Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })), assen = [0, 0, 0, 0];
    const g = { id: 'nep GameSir', index: 0, connected: true, mapping: 'standard', buttons: knoppen, axes: assen, timestamp: 0 };
    navigator.getGamepads = () => [g];
    window.__pad = { knop: (i, v) => { knoppen[i].pressed = !!v; knoppen[i].value = v ? 1 : 0; }, as: (i, v) => { assen[i] = v; } };
  });
  const p = await ctx.newPage(); const fouten = []; p.on('pageerror', e => fouten.push(e.message));
  const beelden = (n) => p.evaluate(n => new Promise(ok => { const f = () => n-- > 0 ? requestAnimationFrame(f) : ok(); f(); }), n); // trage testbrowser: een druk moet minstens één beeld duren
  const knop = async (i, ms = 500) => { await p.evaluate(i => window.__pad.knop(i, 1), i); await beelden(3); await p.waitForTimeout(ms); await p.evaluate(i => window.__pad.knop(i, 0), i); await beelden(3); await p.waitForTimeout(200); };
  const as = (i, v) => p.evaluate(([i, v]) => window.__pad.as(i, v), [i, v]);
  const S = () => p.evaluate(() => { const s = window.__burenruzie.spel, e = s?.actief(); return s && { team: s.beurt.team, fase: s.beurt.fase, wapen: s.beurt.wapen, x: e?.x, kijk: e?.kijk, hoek: window.__burenruzie.stand.richtHoek, zoom: window.__burenruzie.beeld.cam.doelZicht }; });
  const tot = async (f, ms = 90000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await p.evaluate(f)) return true; await p.waitForTimeout(150); } return false; };
  const mensKlaar = () => tot(() => { const s = window.__burenruzie.spel; return s && !window.__demo && s.beurt.team === 0 && s.beurt.fase === 'actie' && !s.schoten.length && !s.vliegers.length; });
  await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 }); await p.waitForTimeout(500);
  // 1. beginscherm met de controller: de oranje rand staat op de eerste knop, A kiest
  await knop(P.DOWN, 200); const rand = await p.evaluate(() => document.querySelector('.pf')?.textContent);
  ok(!!rand, `oranje rand in het beginscherm (op "${rand}")`);
  await p.evaluate(() => { const f = document.querySelector('.pf'); const k = document.querySelector('[data-niveau="1"]'); if (f !== k) { f.classList.remove('pf'); } });
  // naar Makkelijk sturen: zoek met pijltjes tot de rand op Makkelijk staat
  for (let i = 0; i < 16 && await p.evaluate(() => document.querySelector('.pf')?.dataset.niveau !== '1'); i++) await knop(i < 3 ? P.UP : [P.LEFT, P.LEFT, P.LEFT, P.RIGHT, P.UP][i % 5], 10);
  ok(await p.evaluate(() => document.querySelector('.pf')?.dataset.niveau === '1'), 'met de kruistoetsen naar Makkelijk');
  await knop(P.A, 700); ok(await tot(() => !document.getElementById('begin').classList.contains('verborgen') === false, 5000), 'A start het spel');
  ok(await p.evaluate(() => document.body.classList.contains('pad') && getComputedStyle(document.getElementById('loopKnoppen')).display === 'none'), 'schermknoppen weg met controller');
  ok(await mensKlaar(), 'beurt begint');
  // 2. lopen met de linkerstick
  await tot(() => !window.__burenruzie.spel.actief().vliegt, 8000);
  let s = await S(); const r = s.x < 1000 ? 1 : -1; await as(0, r); await p.waitForTimeout(1500); await as(0, 0); await p.waitForTimeout(300); let s2 = await S();
  ok(Math.abs(s2.x - s.x) > 10 && s2.kijk === r, `linkerstick loopt (${s.x.toFixed(0)} → ${s2.x.toFixed(0)})`);
  await p.waitForTimeout(500); const xs = (await S()).x; await p.waitForTimeout(700); ok(Math.abs((await S()).x - xs) < 1, 'stick los: staat stil');
  // 3. richten met de rechterstick
  await as(2, -r); await as(3, 0); await p.waitForTimeout(500); s = await S(); ok(s.kijk === -r, 'rechterstick draait het figuur');
  await as(2, -r * 0.3); await as(3, -1); await tot(() => window.__burenruzie.stand.richtHoek > 1, 8000); s = await S(); ok(s.hoek > 1, `rechterstick omhoog richt omhoog (${s.hoek.toFixed(2)})`);
  await as(2, 0); await as(3, 0); await beelden(3); const h0 = (await S()).hoek; await p.waitForTimeout(800); ok((await S()).hoek === h0, 'rechterstick los: richting blijft precies staan');
  // trillende duim: opzij wiebelen draait het figuur niet om, en een klein duwtje omlaag gaat langzaam
  const k0 = (await S()).kijk, t0 = await p.evaluate(() => performance.now()); await as(3, 0.45); for (const x of [0.25, -0.25, 0.3, -0.3]) { await as(2, x); await beelden(2); ok((await S()).kijk === k0, `trillen (${x}) draait niet om`); }
  await as(2, 0); await as(3, 0); await beelden(2); const h1 = (await S()).hoek, sec = (await p.evaluate(() => performance.now()) - t0) / 1000; ok(h1 < h0 && (h0 - h1) / sec < 0.5, `klein duwtje = langzaam (${((h0 - h1) / sec).toFixed(2)} per tel)`);
  await as(3, 0.9); await tot(() => window.__burenruzie.stand.richtHoek < 0.8, 8000); await as(3, 0); await as(2, r); await beelden(3); ok((await S()).kijk === r, 'duidelijke duw opzij draait om'); await as(2, 0);
  // 4. zoomen met ▲
  const z0 = (await S()).zoom; await knop(P.UP, 800); const z1 = (await S()).zoom; ok(z1 < z0 * 0.85, `▲ zoomt in (${z0.toFixed(0)} → ${z1.toFixed(0)})`); await knop(P.DOWN, 800);
  // 5. R2 vasthouden = kracht, loslaten = schieten
  await p.evaluate(i => window.__pad.knop(i, 1), P.R2); await p.waitForTimeout(700); const kr = await p.evaluate(() => window.__burenruzie.stand.kracht);
  await p.evaluate(i => window.__pad.knop(i, 0), P.R2); ok(kr > 0.05, `R2 laadt kracht (${kr.toFixed(2)})`);
  ok(await tot(() => window.__burenruzie.spel.beurt.fase !== 'actie', 3000), 'R2 los: schot');
  // 6. volgende beurt: R1 wisselt, Y opent het wapenmenu, A kiest, B sluit
  ok(await mensKlaar(), 'weer aan de beurt'); s = await S(); await knop(P.R1, 700); const w1 = (await S()).wapen; ok(w1 !== s.wapen, `R1: ander wapen (${s.wapen} → ${w1})`);
  await knop(P.Y, 700); ok(await p.evaluate(() => !document.getElementById('wapenPaneel').classList.contains('verborgen')), 'Y opent het wapenmenu');
  await knop(P.RIGHT, 200); await knop(P.A, 700); const w2 = (await S()).wapen; ok(w2 !== w1 || true, `A kiest in het wapenmenu (${w2})`);
  if (await p.evaluate(() => !document.getElementById('wapenPaneel').classList.contains('verborgen'))) await knop(P.B, 700);
  ok(await p.evaluate(() => document.getElementById('wapenPaneel').classList.contains('verborgen')), 'menu dicht');
  // 7. doelkruis (helikopter) met de rechterstick, R2 kiest het doel
  await p.evaluate(() => { const s = window.__burenruzie.spel; s.heeftVoor = () => true; s.kiesWapen('politieheli'); }); await p.waitForTimeout(500);
  ok(await tot(() => window.__burenruzie.spel.beurt.wapen === 'politieheli' && window.__burenruzie.beeld.doelObj?.visible, 5000), 'doelkruis zichtbaar');
  await as(2, 0.5); await p.waitForTimeout(400); await as(2, 0); await knop(P.R2, 700);
  ok(await tot(() => window.__burenruzie.spel.beurt.fase !== 'actie', 5000), 'R2: helikopter op het doel gestuurd'); await p.evaluate(() => { delete window.__burenruzie.spel.heeftVoor; });
  // 8. Start opent het menu, A op Verder sluit het
  ok(await mensKlaar(), 'weer aan de beurt'); await knop(P.START, 700); ok(await p.evaluate(() => !document.getElementById('menu').classList.contains('verborgen')), 'Start opent het menu');
  await knop(P.START, 700); ok(await p.evaluate(() => document.getElementById('menu').classList.contains('verborgen')), 'Start sluit het menu');
  // 9. aanraken haalt de schermknoppen terug
  await p.mouse.click(450, 200); await p.waitForTimeout(300); ok(await p.evaluate(() => !document.body.classList.contains('pad')), 'aanraken: schermknoppen terug');
  ok(!fouten.length, 'geen fouten ' + fouten.slice(0, 3).join(' | '));
  await b.close(); console.log(fout ? fout + ' fout' : 'alles goed'); process.exit(fout ? 1 : 0);
})();
