// Etiketten van het beginscherm voor de tv, Nederlands en Engels (tex_nl, tex_en): node labels_tv.cjs, daarna start_tv.sh
const fs = require('fs'), B = '/root/data/burenruzie-bron/me/'; let t = fs.readFileSync(B + 'labels.cjs', 'utf8');
const ruil = (a, z) => { if (!t.includes(a)) throw Error('etiket niet gevonden: ' + a); t = t.split(a).join(z); };
const taal = process.argv[2];
ruil('/root/data/burenruzie-bron/me/tex/', `/root/data/burenruzie-bron/me/tex_${taal}/`);
ruil('/tmp/lab.html', `/tmp/lab_${taal}.html`);
if (taal === 'nl') ruil('samen op 1 telefoon', 'samen spelen');
else for (const [a, z] of [['SISSER', 'FIZZLER'], ['>makkelijk<', '>easy<'], ['KNALLER', 'BANGER'], ['>normaal<', '>normal<'], ['NIET VOOR BINNEN', 'NOT FOR INDOORS'], ['font:146px TitanOne;color:#ffd23c;transform:rotate(-7deg)', 'font:154px TitanOne;color:#ffd23c;transform:rotate(-7deg)'], ['ILLEGAAL', 'ILLEGAL'], ['>moeilijk<', '>hard<'],
  ['DUBBELKNAL', 'DOUBLE BANG'], ['samen op 1 telefoon', 'play together'], ['>VERDER<', '>RESUME<'], ['>spelen<', '>game<'], ['mijn team', 'my team'], ['KORT<br>LONTJE', 'SHORT<br>FUSE'], ['tegen de ME', 'vs the cops']]) ruil(a, z);
fs.mkdirSync(`${B}tex_${taal}`, { recursive: true }); const f = `/tmp/labels_${taal}.cjs`; fs.writeFileSync(f, t); require(f);
