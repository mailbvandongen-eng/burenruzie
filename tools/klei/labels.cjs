const { chromium } = require('/root/tools/pw/node_modules/playwright-core');
const F = n => `@font-face{font-family:${n};src:url(file:///root/data/burenruzie-bron/me/font/${n}-Regular.ttf)}`;
const css = ['Bungee', 'TitanOne', 'Chango', 'PermanentMarker', 'BowlbyOne', 'RammettoOne'].map(F).join('') + `*{margin:0;box-sizing:border-box}body{background:transparent}#x{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.zon{position:absolute;inset:-60%;background:repeating-conic-gradient(var(--a) 0 9deg,var(--b) 9deg 18deg)} .r{position:relative} .dik{paint-order:stroke fill;-webkit-text-stroke:var(--d,16px) var(--k,#2a1420)} .band{position:absolute;left:0;right:0;padding:10px 0}`;
const ster = (n, s, kl) => { let p = ''; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, r = i % 2 ? .72 : 1; p += `${50 + 50 * r * Math.sin(a)}% ${50 - 50 * r * Math.cos(a)}%,`; } return `clip-path:polygon(${p.slice(0, -1)});background:${kl};width:${s}px;height:${s}px;display:flex;align-items:center;justify-content:center`; };
const L = {
  krat: [600, 270, `<div style="font:70px Bungee;color:#ffd23c">OMA'S OUD EN<br>NIEUW</div>`],
  politie: [680, 220, `<div style="font:150px Bungee;color:#24407c;letter-spacing:4px">POLITIE</div>`],
  me: [600, 250, `<div style="font:210px/1 Bungee;color:#f4f7fb;letter-spacing:16px">ME</div>`],
  sisser: [700, 700, `<div class="zon" style="--a:#7fd0c0;--b:#a9e4d6"></div><div class="r dik" style="font:132px TitanOne;color:#fff;transform:rotate(-5deg);--k:#0f5a58;--d:26px">SISSER</div><div class="r" style="font:96px Bungee;color:#0f5a58;margin-top:18px">makkelijk</div>`],
  knaller: [800, 800, `<div class="zon" style="--a:#ffc526;--b:#ff9b1f"></div><div class="r dik" style="font:140px TitanOne;color:#fff3c4;transform:rotate(-4deg);--k:#b32014;--d:30px">KNALLER</div><div class="r" style="font:128px Bungee;color:#7c1610;margin-top:14px">normaal</div>`],
  illegaal: [900, 900, `<div class="zon" style="--a:#c81d24;--b:#8f1018"></div><div class="r" style="font:46px Bungee;color:#ffd23c">NIET VOOR BINNEN</div><div class="r dik" style="font:146px TitanOne;color:#ffd23c;transform:rotate(-7deg);--k:#25070b;--d:34px;margin:20px 0">ILLEGAAL</div><div class="r" style="font:130px Bungee;color:#fff">moeilijk</div>`],
  dubbel: [1000, 420, `<div class="zon" style="--a:#3f6fd1;--b:#2c55ab"></div><div class="r dik" style="font:112px TitanOne;color:#fff;--k:#101d46;--d:26px">DUBBELKNAL</div><div class="r" style="font:66px Bungee;color:#ffd23c;margin-top:8px">samen op 1 telefoon</div>`],
  lucifer: [900, 420, `<div style="position:absolute;inset:0;background:#e2b53c"></div><div style="position:absolute;inset:22px;border:12px solid #b3261c;border-radius:16px"></div><div class="r" style="font:150px/1 TitanOne;color:#b3261c">VERDER</div><div class="r" style="font:92px/1 Bungee;color:#3c1b12">spelen</div>`],
  briefje: [640, 760, `<div style="position:absolute;inset:0;background:#fbf3d9"></div><div style="position:absolute;inset:0;background:repeating-linear-gradient(transparent 0 78px,#bcd3e8 78px 82px)"></div><div class="r" style="font:88px/1.02 PermanentMarker;color:#233a80;transform:rotate(-4deg)"><span style="font-size:124px">Kom<br>matten!</span></div><div class="r" style="font:76px/1 PermanentMarker;color:#233a80;margin-top:22px">online met<br>vrienden</div>`],
  naam: [900, 420, `<div style="position:absolute;inset:0;background:#f6f3e6;border-radius:60px"></div><div style="position:absolute;inset:20px;border:9px solid #1d3f73;border-radius:46px"></div><div class="r" style="font:136px TitanOne;color:#1d3f73">&nbsp;</div><div class="r" style="font:84px Bungee;color:#1d3f73;margin-top:6px">mijn team</div>`],
  bord: [1500, 520, `<div class="r" style="font:236px/.86 RammettoOne;color:#fdf6e4;transform:rotate(-3deg)">BUREN<br>RUZIE</div>`],
  h_team: [520, 200, `<div class="r" style="font:84px TitanOne;color:#1d3f73;white-space:nowrap">Team &amp; co</div>`],
  h_me: [520, 200, `<div class="r" style="font:120px/1 Bungee;color:#1d3f73">ME</div>`],
  h_82: [300, 200, `<div class="r" style="font:150px/1 TitanOne;color:#c4241c">82</div>`],
  h_64: [300, 200, `<div class="r" style="font:150px/1 TitanOne;color:#c4241c">64</div>`],
  h_28: [300, 300, `<div class="r" style="font:170px/1 TitanOne;color:#2a1420">28</div>`],
  t_naam: [420, 170, `<div class="r" style="font:130px/1 PermanentMarker;color:#1c2a5a">Team</div>`],
  t_dax: [420, 170, `<div class="r" style="font:130px/1 PermanentMarker;color:#1c2a5a">DAX</div>`],
  oliebol: [600, 280, `<div class="r" style="font:92px/1 TitanOne;color:#c4241c">OLIE<br>BOLLEN</div>`],
  me_kop: [1000, 250, `<div class="r" style="font:150px PermanentMarker;color:#fdf6e4;transform:rotate(-2deg)">tegen de ME</div>`],
};
(async () => { const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] }); const p = await b.newPage(); require('fs').writeFileSync('/tmp/lab.html', ''); await p.goto('file:///tmp/lab.html');
  for (const [n, [w, h, html]] of Object.entries(L)) { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<style>${css}#x{width:${w}px;height:${h}px}</style><div id="x">${html}</div>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150); await p.screenshot({ path: `/root/data/burenruzie-bron/me/tex/${n}.png`, omitBackground: true }); } await b.close(); })();
