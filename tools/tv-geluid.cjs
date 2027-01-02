// Zet het geluid voor de tv uitgepakt klaar (22 kHz, mono, 16 bit): tv/geluid/effecten.pcm + inhoud.json, en muziek.pcm.
// Opnieuw draaien na een wijziging aan assets/geluid: node tools/tv-geluid.cjs
const { chromium } = require('/root/tools/pw/node_modules/playwright-core'), fs = require('fs'), path = require('path'), crypto = require('crypto'), W = path.join(__dirname, '..'), A = path.join(W, 'assets/geluid'), N = path.join(W, 'tv/geluid');
(async () => {
  const src = fs.readFileSync(path.join(W, 'src/geluid.js'), 'utf8'), lijst = (n) => eval(src.match(new RegExp(`const ${n} = (\\[[^\\]]*\\])`))[1]);
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] }), p = await b.newPage(); fs.mkdirSync(N, { recursive: true });
  const pak = async (f) => Buffer.from(await p.evaluate(async (d) => { const c = new OfflineAudioContext(1, 1, 22050), a = await c.decodeAudioData(Uint8Array.from(atob(d), (q) => q.charCodeAt(0)).buffer), K = Array.from({ length: a.numberOfChannels }, (_, i) => a.getChannelData(i)), u = new Int16Array(a.length); for (let i = 0; i < u.length; i++) { let s = 0; for (const k of K) s += k[i]; u[i] = Math.max(-1, Math.min(1, s / K.length)) * 32767; }
    return new Promise((g) => { const r = new FileReader(); r.onload = () => g(r.result.split(',')[1]); r.readAsDataURL(new Blob([u])); }); }, fs.readFileSync(f).toString('base64')), 'base64');
  const uit = [], inhoud = []; let n = 0; for (const [naam, f] of [...lijst('NAMEN').map((x) => [x, `${A}/${x}.mp3`]), ...lijst('STEMMEN').map((x) => ['stem:' + x, `${A}/stem/${x}.mp3`])]) { if (!fs.existsSync(f)) { console.log('ontbreekt', f); continue; } const d = await pak(f); uit.push(d); inhoud.push([naam, n, n + d.length / 2]); n += d.length / 2; }
  const e = Buffer.concat(uit); fs.writeFileSync(N + '/effecten.pcm', e); const m = await pak(process.argv[2] || '/root/data/burenruzie-bron/muziek/scheming-weasel-faster.mp3'); fs.writeFileSync(N + '/muziek.pcm', m);
  fs.writeFileSync(N + '/inhoud.json', JSON.stringify({ code: crypto.createHash('sha1').update(e).update(m).digest('hex').slice(0, 8), effecten: inhoud })); await b.close(); console.log('effecten', (e.length / 1e6).toFixed(1), 'MB, muziek', (m.length / 1e6).toFixed(1), 'MB');
})();
