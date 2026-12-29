// Eigen gezinnen en de korte code: samenstellen, bewaren, meedoen met een geplakt WhatsApp-bericht, van kant wisselen. node tools/gezin.cjs [url]
// Lokaal eerst de onlineserver op 8842 (zie README). Plaatjes in /tmp/gz_*.png
const { chromium } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/'; let fout = 0; const ok = (v, t) => { console.log((v ? 'goed ' : 'FOUT ') + t); if (!v) fout++; };
const wacht = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-background-timer-throttling'] });
  const fouten = [], tel = async (w, h, donker) => { const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, colorScheme: donker ? 'dark' : 'light' }), p = await c.newPage(); p.on('pageerror', e => fouten.push(e.message)); p.on('console', m => { if (m.type() === 'error') fouten.push(m.text()); }); await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 }); return p; };
  const tot = async (p, f, ms = 20000, a) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(f, a)) return true; } catch { } await wacht(150); } return false; };
  const past = (p, id) => p.evaluate(id => { const k = document.querySelector(id + ' .beginKaart'), u = [...k.querySelectorAll('button, input, a')].filter(e => e.offsetParent).filter(e => { const r = e.getBoundingClientRect(); return r.width < 43.5 || r.height < 43.5 && e.className !== 'versie' || r.left < 0 || r.right > innerWidth; }).map(e => (e.id || e.className) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)); return { u, schuift: k.scrollHeight - k.clientHeight }; }, id);
  const A = await tel(956, 440), B = await tel(440, 956, true);
  await A.screenshot({ path: '/tmp/gz_begin.png' }); console.log('begin', JSON.stringify(await past(A, '#begin')), JSON.stringify(await past(B, '#begin')));
  // samenstellen
  const maak = async (p, gezin, namen, fig) => { await p.tap('#gezinKnop'); await p.fill('#gezinNaam', gezin); for (let i = 0; i < 4; i++) { await p.tap(`.gezinslid:nth-child(${i + 1}) .lidPortret`); await p.tap(`[data-fig="${fig[i]}"]`); if (namen[i]) await p.fill(`.gezinslid:nth-child(${i + 1}) input`, namen[i]); } };
  await maak(A, 'De Vries', ['Opa Bob', 'Oma Riet', 'Zoë 🔥', ''], ['male2', 'female2', 'female3', 'male4']); await wacht(400);
  console.log('gezin liggend', JSON.stringify(await past(A, '#gezin'))); await A.screenshot({ path: '/tmp/gz_editor_l.png' });
  ok(await A.inputValue('.gezinslid:nth-child(4) input') === 'Kees', 'niet ingevulde naam volgt de figuur'); await A.tap('#gezinKlaar');
  await maak(B, 'Familie Flodder', ['Ma <b>', 'Kees jr', 'Bul', 'Wim'], ['female4', 'male1', 'male3', 'male3']); await wacht(400);
  const pb = await past(B, '#gezin'); console.log('gezin staand', JSON.stringify(pb)); await B.screenshot({ path: '/tmp/gz_editor_s.png' }); await B.tap('#gezinKlaar'); ok(!pb.u.length, 'knoppen groot genoeg');
  await B.reload(); await B.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 }); await B.tap('#gezinKnop'); ok(await B.inputValue('.gezinslid:nth-child(3) input') === 'Bul', 'gezin blijft bewaard na herladen'); ok(await B.inputValue('#gezinNaam') === 'Familie Flodde', 'gezinsnaam maximaal 14 tekens'); await B.tap('#gezinKlaar');
  // code
  await A.tap('#onlineKnop'); await A.screenshot({ path: '/tmp/gz_online_l.png' }); await A.fill('#onlineNaam', 'Bob'); await A.tap('#onlineIn'); await A.waitForSelector('#onlineKamer:not(.verborgen)', { timeout: 20000 });
  const bericht = decodeURIComponent((await A.getAttribute('#onlineApp', 'href')).split('text=')[1]), code = (bericht.match(/Code: ([A-Z0-9]{5})\n/) || [])[1]; console.log('   bericht:', JSON.stringify(bericht)); ok(code && await A.innerText('#onlineCodeGroot') === code, 'code staat groot in beeld en in het WhatsApp-bericht');
  await B.tap('#onlineKnop'); await B.fill('#onlineNaam', 'Jan'); await B.screenshot({ path: '/tmp/gz_online_s.png' });
  await B.fill('#onlineCode', 'zz'); await B.tap('#onlineMee'); ok(await tot(B, () => /klopt niet/.test(document.getElementById('onlineMelding').textContent)), 'halve code: duidelijke melding');
  await B.fill('#onlineCode', 'zzzzz'); await B.tap('#onlineMee'); ok(await tot(B, () => /niet \(meer\) bekend/.test(document.getElementById('onlineMelding').textContent)), 'onbekende code: duidelijke melding, opnieuw proberen kan'); ok(await B.isVisible('#onlineCode'), 'codeveld blijft staan');
  await B.fill('#onlineCode', bericht); await B.tap('#onlineMee'); ok(await tot(A, () => document.querySelectorAll('.plek:not(.leeg)').length === 2), 'meedoen met heel geplakt bericht'); await wacht(500);
  console.log('kamer liggend', JSON.stringify(await past(A, '#online'))); await A.screenshot({ path: '/tmp/gz_kamer_l.png' }); await B.screenshot({ path: '/tmp/gz_kamer_s.png' });
  // kant kiezen: B gaat naar Blauw (plek 2), dan kan niet gestart worden; A naar Rood
  await B.tap('#onlinePlekken > :nth-child(3)'); ok(await tot(A, () => document.getElementById('onlineStart').disabled), 'allebei Blauw: starten kan niet'); await A.tap('#onlinePlekken > :nth-child(2)'); ok(await tot(A, () => !document.getElementById('onlineStart').disabled), 'kant gewisseld: starten kan weer');
  await A.tap('#onlineStart'); const speelt = () => { const g = window.__burenruzie; return g.online.nr > 0 && !g.stand.nieuweStaat && g.spel.modus === 'online'; }; ok(await tot(A, speelt, 40000) && await tot(B, speelt, 40000), 'potje start');
  const S = p => p.evaluate(() => { const s = window.__burenruzie.spel; return JSON.stringify([s.teams.map(t => t.naam), s.eenheden.map(e => [e.team, e.naam, e.fig]), [0, 1].map(t => document.querySelector(`#team${t} .teamNaam`).textContent)]); });
  const a = await S(A), c = await S(B); ok(a === c && a.includes('"Opa Bob","male2"') && a.includes('Zoë 🔥') && a.includes('"Bul","male3"') && a.includes('Ma b'), 'allebei dezelfde eigen gezinnen in het spel'); console.log('   ' + a);
  ok(JSON.parse(a)[1].filter(e => e[1] === 'Opa Bob')[0][0] === 1, 'gezin van Bob staat aan de gekozen kant'); await wacht(2500); await A.screenshot({ path: '/tmp/gz_spel_l.png' });
  // namen leesbaar en niet over elkaar, ook helemaal uitgezoomd met iedereen op een kluitje
  const lees = await A.evaluate(async () => { const g = window.__burenruzie, b = g.beeld, uit = []; for (const z of [400, 900, 2000]) { b.cam.zicht = z; g.spel.eenheden.forEach((e, i) => { e._x = e.x; e.x = 700 + i * 12; }); for (const f of b.figuren.values()) f.labelY = undefined; b.zetNamen(); const l = [...b.figuren.values()].filter(f => f.label.visible).map(f => ({ x: f.e.x, y: f.e.y + f.labelY, b: f.naamB * f.label.scale.x, h: 17 * f.label.scale.x })); uit.push([Math.round(7.5 * l[0].h / 17 * b.b / z), l.some((p, i) => l.some((q, j) => j > i && Math.abs(p.x - q.x) < (p.b + q.b) / 2 - 0.1 && Math.abs(p.y - q.y) < p.h * 0.95))]); g.spel.eenheden.forEach(e => { e.x = e._x; delete e._x; }); } return uit; });
  ok(lees.every(([pt, bots]) => pt >= 15 && !bots), 'namen minstens 15 punten en nooit over elkaar ' + JSON.stringify(lees));
  // twee spelers in één team: om en om, elk uit zijn eigen gezin (zelfde verdeling als vanWie op de server)
  const drie = await A.evaluate(() => { const o = window.__burenruzie.online, oud = o.spelers, g = n => ({ naam: '', leden: [1, 2, 3, 4].map(i => ({ fig: 'male1', naam: n + i })) }); o.spelers = [{ id: 1, naam: 'A', plek: 0, er: true, gezin: g('a') }, { id: 2, naam: 'B', plek: 1, er: true, gezin: null }, { id: 3, naam: 'C', plek: 2, er: true, gezin: g('c') }]; const r = o.gezinnen(); o.spelers = oud; return [r[0].naam, r[0].leden.map(l => l.naam).join(), r[1].naam]; });
  ok(drie.join('|') === 'A + C|a1,c1,a2,c2|B', 'drie spelers: gezinnen om en om verdeeld (' + drie.join('|') + ')');
  await A.tap('#menuKnop'); await A.tap('#menuNieuw'); await wacht(500);
  // tegen de computer en samen op één telefoon: ook eigen gezinnen
  await A.tap('#samen'); await wacht(1500); ok(JSON.parse(await S(A))[1][0][1] === 'Opa Bob', 'samen op één telefoon: eigen gezin'); 
  ok(!fouten.length, 'geen fouten ' + fouten.slice(0, 3).join(' | ')); await b.close(); console.log(fout ? 'FOUT' : 'alles goed'); process.exit(fout ? 1 : 0);
})().catch(e => { console.log('AFGEBROKEN', e.message.split('\n').slice(0, 3).join(' ')); process.exit(1); });
