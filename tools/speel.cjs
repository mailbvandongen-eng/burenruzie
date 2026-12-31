// Speeltest in een echte browser (laptop + telefoon): node tools/speel.cjs [url] [uitmap]
const { chromium, devices } = require('/root/tools/pw/node_modules/playwright-core');
const url = process.argv[2] || 'http://127.0.0.1:8790/'; const uit = process.argv[3] || '/tmp/beleg-test';
let fout = 0, P = null; const ok = async (v, t) => { console.log((v ? 'goed ' : 'FOUT ') + t); if (!v) { fout++; if (P) console.log('   stand:', JSON.stringify(await S(P).catch(() => null))); } };
const S = p => p.evaluate(() => { const s = window.__burenruzie.spel, b = s.beurt, e = s.actief(); return { team: b.team, fase: b.fase, wapen: b.wapen, schoten: b.schoten, nr: s.beurtNr, x: e?.x, y: e?.y, kijk: e?.kijk, lont: b.lont, doel: b.doel, winnaar: s.winnaar, vliegt: !!e?.vliegt, aantal: s.schoten.length + s.vliegers.length }; });
const tot = async (p, f, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await p.evaluate(f)) return true; await p.waitForTimeout(100); } return false; };
const mensKlaar = p => tot(p, () => { const s = window.__burenruzie.spel; return s.beurt.team === 0 && s.beurt.fase === 'actie' && s.schoten.length === 0; }, 120000);
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  // ---- laptop ----
  { const ctx = await b.newContext({ viewport: { width: 1280, height: 760 } }); const p = await ctx.newPage(); P = p; const fouten = [];
    p.on('pageerror', e => fouten.push(e.message)); p.on('console', m => { if (m.type() === 'error') fouten.push(m.text()); });
    await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 60000 });
    await p.click('[data-niveau="1"]'); await ok(await mensKlaar(p), 'beurt begint vanzelf');
    await p.evaluate(() => { const g = window.__burenruzie.geluid, o = g.stem.bind(g); window.__stemmen = []; g.stem = (n, op) => { const r = o(n, op); if (r) window.__stemmen.push(Array.isArray(n) ? n.join('|') : n); return r; }; });
    let s = await S(p); const scr = async (x, y) => p.evaluate(([x, y]) => window.__burenruzie.beeld.naarScherm(x, y), [x, y]);
    // lopen: eerst naar het midden van het eiland (niet het water in), dan terug; kijkrichting volgt
    const muur = (r) => p.evaluate((r) => { const s = window.__burenruzie.spel, e = s.actief(); for (let dy = 8; dy < 28; dy += 3) if (s.m[Math.round(e.y + dy) * 1040 + Math.round(e.x + r * 4)]) return true; return false; }, r);
    const kant = s.x < 1000 ? 1 : -1, toets = r => r > 0 ? 'd' : 'ArrowLeft';
    // vasthouden tot het figuur echt loopt: op een trage testserver duurt het eerste beeld soms langer dan een seconde
    const loopTot = async (r, van, ver) => { await p.keyboard.down(toets(r)); const t0 = Date.now(); while (Date.now() - t0 < 10000 && Math.abs((await S(p)).x - van) <= ver) await p.waitForTimeout(100); await p.keyboard.up(toets(r)); return S(p); };
    let s2 = await loopTot(kant, s.x, 15);
    await ok((Math.abs(s2.x - s.x) > 15 || await muur(kant)) && s2.kijk === kant, `${toets(kant)} loopt naar het midden (${s.x.toFixed(0)}→${s2.x.toFixed(0)})`);
    await tot(p, () => !window.__burenruzie.spel.actief().vliegt, 8000); const vlak = await S(p);
    s = await loopTot(-kant, vlak.x, 10);
    await ok((Math.abs(s.x - vlak.x) > 10 || await muur(-kant)) && s.kijk === -kant, `${toets(-kant)} loopt terug en draait`);
    await tot(p, () => !window.__burenruzie.spel.actief().vliegt, 8000);
    await p.waitForTimeout(200); const xs = (await S(p)).x; await p.waitForTimeout(500); await ok(Math.abs((await S(p)).x - xs) < 1, 'staat stil na loslaten (geen vanzelf bewegen)');
    await p.keyboard.down(toets(kant)); await p.waitForTimeout(30); await p.keyboard.up(toets(kant));
    await p.keyboard.press('Space'); await p.waitForTimeout(150); s = await S(p); await ok(s.y > vlak.y - 50 && (await p.evaluate(() => window.__burenruzie.spel.actief().vy !== 0 || !window.__burenruzie.spel.actief().opGrond)), 'spatie springt');
    await p.waitForTimeout(1200);
    // muis rechts van figuur → kijkt rechts, vizier zichtbaar
    await tot(p, () => !window.__burenruzie.spel.actief().vliegt, 8000); s = await S(p); let pt = await scr(s.x + 200, s.y + 120); await p.mouse.move(pt.x, pt.y); await p.waitForTimeout(200);
    await ok((await S(p)).kijk === 1, 'muis rechts: figuur draait mee');
    await ok(await p.evaluate(() => window.__burenruzie.beeld.vizier?.g.visible), 'vizier zichtbaar');
    await p.screenshot({ path: `${uit}/w1-richten.png` });
    // laden en schieten met linkermuisknop
    await p.mouse.down(); await tot(p, () => window.__burenruzie.stand.kracht > 0.1, 5000); const kr = await p.evaluate(() => window.__burenruzie.stand.kracht); await p.screenshot({ path: `${uit}/w2-laden.png` }); await p.mouse.up();
    await ok(kr > 0.1 && kr <= 1, `kracht laadt op (${kr.toFixed(2)})`);
    await ok(await tot(p, () => window.__burenruzie.spel.beurt.fase !== 'actie', 2000), 'loslaten schiet');
    await p.waitForTimeout(500); await p.screenshot({ path: `${uit}/w3-vlucht.png` });
    await ok(await tot(p, () => window.__burenruzie.spel.beurt.team === 1, 25000), 'daarna is de computer');
    await ok(await tot(p, () => window.__burenruzie.stand.aiRicht || window.__burenruzie.spel.vliegers.length || window.__burenruzie.spel.beurt.team === 0, 40000), 'computer richt zichtbaar (of roept een luchtaanval)');
    await p.screenshot({ path: `${uit}/w4-computer.png` });
    await ok(await mensKlaar(p), 'beurt komt terug');
    // wapenmenu met rechtermuisknop, cobra met lont 2
    await p.mouse.click(640, 300, { button: 'right' }); await ok(await p.isVisible('#wapenPaneel'), 'rechtermuisknop opent wapenmenu');
    await p.screenshot({ path: `${uit}/w5-wapens.png` });
    await p.click('[data-wapen="cobra"]'); await p.click('[data-lont="2"]'); s = await S(p); await ok(s.wapen === 'cobra' && s.lont === 2, 'cobra met lont 2');
    await p.keyboard.press('4'); await ok((await S(p)).lont === 4, 'toets 4 zet lont');
    s = await S(p); if (s.x === undefined || s.fase !== 'actie') console.log('   (beurt al voorbij, cobra overgeslagen)', JSON.stringify(s)); else {
    pt = await scr(s.x - 150, s.y + 150); if (!(Math.abs(pt.x) < 5000 && Math.abs(pt.y) < 5000)) console.log("   PT", JSON.stringify(s), JSON.stringify(pt), JSON.stringify(await p.evaluate(() => { const c = window.__burenruzie.beeld.camera; return [c.left, c.right, c.top, c.bottom, window.__burenruzie.beeld.cam]; }))); await p.mouse.move(pt.x, pt.y); await p.mouse.down(); await tot(p, () => window.__burenruzie.stand.kracht > 0.1, 5000); await p.mouse.up();
    await ok(await tot(p, () => window.__burenruzie.spel.schoten.some(k => k.wapen === 'cobra') || window.__burenruzie.spel.beurt.fase !== 'actie', 5000), 'cobra gegooid'); }
    await p.keyboard.down('d'); await p.waitForTimeout(400); await p.keyboard.up('d');
    // vuurpijl uit de hand: één druk en hij gaat, zonder kracht laden; daarna de bol
    await ok(await mensKlaar(p), 'weer aan de beurt'); await p.keyboard.press('Escape');
    await p.evaluate(() => { const g = window.__burenruzie; window.__k = []; g.spel.op('ontploffing', d => window.__k.push(d.wapen)); g.spel.kiesWapen('vuurpijl'); g.stand.richtHoek = 0.15; });
    await p.keyboard.press('Enter'); await ok(await tot(p, () => window.__burenruzie.spel.beurt.fase !== 'actie', 5000), 'vuurpijl gaat meteen af'); await p.screenshot({ path: `${uit}/w6-vuurpijl.png` });
    await ok(await tot(p, () => window.__k.includes('vuurpijl') && window.__k.includes('bol') && window.__k.includes('bolster'), 45000), 'inslag, dan de bol die uiteenspat: ' + await p.evaluate(() => [...new Set(window.__k)].join()));
    // Romeinse kaars: tijdens het schieten bijsturen
    await ok(await mensKlaar(p), 'weer aan de beurt'); await p.evaluate(() => { const g = window.__burenruzie; window.__h = []; g.spel.op('salvo', () => window.__h.push(g.spel.beurt.straal?.hoek)); g.spel.kiesWapen('kaars'); g.stand.richtHoek = 0.1; });
    await p.keyboard.press('Enter'); await tot(p, () => window.__h.length > 1, 8000); await p.keyboard.down('w'); await tot(p, () => window.__h.length >= 9, 20000); await p.keyboard.up('w');
    const hk = await p.evaluate(() => window.__h.filter(x => x !== undefined).map(h => Math.abs(Math.sin(h)))); await ok(Math.max(...hk) > hk[0] + 0.15, `kaars: bijgestuurd tijdens het schieten (${hk[0]?.toFixed(2)} → ${Math.max(...hk).toFixed(2)})`);
    // helikopter
    await ok(await mensKlaar(p), 'weer aan de beurt');
    await p.evaluate(() => { const s = window.__burenruzie.spel; s.heeftVoor = () => true; s.kiesWapen('drone'); s.beurt.wapen = 'drone'; }); await p.keyboard.press('Enter'); await p.keyboard.up('Enter');
    await p.evaluate(() => window.__burenruzie.spel.op('neergestort', d => console.log('NEERGESTORT', JSON.stringify(d))));
    p.on('console', m => { if (m.text().startsWith('NEERGESTORT')) console.log('   ' + m.text()); });
    await ok(await tot(p, () => window.__burenruzie.spel.beurt.fase === 'rijden', 2000), 'drone in de lucht');
    s = await S(p); const naarMidden = s.x < 1000 ? 'd' : 'a', mr = s.x < 1000 ? 1 : -1; await p.keyboard.down('w'); await p.waitForTimeout(900); await p.keyboard.down(naarMidden); await p.waitForTimeout(1200); await p.keyboard.up('w'); await p.keyboard.up(naarMidden);
    let h = await p.evaluate(() => { const v = window.__burenruzie.spel.vliegers[0]; return v && { x: v.x, y: v.y, draai: v.draai }; });
    await ok(h && (h.x - s.x) * mr > 0 && h.draai * mr > 0, 'heli stijgt en vliegt naar het midden, neus vooruit'); await p.screenshot({ path: `${uit}/w7-heli.png` });
    await p.keyboard.press('Space'); await ok(await tot(p, () => window.__burenruzie.spel.schoten.length > 0, 1500), 'spatie laat bom vallen');
    // paar beurten doorspelen met bazooka richting dichtstbijzijnde vijand
    for (let i = 0; i < 4; i++) {
      if (!(await mensKlaar(p))) break; if (await p.evaluate(() => window.__burenruzie.spel.winnaar !== null)) break;
      await p.evaluate(() => window.__burenruzie.spel.kiesWapen('cobra'));
      const d = await p.evaluate(() => { const s = window.__burenruzie.spel, e = s.actief(); const v = s.levend(1).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; return { e, v }; });
      pt = await scr(d.v.x, d.v.y + Math.abs(d.v.x - d.e.x) * 0.5); await p.mouse.move(pt.x, pt.y); await p.mouse.down(); await p.waitForTimeout(800); await p.mouse.up();
      await p.waitForTimeout(500);
    }
    const st = await p.evaluate(() => ({ geladen: Object.keys(window.__burenruzie.geluid.buf).filter(k => k.startsWith('stem:')).length, gezegd: window.__stemmen }));
    await ok(st.geladen === 49, `alle stemmen geladen (${st.geladen})`); await ok(st.gezegd.length >= 3, `stemmen klinken tijdens het spelen (${st.gezegd.length}: ${st.gezegd.slice(0, 6).join(', ')})`);
    await ok(!fouten.length, 'geen fouten in de console ' + fouten.slice(0, 3).join(' | '));
    console.log('laptop klaar', JSON.stringify(await S(p)));
    await ctx.close(); }
  // ---- telefoon ----
  for (const [naam, dev, kleur] of [['staand', devices['iPhone 13'], 'light'], ['liggend', devices['iPhone 13 landscape'], 'dark']]) {
    const ctx = await b.newContext({ ...dev, colorScheme: kleur }); const p = await ctx.newPage(); P = p; const fouten = [];
    p.on('pageerror', e => fouten.push(e.message));
    await p.goto(url); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 60000 }); await p.screenshot({ path: `${uit}/t-${naam}-begin.png` });
    await p.tap('[data-niveau="2"]'); await ok(await mensKlaar(p), naam + ': beurt begint');
    for (const id of ['kLinks', 'kRechts', 'kSpring', 'kVuur', 'kWapen']) { const bb = await p.locator('#' + id).boundingBox(); await ok(bb && bb.width >= 44 && bb.height >= 44, `${naam}: ${id} ≥44px (${bb && bb.width.toFixed(0)})`); }
    let s = await S(p); const kb = await p.locator('#kRechts').boundingBox();
    await p.dispatchEvent('#kRechts', 'pointerdown', { pointerId: 5, pointerType: 'touch', isPrimary: true, clientX: kb.x + 20, clientY: kb.y + 20 }); await p.evaluate(x => { window.__x0 = x; }, s.x); await tot(p, () => { const q = window.__burenruzie.spel, e = q.actief(); return e.x > window.__x0 + 12 || q.vastF(e.x + 3, e.y + 10) || q.vastF(e.x + 3, e.y + 20); }, 8000);
    await p.dispatchEvent('#kRechts', 'pointerup', { pointerId: 5, pointerType: 'touch' }); let s2 = await S(p);
    const muurR = await p.evaluate(() => { const s = window.__burenruzie.spel, e = s.actief(); for (let dy = 8; dy < 28; dy += 3) if (s.m[Math.round(e.y + dy) * 1040 + Math.round(e.x + 4)]) return true; return false; });
    await ok((s2.x > s.x + 10 || muurR) && s2.kijk === 1, naam + ': knop ▶ loopt rechts (of staat tegen een wand)'); await tot(p, () => !window.__burenruzie.spel.actief().vliegt, 8000); s2 = await S(p);
    const rk = await p.locator('#kRicht').boundingBox(), rx = rk.x + rk.width / 2, ry = rk.y + rk.height / 2;
    for (const [t, x, y] of [['pointerdown', rx - 20, ry - 5], ['pointermove', rx - 30, ry - 14], ['pointerup', rx - 30, ry - 14]]) await p.dispatchEvent('#kRicht', t, { pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y, button: 0 });
    await ok((await S(p)).kijk === -1, naam + ': richtknop naar links draait het figuur');
    await p.dispatchEvent('#kVuur', 'pointerdown', { pointerId: 9, pointerType: 'touch', isPrimary: true }); await p.waitForTimeout(700); await p.screenshot({ path: `${uit}/t-${naam}-laden.png` });
    await p.dispatchEvent('#kVuur', 'pointerup', { pointerId: 9, pointerType: 'touch' });
    await ok(await tot(p, () => window.__burenruzie.spel.beurt.fase !== 'actie', 2500), naam + ': vuurknop schiet');
    await p.waitForTimeout(700); await p.screenshot({ path: `${uit}/t-${naam}-vlucht.png` });
    await ok(await mensKlaar(p), naam + ': beurt komt terug na computer');
    // knijpen (regressie Bob 20-12): zoom verandert, blijft staan, figuur draait niet mee; blijft na herladen
    await ok(await mensKlaar(p), naam + ': weer aan de beurt voor knijpen');
    const kijk0 = (await S(p)).kijk, z0 = await p.evaluate(() => window.__burenruzie.beeld.cam.doelZicht), m = { x: (dev.viewport.width) / 2, y: dev.viewport.height / 2 };
    const pd = (id, x, y, t) => p.dispatchEvent('canvas', t, { pointerId: id, pointerType: 'touch', isPrimary: id === 21, clientX: x, clientY: y, button: 0 });
    await pd(21, m.x - (kijk0 > 0 ? -40 : 40), m.y, 'pointerdown'); await p.waitForTimeout(20); await pd(22, m.x + (kijk0 > 0 ? 40 : -40), m.y, 'pointerdown');
    for (let i = 1; i <= 6; i++) { await pd(21, m.x - 40 - i * 15, m.y, 'pointermove'); await pd(22, m.x + 40 + i * 15, m.y, 'pointermove'); }
    await pd(21, m.x - 130, m.y, 'pointerup'); await pd(22, m.x + 130, m.y, 'pointerup');
    const z1 = await p.evaluate(() => window.__burenruzie.beeld.cam.doelZicht);
    await ok(z1 < z0 * 0.9, `${naam}: knijpen zoomt in (${z0.toFixed(0)} → ${z1.toFixed(0)})`);
    await ok((await S(p)).kijk === kijk0, naam + ': figuur draait niet mee bij knijpen');
    await p.waitForTimeout(4000); const z2 = await p.evaluate(() => window.__burenruzie.beeld.cam.doelZicht);
    await ok(Math.abs(z2 - z1) < 2, `${naam}: zoom blijft staan (${z2.toFixed(0)})`);
    await p.reload(); await p.waitForSelector('#beginKnoppen:not(.verborgen)', { timeout: 90000 });
    await p.tap('#verder').catch(() => p.tap('[data-niveau="2"]')); await mensKlaar(p); await p.waitForTimeout(1500);
    const z3 = await p.evaluate(() => window.__burenruzie.beeld.cam.doelZicht);
    await ok(Math.abs(z3 - z1) < 3, `${naam}: zoom bewaard na herladen (${z3.toFixed(0)})`);
    await p.tap('#kWapen'); await ok(await p.isVisible('#wapenPaneel'), naam + ': wapenknop opent menu'); await p.screenshot({ path: `${uit}/t-${naam}-wapens.png` });
    await ok(!fouten.length, naam + ': geen fouten ' + fouten.slice(0, 3).join(' | '));
    await ctx.close();
  }
  await b.close(); console.log(fout ? fout + ' fout' : 'alles goed'); process.exit(fout ? 1 : 0);
})();
