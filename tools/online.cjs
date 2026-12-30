// Online met vrienden: twee (nagebootste) telefoons in één potje. node tools/online.cjs [url]
// Lokaal eerst de server: cd online && PATH=/opt/node22/bin:$PATH npx wrangler dev --port 8842
const { chromium } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/';
let fout = 0; const ok = (v, t) => { console.log((v ? 'goed ' : 'FOUT ') + t); if (!v) fout++; return v; };
const wacht = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-background-timer-throttling', ...(process.env.HOSTREGEL ? ['--host-resolver-rules=' + process.env.HOSTREGEL] : [])] });
  const fouten = []; const tel = async (vp) => { const c = await b.newContext({ viewport: vp, isMobile: true, hasTouch: true }), p = await c.newPage(); p.on('pageerror', e => fouten.push(e.message)); p.c = c; return p; };
  const tot = async (p, f, ms = 60000, a) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(f, a)) return true; } catch { } await wacht(150); } return false; };
  const S = p => p.evaluate(() => { const g = window.__burenruzie, s = g.spel, o = g.online, e = s.actief(); return { nr: s.beurtNr, onr: o.nr, mijn: o.mijnBeurt(), over: o.over, volger: !!s.volger, fase: s.beurt.fase, team: s.beurt.team, wapen: s.beurt.wapen, x: e?.x, w: [s.waarde(0), s.waarde(1)], hp: s.eenheden.map(u => u.hp).join(), pos: s.eenheden.map(u => Math.round(u.x)).join(), namen: s.eenheden.map(u => u.naam).join() }; });
  const naam = async (p, n) => { await p.waitForSelector('#onlineNaamRij:not(.verborgen)', { timeout: 90000 }); await p.fill('#onlineNaam', n); await p.tap('#onlineIn'); await p.waitForSelector('#onlineKamer:not(.verborgen)', { timeout: 20000 }); };
  const A = await tel({ width: 667, height: 375 }), B = await tel({ width: 667, height: 375 });
  // wachtkamer
  await A.goto(url); await A.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 }); await A.tap('#onlineKnop'); await naam(A, 'Bob');
  const href = await A.getAttribute('#onlineApp', 'href'), link = decodeURIComponent(href).match(/https?:\/\/(?!wa\.me)\S+\?potje=[a-z0-9]{5}/)?.[0];
  ok(href.startsWith('https://wa.me/?text=') && link, 'WhatsApp-knop met de link naar dit potje'); ok(await A.isDisabled('#onlineStart'), 'alleen starten kan niet');
  await B.goto(link); await naam(B, 'Jan <b>'); ok(await tot(A, () => document.querySelectorAll('.plek:not(.leeg)').length === 2, 10000), 'Bob ziet Jan binnenkomen');
  await A.screenshot({ path: '/tmp/beleg-test/online-kamer.png' }); ok(!(await B.isVisible('#onlineStart')), 'alleen de maker kan starten');
  await A.tap('#onlineStart'); const speelt = () => { const g = window.__burenruzie; return g.spel && g.online.nr > 0 && !g.stand.nieuweStaat && g.spel.modus === 'online'; };
  ok(await tot(A, speelt, 30000) && await tot(B, speelt, 30000), 'potje start bij allebei');
  let a = await S(A), c = await S(B); ok(a.pos === c.pos && a.mijn !== c.mijn, 'zelfde stand, precies één is aan de beurt'); ok(a.namen === c.namen && await A.evaluate(() => window.__burenruzie.spel.teams.map(t => t.naam).join()) === 'Bob,Jan b', 'zonder eigen gezin: team heet naar de speler');
  const wie = async () => (await S(A)).mijn ? [A, B] : [B, A];
  // beurten: lopen, schieten, zelfde uitkomst
  for (let r = 0; r < 3; r++) {
    let [ik, ander] = await wie(); const nr = (await S(ik)).onr; await tot(ik, () => window.__burenruzie.spel.beurt.fase === 'actie', 20000);
    if (r === 0) { ok(!(await ander.isVisible('#kVuur')), 'wie niet aan de beurt is heeft geen knoppen');
      const x0 = (await S(ander)).x; await ik.evaluate(() => { const s = window.__burenruzie.spel, e = s.actief(), k = e.x < 1000 ? 'd' : 'a'; window.dispatchEvent(new KeyboardEvent('keydown', { key: k })); setTimeout(() => window.dispatchEvent(new KeyboardEvent('keyup', { key: k })), 1200); }); await wacht(2600);
      const i = await S(ik), n = await S(ander); ok(Math.abs(n.x - x0) > 15 && Math.abs(n.x - i.x) < 6, `ander ziet mij lopen (${x0.toFixed(0)} → ${n.x.toFixed(0)}, bij mij ${i.x.toFixed(0)})`); }
    // recht op het huis van de buren: bazooka die daar echt aankomt
    await ik.evaluate(() => { const s = window.__burenruzie.spel, e = s.actief(), d = s.eenheden.filter(u => u.team !== e.team && !u.dood)[0]; s.kiesWapen(s.heeft('luchtaanval') ? 'luchtaanval' : 'bazooka'); if (s.beurt.wapen === 'luchtaanval') { s.zetDoel(e.team ? 350 : 1650, 300); s.vuur({}); } else s.vuur({ hoek: e.team ? 2.2 : 0.9, kracht: 0.9 }); });
    ok(await tot(ander, () => { const s = window.__burenruzie.spel; return s.schoten.length || s.vliegers.length || s.beurt.fase !== 'actie'; }, 15000), `beurt ${nr}: ander ziet het schot`);
    ok(await tot(A, n => window.__burenruzie.online.nr > n && !window.__burenruzie.stand.nieuweStaat, 60000, nr) && await tot(B, n => window.__burenruzie.online.nr > n && !window.__burenruzie.stand.nieuweStaat, 60000, nr), 'beurt gaat bij allebei door');
    a = await S(A); c = await S(B); ok(a.hp === c.hp && a.pos === c.pos && a.w.join() === c.w.join() && a.mijn !== c.mijn && await A.evaluate(() => { const g = window.__burenruzie; return g.spel.actief().team === (g.online.speler(g.online.wie).plek % 2); }), `na de beurt precies gelijk (waarde ${a.w.join(' / ')})`);
  }
  ok(Math.min(...a.w) < 400000, 'er is schade aan een huis'); await A.screenshot({ path: '/tmp/beleg-test/online-spel.png' });
  // te laat
  const C = await tel({ width: 390, height: 664 }); await C.goto(link); await C.waitForSelector('#onlineNaamRij:not(.verborgen)', { timeout: 90000 }); await C.fill('#onlineNaam', 'Piet'); await C.tap('#onlineIn');
  ok(await tot(C, () => /al begonnen/.test(document.getElementById('onlineMelding').textContent), 15000), 'te laat: "al begonnen"'); await C.screenshot({ path: '/tmp/beleg-test/online-laat.png' }); await C.c.close();
  // korte storing bij wie aan de beurt is: gewoon verder, beurt niet opnieuw
  let [ik, ander] = await wie(); await tot(ik, () => window.__burenruzie.spel.beurt.fase === 'actie', 20000); const vast = await ik.evaluate(() => { const g = window.__burenruzie; g.merk = g.spel; window.__s = g.spel; g.online.ws.close(); return g.online.nr; });
  ok(await tot(ik, () => window.__burenruzie.online.verbonden(), 15000) && await ik.evaluate(n => window.__burenruzie.online.nr === n && window.__s === window.__burenruzie.spel, vast), 'korte storing: beurt loopt gewoon door');
  // herladen: weer in hetzelfde potje
  await ander.reload(); ok(await tot(ander, speelt, 90000), 'na herladen terug in het potje');
  // wie aan de beurt is verdwijnt: na 20 s doet de computer die beurt bij de ander
  [ik, ander] = await wie(); await ik.c.close(); ok(await tot(ander, () => window.__burenruzie.online.over && window.__burenruzie.online.mijnBeurt(), 45000), 'speler weg: computer neemt de beurt over');
  const n1 = (await S(ander)).onr; ok(await tot(ander, n => window.__burenruzie.online.nr > n, 90000, n1), 'en het potje gaat verder');
  ok(!fouten.length, 'geen fouten ' + fouten.slice(0, 3).join(' | '));
  await b.close(); console.log(fout ? fout + ' fout' : 'alles goed'); process.exit(fout ? 1 : 0);
})().catch(e => { console.log('AFGEBROKEN', e.message.split('\n')[0]); process.exit(1); });
