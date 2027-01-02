// Maakt tv.html, tv/spel.js en tv/stijl.css: hetzelfde spel voor de browser van een Samsung-tv uit 2019 (Chrome 63, trage processor).
// Draaien na tools/versie.mjs. Zelf niets in die drie bestanden aanpassen. De bron in src/ blijft zoals hij is: wat op de tv anders
// moet, wordt hier bij het bouwen vervangen. Verandert zo'n plek in src/, dan stopt de bouw met een melding.
import { readFileSync, writeFileSync } from 'node:fs'; import { createRequire } from 'node:module'; import { createHash } from 'node:crypto';
const { build, transform } = createRequire('/root/apps/bobvindt/package.json')('esbuild'), target = 'chrome63';
const PLEK = {
  'main.js': [
    ["from './beeld.js'", "from '../tv/beeld.js'"], ["from './geluid.js'", "from '../tv/geluid.js'"],
    ["const $ = (id) =>", "import { koppel as tvKoppel } from '../tv/bediening.js'; import { t as tl, taal, makers, wijzigingen } from '../tv/taal.js';\nimport { warm } from '../tv/warm.js';\nlet tv = null;\nconst $ = (id) =>"],
    // het beginscherm heeft geen spel op de achtergrond: dat rekent alleen maar mee
    [/async function startDemo\(\) \{\n[^\n]*\n[^\n]*\n/, "async function startDemo() {\n  demo = true; computer = null; spel = null; beeld.ontkoppel();\n"],
    ["  if (spel) {\n    const h = stand.herhaling;", "  if (!spel) { padStap(dt); return; }\n  if (spel) {\n    const h = stand.herhaling;"],
    ["function padLaag() {", "const padLaag = () => (tv && tv.laag()) || spelLaag();\nfunction spelLaag() {"],
    ["knoppen('#menu button:not(.verborgen)')", "knoppen('#menu button:not(.verborgen), #menu input')"],
    ["els: knoppen('#begin button:not(.verborgen)'), back: () => { }", "els: [...knoppen('#verder:not(.verborgen)'), ...knoppen('[data-niveau=\"2\"]'), ...knoppen('#begin button:not(.verborgen)')], back: () => tv.weg()"],
    ["stuk = Math.min(250, Math.max(6, performance.now() - t1))", "stuk = Math.min(16, Math.max(8, performance.now() - t1))"],
    [/\$\('menuKnop'\)\.addEventListener[^\n]*\n/, ''], [/\$\('menuGeluid'\)\.addEventListener[^\n]*\n/, ''],
    ["`${naamVanTeam(winnaar)} wint!` : 'Gelijkspel'", "`${naamVanTeam(winnaar)} ${taal() === 'en' ? 'win!' : 'wint!'}` : tl('Gelijkspel')"], ["? 'Verder' : 'Revanche'", "? tl('Verder') : tl('Revanche')"],
    ["const iemandVan = (team) => { const l = spel.levend(team);", "const iemandVan = (team) => { const l = spel ? spel.levend(team) : [];"],
    ['toonTekst(MAKERS)', 'toonTekst(makers(MAKERS))'], ["function wijzigingenHtml() { return ", "function wijzigingenHtml() { return wijzigingen(oudeWijzigingen()); }\nfunction oudeWijzigingen() { return "],
    ["  await startDemo(); requestAnimationFrame(lus);", "  tv = tvKoppel({ geluid, laag: padLaag, laagZonder: spelLaag, mijn: () => mensAanZet() && ['actie', 'terug', 'rijden', 'straal'].includes(spel.beurt.fase), spring: () => spel.spring(), doelNodig, wapens: () => wisselPaneel(), namen: () => { toonNamen(); toonGezinKnop(); if (spel) { werkHudBij(); beeld.huis; } } });\n  await startDemo(); await warm(beeld).catch(() => {}); geluid.start(); requestAnimationFrame(lus);"],
  ],
  'beeld.js': [
    ["from './huisbeeld.js'", "from '../tv/huis.js'"], ["import * as THREE", "import { Teken } from '../tv/teken.js'; import { Deeltjes as DeeltjesTv } from '../tv/deeltjes.js';\nimport * as THREE"],
    ['const hud = 64 * c.zicht / this.b * 0.5;', 'const hud = 64 * c.zicht / this.b * 0.5 + halfH * 0.26;'], // breed scherm: minder grond, meer lucht
    ['const RAND =', 'export const RAND ='], ['const laad =', 'export const laad ='], ['function ruisTextuur', 'export function ruisTextuur'], ['new THREE.WebGLRenderer({ antialias: true, alpha: true })', 'new Teken()'],
    ["new Deeltjes(this.scene, 700, rondje(), false, 30); this.gloed = new Deeltjes(this.scene, 500, rondje(), true, 31); this.gruisD = new Deeltjes(this.scene, 500, brokje(), false, 29)", "new DeeltjesTv(this.scene, 700, 'stof', false, 30); this.gloed = new DeeltjesTv(this.scene, 500, 'stof', true, 31); this.gruisD = new DeeltjesTv(this.scene, 500, 'brok', false, 29)"],
  ],
  'huisbeeld.js': [["export class HuisBeeld", "export { LAAG, BEWEEGT, TEX, MEUBELS };\nexport class HuisBeeld"]],
  'bouw.js': [["import { W, H,", "import { kijkSteun, hap as hapSnel } from '../tv/steun.js';\nimport { W, H,"], [/  kijkSteun\(\) \{\n[\s\S]*?\n  \}\n/, "  kijkSteun() { kijkSteun(this, HB, losMat); }\n"], [/  hap\(x, y, r, duw = 200\) \{\n[\s\S]*?\n  \}\n/, "  hap(x, y, r, duw = 200) { return hapSnel(this, HB, losMat, MAT, x, y, r, duw); }\n"]],
  // dezelfde uitkomst, zonder bij elk stapje van de kogel een functie aan te maken (de computer rekent honderden banen uit)
  'regels.js': [["lev.find(u => (u.id !== s.van || s.t > 0.3) && !(s.t < (w.los || 0)) && Math.abs(u.x - x) < 11 && y > u.y - 2 && y < u.y + LIJF)", "raakLijf(s, w, lev, x, y)"], ["export class Spel {", "function raakLijf(s, w, lev, x, y) { if (s.t < (w.los || 0)) return null; const vroeg = s.t <= 0.3; for (let i = 0; i < lev.length; i++) { const u = lev[i], dx = u.x - x; if (dx < 11 && dx > -11 && y > u.y - 2 && y < u.y + LIJF && !(vroeg && u.id === s.van)) return u; } return null; }\nexport class Spel {"]],
  'gamepad.js': [["    if (dir) {\n      if (focus", "    if (dir && L.scroll && dir[1]) { document.getElementById('tekstInhoud').scrollTop += dir[1] * innerHeight * 0.16; dir = null; }   // lange tekst: op en neer bladeren\n    if (dir) {\n      if (focus"], ["if (L.scroll && ry) L.scroll.scrollTop += ry * dt * 700;", "if (L.scroll && ry) document.getElementById('tekstInhoud').scrollTop += ry * dt * 900;"]],
  'geluid.js': [['const NAMEN =', 'export const NAMEN =']],
};
const ruil = { name: 'ruil', setup(b) { b.onLoad({ filter: /\/src\/(main|beeld|huisbeeld|geluid|gamepad|regels|bouw)\.js$/ }, ({ path }) => {
  const naam = path.split('/').pop(); let t = readFileSync(path, 'utf8');
  for (const [a, z] of PLEK[naam] || []) { const n = typeof a === 'string' ? t.split(a).length - 1 : (t.match(new RegExp(a.source, 'g')) || []).length; if (n !== 1) throw Error(`src/${naam} is veranderd (${n}x), pas tools/bouw-tv.mjs aan: ${String(a).slice(0, 90)}`); t = t.replace(a, () => z); }
  return { contents: t, loader: 'js' }; }); } };
const voor = (await transform(readFileSync('tv/voor.js', 'utf8'), { target, minify: true, format: 'iife' })).code;
await build({ plugins: [ruil], entryPoints: ['tv/begin.js'], outfile: 'tv/spel.js', bundle: true, minify: !process.argv.includes('--leesbaar'), format: 'iife', target, charset: 'utf8', legalComments: 'none', banner: { js: voor }, logLevel: 'error' });

// ---------- opmaak: telefoonmaten vervallen, elke maat groeit mee met het scherm (--u = schermhoogte / 540, zie tv/voor.js) ----------
let css = readFileSync('src/stijl.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
for (let i; (i = css.indexOf('@media')) >= 0;) { let d = 0, j = css.indexOf('{', i); do { if (css[j] === '{') d++; else if (css[j] === '}') d--; j++; } while (d); css = css.slice(0, i) + css.slice(j); }
css = css.split('\n').filter((l) => !/:has\(|container-type|cqw/.test(l)).join('\n');
css = css.replace(/(\.\.\/assets\/)/g, '../assets/').replace(/env\([^)]*\)/g, '0px').replace(/width: min\((\d+px), 100%\)/g, 'width: 100%; max-width: $1').replace(/width: min\(450px, calc\(100vw - 16px\)\)/, 'width: 560px').replace(/(?<![-\w])gap:/g, 'grid-gap:').replace(/aspect-ratio: 5 \/ 9;/g, '').replace(/backdrop-filter[^;}]*;?/g, '').replace(/-webkit-;/g, '') + readFileSync('tv/extra.css', 'utf8');
css = css.replace(/(?<![\w#.-])(-?\d*\.?\d+)px/g, (_, a) => +a ? `calc(${a} * var(--u))` : '0px');
css = (await transform(css, { loader: 'css', target, minify: true })).code;
for (const m of css.matchAll(/(?<![-\w])(env|max|min|clamp)\([^)]*\)|:is\(|:has\(|aspect-ratio|cqw|dvh/g)) throw Error('de tv kent dit niet in de opmaak: ' + m[0]);
writeFileSync('tv/stijl.css', css);

// ---------- pagina ----------
const v = createHash('sha1').update(readFileSync('tv/spel.js')).update(css).digest('hex').slice(0, 10); let h = readFileSync('index.html', 'utf8');
const wissel = (a, z) => { const n = typeof a === 'string' ? h.split(a).length - 1 : (h.match(a) || []).length; if (!n) throw Error('index.html is veranderd, pas tools/bouw-tv.mjs aan: ' + a); h = h.replace(a, () => z); };
wissel(/src\/stijl\.css\?v=[\w.-]+/, `tv/stijl.css?v=${v}`); wissel(/<!-- versie -->[\s\S]*?<!-- \/versie -->/, `<script src="tv/spel.js?v=${v}"></script>`); wissel(/<link rel="manifest"[^>]*>\n/, '');
wissel('<button id="onlineKnop" aria-label="Online met vrienden"></button>', '<button id="onlineKnop" class="verborgen"></button>'); // uitnodigen gaat via WhatsApp en de code moet je typen: dat kan niet op de tv
wissel('<button class="versie" id="versieKnop"></button>', '<button class="versie" id="versieKnop"></button>\n    <button id="tvBeginMenu" class="rond" aria-label="Menu"></button>');
wissel('<button class="knop" id="menuGeluid">Geluid uit</button>', '<label class="lontRegel"><span data-t="Muziek">Muziek</span><input type="range" id="volMuziek" min="0" max="10" step="1"></label>\n    <label class="lontRegel"><span data-t="Geluiden">Geluiden</span><input type="range" id="volEffect" min="0" max="10" step="1"></label>\n    <button class="knop" id="menuTaal">English</button>');
wissel('<button id="kVuur" aria-label="Vuur"><span class="laad"></span></button>', '<button id="tvSpring" class="rond" aria-label="Springen"></button><button id="tvMenu" class="rond" aria-label="Menu"></button><button id="kVuur" aria-label="Vuur"><span class="laad"></span></button>'); wissel('<div id="vuurKnoppen" class="verborgen">', '<div id="tvRij" class="verborgen"></div>\n<div id="vuurKnoppen" class="verborgen">');
for (const [a, z] of [['id="bijwerken">', 'Nieuwe versie · bijwerken'], ['id="menuVerder">', 'Verder'], ['id="menuNieuw">', 'Nieuw spel'], ['id="menuMakers">', 'Makers'], ['id="nogEens">', 'Revanche'], ['id="naarBegin">', 'Menu'], ['id="tekstDicht">', 'Sluiten'], ['id="gezinKlaar">', 'Klaar'], ['data-gezin="0">', 'Mijn team'], ['data-gezin="1">', 'De overkant']]) wissel(a + z, a.slice(0, -1) + ` data-t="${z}">` + z);
wissel('placeholder="Naam van het team"', 'data-ph="Naam van het team" placeholder="Naam van het team"'); wissel('<input type="checkbox" id="nietMeer"> Niet meer tonen', '<input type="checkbox" id="nietMeer"> <span data-t="Niet meer tonen">Niet meer tonen</span>');
writeFileSync('tv.html', h); console.log('tv-versie', v, Math.round(readFileSync('tv/spel.js').length / 1024) + ' kB');
