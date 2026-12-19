// Zet de modellen voor Burenruzie klaar in assets/modellen (alleen wat het spel gebruikt).
// Bronnen staan in /root/data/burenruzie-bron (Kenney-pakketten, Poly Pizza). node tools/modellen.mjs
import { NodeIO } from '/root/tools/homo-assets/node_modules/@gltf-transform/core/dist/index.js';
import { prune, dedup, weld, resample, meshopt } from '/root/tools/homo-assets/node_modules/@gltf-transform/functions/dist/index.js';
import { ALL_EXTENSIONS } from '/root/tools/homo-assets/node_modules/@gltf-transform/extensions/dist/index.js';
import { MeshoptEncoder } from '/root/tools/homo-assets/node_modules/meshoptimizer/index.js';
import fs from 'fs';
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const B = '/root/data/burenruzie-bron/', K = B + 'kenney/';
const UIT = new URL('../assets/modellen/', import.meta.url).pathname;
const pad = (kit, naam) => { for (const d of ['Models/GLB format', 'Models/GLTF format']) { const p = `${K}${kit}/${d}/${naam}.glb`; if (fs.existsSync(p)) return p; } throw new Error('mist ' + kit + '/' + naam); };
const LIJST = {
  'mini-characters': ['character-male-a', 'character-male-b', 'character-male-c', 'character-male-d', 'character-male-e', 'character-male-f', 'character-female-a', 'character-female-b', 'character-female-c', 'character-female-d', 'character-female-e', 'character-female-f', 'character-worker', 'aid-cane', 'aid-glasses'],
  'car-kit': ['ambulance', 'garbage-truck', 'sedan', 'suv', 'hatchback-sports'],
  'furniture-kit': ['loungeSofa', 'kitchenFridge', 'kitchenStove', 'televisionModern', 'cabinetTelevision', 'bedDouble', 'bedSingle', 'bookcaseClosed', 'tableCoffee', 'chair', 'lampRoundFloor', 'cardboardBoxClosed', 'cardboardBoxOpen', 'washer', 'pottedPlant', 'bathtub', 'toilet', 'desk', 'computerScreen', 'kitchenCabinet', 'rugRectangle'],
  'city-kit-suburban': ['building-type-a', 'building-type-c', 'building-type-e', 'building-type-g', 'building-type-k', 'building-type-o', 'tree-large', 'tree-small', 'fence-low', 'planter'],
  'food-kit': ['frikandel-speciaal', 'frying-pan'],
  'survival-kit': ['barrel', 'bucket'],
};
fs.rmSync(UIT, { recursive: true, force: true }); fs.mkdirSync(UIT, { recursive: true });
for (const [kit, namen] of Object.entries(LIJST)) for (const naam of namen) {
  const doc = await io.read(pad(kit, naam));
  const anims = doc.getRoot().listAnimations().length;
  await doc.transform(...(anims ? [resample({ tolerance: 1e-3 })] : []), dedup(), prune(), weld(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  await io.write(UIT + naam + '.glb', doc);
}
for (const naam of ['vliegtuig3', 'vuurwerk1', 'duif', 'heli2', 'drone2', 'vuilnisbak1', 'gasfles', 'stofzuiger1', 'walkie1', 'wasmachine', 'vuilniszak']) {
  const doc = await io.read(B + 'pp/' + naam + '.glb');
  await doc.transform(dedup(), prune(), weld(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  await io.write(UIT + naam.replace(/\d$/, '') + '.glb', doc);
}
let tot = 0; for (const f of fs.readdirSync(UIT)) tot += fs.statSync(UIT + f).size;
console.log(fs.readdirSync(UIT).length, 'modellen,', (tot / 1024 / 1024).toFixed(1), 'MB');
