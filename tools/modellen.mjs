// Maakt de modellen klein voor het spel: alleen de bewegingen die we gebruiken.
// node tools/modellen.mjs  (bron: /tmp/beleg-dl, zie README voor de downloads)
import { NodeIO } from '/root/tools/homo-assets/node_modules/@gltf-transform/core/dist/index.js';
import { prune, dedup, weld, resample, meshopt } from '/root/tools/homo-assets/node_modules/@gltf-transform/functions/dist/index.js';
import { ALL_EXTENSIONS } from '/root/tools/homo-assets/node_modules/@gltf-transform/extensions/dist/index.js';
import { MeshoptEncoder } from '/root/tools/homo-assets/node_modules/meshoptimizer/index.js';
import fs from 'fs';
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const KAY = '/tmp/beleg-dl/kaykit/addons/kaykit_character_pack_adventures';
const KEN = '/tmp/beleg-dl/kenney/castle-kit/Models/GLB format';
const KEN2 = '/tmp/beleg-dl/kenney/fantasy-town-kit/Models/GLB format';
const UIT = new URL('../assets/modellen/', import.meta.url).pathname;
const weg = (a) => { for (const c of a.listChannels()) c.dispose(); for (const sm of a.listSamplers()) { sm.dispose(); } a.dispose(); };
const BEWEGINGEN = ['Idle', 'Walking_A', 'Jump_Start', 'Jump_Idle', 'Jump_Land', 'Hit_A', 'Hit_B', 'Death_A', 'Death_A_Pose',
  '2H_Ranged_Aiming', '2H_Ranged_Shoot', 'Throw', '1H_Melee_Attack_Chop', '1H_Melee_Attack_Slice_Diagonal', 'Spellcast_Raise', 'Spellcast_Shoot',
  'Cheer', 'Block', 'Interact', 'Use_Item', '2H_Melee_Idle', 'Unarmed_Idle', 'PickUp', 'Running_A', 'Block_Hit', 'Dodge_Backward', '1H_Ranged_Shoot', '1H_Ranged_Aiming'];
// Alle vier figuren hebben hetzelfde skelet: de bewegingen staan één keer in bewegingen.glb.
for (const naam of ['Knight', 'Rogue', 'Barbarian', 'Mage']) {
  const doc = await io.read(`${KAY}/Characters/gltf/${naam}.glb`);
  for (const a of doc.getRoot().listAnimations()) weg(a);
  await doc.transform(dedup(), prune(), weld(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  await io.write(UIT + naam.toLowerCase() + '.glb', doc);
}
{
  const doc = await io.read(`${KAY}/Characters/gltf/Knight.glb`);
  for (const a of doc.getRoot().listAnimations()) {
    if (!BEWEGINGEN.includes(a.getName())) { weg(a); continue; }
    for (const c of a.listChannels()) if (c.getTargetPath() === 'scale') { const sm = c.getSampler(); c.dispose(); sm?.dispose(); }
  }
  for (const m of doc.getRoot().listMeshes()) m.dispose();
  for (const t of doc.getRoot().listTextures()) t.dispose();
  for (const n of doc.getRoot().listNodes()) if (n.getSkin()) n.setSkin(null);
  await doc.transform(resample({ tolerance: 1e-3 }), dedup(), prune({ keepLeaves: true }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  await io.write(UIT + 'bewegingen.glb', doc);
}
for (const naam of ['smokebomb', 'arrow', 'axe_1handed', 'sword_1handed', 'crossbow_2handed', 'staff', 'shield_round_color']) {
  const doc = await io.read(`${KAY}/Assets/gltf/${naam}.gltf`);
  await doc.transform(dedup(), prune());
  await io.write(UIT + naam + '.glb', doc);
}
for (const naam of ['siege-catapult', 'siege-trebuchet', 'siege-catapult-demolished', 'siege-trebuchet-demolished', 'tower-square-base', 'tower-square-mid-windows', 'tower-square-top-roof-high', 'tower-square-mid', 'flag-wide', 'flag', 'flag-banner-long', 'wall-half', 'rocks-large', 'rocks-small', 'tree-large', 'tree-small', 'tower-hexagon-base', 'tower-hexagon-mid', 'tower-hexagon-roof', 'wall', 'bridge-straight', 'tree-log']) {
  const doc = await io.read(`${KEN}/${naam}.glb`);
  await doc.transform(dedup(), prune());
  await io.write(UIT + naam + '.glb', doc);
}
for (const naam of ['fountain-round-detail', 'tree-high', 'tree-crooked', 'tree', 'fence', 'cart', 'rock-wide', 'hedge', 'banner-red', 'banner-green']) {
  const doc = await io.read(`${KEN2}/${naam}.glb`);
  await doc.transform(dedup(), prune());
  await io.write(UIT + 'stad-' + naam + '.glb', doc);
}
const KEN3 = '/tmp/beleg-dl/kenney/blaster-kit/Models/GLB format', KEN4 = '/tmp/beleg-dl/kenney/pirate-kit/Models/GLB format';
for (const naam of [...'abcdefghijklmnopqr'].map(l => 'blaster-' + l).concat(['grenade-a', 'grenade-b', 'crate-medium', 'crate-small', 'bullet-foam-tip-thick', 'smoke'])) {
  const doc = await io.read(`${KEN3}/${naam}.glb`); await doc.transform(dedup(), prune()); await io.write(UIT + naam + '.glb', doc);
}
for (const naam of ['cannon', 'cannon-ball', 'cannon-mobile', 'crate', 'barrel']) {
  const doc = await io.read(`${KEN4}/${naam}.glb`); await doc.transform(dedup(), prune()); await io.write(UIT + 'piraat-' + naam + '.glb', doc);
}
for (const f of fs.readdirSync(UIT)) console.log(f, (fs.statSync(UIT + f).size / 1024).toFixed(0) + ' kB');
