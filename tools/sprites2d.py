# Zet de 2D-plaatjes klaar (Kenney, CC0) in assets/2d: python3 -I tools/sprites2d.py
import json, os
from PIL import Image
K = '/root/data/burenruzie-bron/kenney/'; U = 'assets/2d/'
os.makedirs(U, exist_ok=True)
# Figuren: één atlas per figuur, vaste volgorde van houdingen
HOUDINGEN = ['idle', 'walk0', 'walk1', 'walk2', 'walk3', 'walk4', 'walk5', 'walk6', 'walk7', 'jump', 'fall', 'hurt', 'hold', 'cheer0', 'cheer1', 'fallDown', 'down', 'duck', 'think', 'show']
FIG = {'malePerson': 'Male person', 'femalePerson': 'Female person', 'maleAdventurer': 'Male adventurer', 'femaleAdventurer': 'Female adventurer', 'zombie': 'Zombie', 'robot': 'Robot'}
for naam, map_ in FIG.items():
    at = Image.new('RGBA', (96 * 5, 128 * 4))
    for i, h in enumerate(HOUDINGEN):
        im = Image.open(f'{K}toon-characters-1/{map_}/PNG/Poses/character_{naam}_{h}.png').convert('RGBA')
        at.paste(im, ((i % 5) * 96, (i // 5) * 128))
    at.save(U + f'fig_{naam}.png', optimize=True)
json.dump({'houdingen': HOUDINGEN, 'b': 96, 'h': 128, 'kol': 5, 'rij': 4}, open(U + 'figuren.json', 'w'))
# Achtergrond en lagen
BE = K + 'background-elements-redux/Backgrounds/'
Image.open(BE + 'backgroundColorGrass.png').convert('RGB').save(U + 'achtergrond.jpg', quality=88)
for f in ['hills', 'hillsLarge', 'cloudLayer1', 'cloudLayer2', 'mountains']: Image.open(BE + f'Elements/{f}.png').save(U + f'{f}.png', optimize=True)
# Explosie en rook als strook
def strook(bestanden, uit, maat=128):
    st = Image.new('RGBA', (maat * len(bestanden), maat))
    for i, f in enumerate(bestanden):
        im = Image.open(f).convert('RGBA'); im.thumbnail((maat, maat)); st.paste(im, (i * maat + (maat - im.width) // 2, (maat - im.height) // 2))
    st.save(U + uit, optimize=True)
SM = K + 'smoke-particles/PNG/'
strook([f'{SM}Explosion/explosion0{i}.png' for i in range(9)], 'explosie.png', 160)
strook([f'{SM}White puff/whitePuff{i:02d}.png' for i in (0, 4, 8, 12, 16, 20)], 'rook_wit.png', 128)
strook([f'{SM}Black smoke/blackSmoke{i:02d}.png' for i in (0, 4, 8, 12, 16, 20)], 'rook_zwart.png', 128)
# Losse onderdelen
TK = K + 'tanks/PNG/Retina/'; PP = K + 'particle-pack/PNG (Transparent)/'
for bron, uit in [(TK + 'tanks_mineOff.png', 'mijn.png'), (TK + 'tanks_mineOn.png', 'mijn_aan.png'), (TK + 'tanks_barrelRed.png', 'vat.png'), (TK + 'tanks_crateWood.png', 'kist.png'),
                  (TK + 'tank_bulletFly3.png', 'raket.png'), (TK + 'tank_bulletFly2.png', 'raket_groen.png'), (TK + 'tank_bullet3.png', 'bommetje.png'), (TK + 'tank_arrowFull.png', 'pijl.png'),
                  (PP + 'flame_04.png', 'vlam.png'), (PP + 'dirt_02.png', 'gruis.png'), (PP + 'spark_05.png', 'vonk.png'), (PP + 'scorch_02.png', 'schroei.png'), (PP + 'circle_05.png', 'rondje.png')]:
    if os.path.exists(bron): Image.open(bron).convert('RGBA').save(U + uit, optimize=True)
    else: print('mist', bron)
TP = K + 'tappy-plane/PNG/Planes/'
for i in (1, 2, 3): Image.open(TP + f'planeRed{i}.png').save(U + f'vliegtuig{i}.png', optimize=True)
print('klaar', len(os.listdir(U)), 'bestanden')
