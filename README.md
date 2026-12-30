# Burenruzie

Twee gezinnen, twee percelen in de polder. Om de beurt schiet je op de buren, zoals in de klassieke artilleriespellen. Hun huis bestaat uit echte onderdelen die in brokstukken breken en instorten. Elk gezin heeft één balk van 100 naar 0; staat die van de buren op 0, dan win je. Na 20 rondes wint de volste balk.

Live: https://bobvindt.nl/burenruzie/ (bron: GitHub Pages). Plan in `PLAN.md`.

## Huizen en schade (6.0)

- **Veld:** sloot · straat · huis Blauw · achtertuin | achtertuin · huis Rood · straat · sloot. De grond is een hoogtelijn; onder de huizen ligt een fundering van steen.
- **Huis in doorsnede** (`src/bouw.js`, `huisPlan`): voor- en achtergevel van baksteen met ramen en voordeur, twee verdiepingsvloeren, binnenmuren, zadeldak in zes stukken, schoorsteen, en inboedel (bank, tv, keuken, bed, bureau, dozen op zolder…). Elk onderdeel heeft materiaal, sterkte en prijs. Kamers hebben een zijgevel met behang, tegels of planken; daar komen gaten in.
- **Breken:** een ontploffing geeft schade naar afstand tot de rand van elk onderdeel. Genoeg schade → het breekt in 2–6 brokstukken (Planck.js). Veel schade → het schiet los. Daarna: wat geen verbinding meer heeft met de fundering, valt als één brok, en dat valt bij een harde klap verder uit elkaar. Puin dat stil ligt, ligt vast (kost dan geen rekenwerk) tot er weer iets naast gebeurt.
- **Balk:** per gezin één balk van 100 (iedereen gezond) naar 0 (iedereen weg), `spel.leven(team)`. Huisschade telt niet mee voor het winnen; de prijs per onderdeel is alleen nog een interne maat voor zware klappen.
- **Prijzen** (materiaal + arbeid, middenwaarden uit Werkspot, Homedeal, Slimster, Bobex): spouwmuur € 195/m², pannendak € 120/m², raam € 900, verdiepingsvloer € 160/m², binnenwand € 60/m², voordeur € 2.500, schoorsteen € 1.500. De doorsnede is 9 m diep. Inboedel: gemiddelde winkelprijs.
- **Botsen:** figuren en projectielen botsen met de huizen via één masker (`spel.m` = grond + huizen (3), glas (4), deur (5); `spel.grond` = alleen aarde en steen). Glas laat projectielen door en breekt; deuren zijn open voor figuren (`spel.vastF`) en dicht voor projectielen.
- **Lopen in huis:** voordeur, achterdeur naar de tuin, trap van de keuken naar de verdieping (10 treden van 7 px).
- **Herhaling:** bij het eerste schot wordt de natuurkunde opnieuw opgebouwd uit de toestand; de herhaling doet hetzelfde, dus alles valt precies gelijk (test).

## Spelen

- **Een beurt:** één figuur, 45 seconden. Lopen, springen, richten, wapen kiezen, één keer schieten (shotgun: twee schoten). Daarna 3 seconden om weg te lopen, dan is de ander.
- **Laptop:** A/D of ←/→ lopen · W/S of ↑/↓ richten · spatie springen · Backspace salto achterover · muis = richten (figuur kijkt mee) · linkermuisknop vasthouden = kracht opladen, loslaten = schieten · rechtermuisknop = wapenmenu · Q/E = vorig/volgend wapen · 1–5 = lont · Enter = schieten zonder muis · wieltje = zoomen.
- **Telefoon:** ◀ ▲ ▶ lopen en springen · vinger op het veld = richten · rode knop vasthouden = kracht, loslaten = schieten · knop met het wapen = wapenmenu · twee vingers = rondkijken en zoomen (de zoom blijft staan en wordt per stand van de telefoon bewaard).
- **Controller** (GameSir, Xbox, PlayStation; `src/gamepad.js`, uit het steentijdspel): linkerstick/◀▶ lopen · rechterstick richten · A springen · B salto · R2 of X vasthouden = kracht, los = schieten · L1/R1 wapen · Y wapenmenu · ▲▼ zoomen · Start menu · zoekraket/luchtaanval: rechterstick schuift het doelkruis, R2 kiest · helikopter: linkerstick, bom met A/R2 · menu's: kruistoetsen of stick + A, B terug. Met controller of toetsenbord verdwijnen de schermknoppen; aanraken haalt ze terug.
- **Online met vrienden:** link via WhatsApp, 2–4 spelers. Plek 1 en 3 zijn Blauw, 2 en 4 Rood; de figuren van een gezin worden om en om verdeeld. Spel: `src/online.js` + stuk "online" in `src/main.js`; server: `online/worker.js`.
- **Zoekraket en luchtaanval:** eerst het doel aanklikken (luchtaanval komt dan meteen). **Helikopter:** WASD of ◀ ▲ ▶ sturen, spatie, klik of de rode knop = bom.

| Wapen | Wat |
|---|---|
| Bazooka | boog door zwaartekracht en wind, ontploft bij raken |
| Handgranaat | stuitert, lont 1–5 s |
| Shotgun | twee rechte schoten, geen wind |
| Zoekraket (2) | vliegt eerst recht, zoekt daarna het aangeklikte doel |
| Dynamiet (2) | neerleggen, 5 s, grote krater |
| Mijn (2) | neerleggen, gaat af als iemand dichtbij komt |
| Luchtaanval (1) | vliegtuig vliegt in je kijkrichting, neus vooruit, 5 bommen op het doel |
| Helikopter (1) | 12 s zelf vliegen (stijgen, dalen, zweven, keert vloeiend), één bom |

- **Schade:** hoe dichterbij de ontploffing, hoe meer schade en hoe verder je wegvliegt. Ook vallen van hoog doet pijn. Mijnen en vaten op het veld gaan mee af.
- **Computer:** speelt met precies dezelfde regels, natuurkunde, wapens en tijd. Makkelijk mist vaak en kiest niet altijd slim; normaal mikt redelijk; moeilijk zoekt een goede plek, het beste wapen en mikt scherp (gemeten: 16 / 37 / 54 schade per schot gemiddeld).
- **Herhaling:** na veel schade of als iemand afgaat: snel door tot de klap, dan vertraagd.

## Bouwen en testen

| Wat | Hoe |
|---|---|
| Lokaal spelen | `python3 -m http.server 8790 --bind 127.0.0.1` |
| Regels en computer | `node tools/test.mjs` (79 controles, o.a. huizen: gat, glas, instorten, puin, herhaling met brokken, opslaan, winnen op schade, rekentijd; lopen, elk wapen, explosies, beurten, water, opslaan, herhaling exact gelijk, nauwkeurigheid per niveau, potjes computer tegen computer) |
| In de browser | `node tools/speel.cjs` (laptop: toetsen, muis, laden, wapenmenu, granaat, luchtaanval, helikopter; telefoon staand licht en liggend donker: knoppen ≥ 44 px, lopen, richten, schieten) |
| Online | server: `cd online && PATH=/opt/node22/bin:$PATH /root/apps/bobvindt/node_modules/.bin/wrangler dev --port 8842`, dan `node tools/online.cjs`; publiceren: zelfde met `deploy` (sleutel in `/root/.config/bobvindt-cf.env`) |
| Eigen gezin en code | `node tools/gezin.cjs` (onlineserver nodig) |
| Controller | `node tools/pad.cjs` (nagebootste controller) |
| Vastzittende knop/camera | `node tools/vast.cjs` (regressie 24-12) |
| Beelden opnieuw maken | `tools/blender/maak.sh huis wijk ver lucht grond mens spul` (geheugengrens 6 GB: zonder die grens legde Blender op 25-12 de server plat), dan `python3 -I tools/blender/inpakken.py`; bronnen ophalen: `tools/proef/README.md` |
| Hele potjes | `node tools/potje.cjs [url] [beurten]` (tegen elk niveau, kijkt of beurten nooit vastlopen) |
| Schermafbeeldingen | `node tools/kijk.cjs`; huizen voor en na klappen: `node tools/huis.cjs` |
| Versie en cache | `node tools/versie.mjs` (pre-commit) |
| 2D-plaatjes | Kenney-pakketten: `tools/kenney.sh`, dan `python3 tools/sprites2d.py`; modellen van Poly Pizza (`tools/polypizza.sh <id> <naam>`) naar plaatje: `node tools/render2d.cjs` |
| Meubels als plaatje | `node tools/meubels2d.cjs` (Kenney-modellen → `assets/2d/m_*.png`) |
| Icoon | `node tools/icoon.cjs` |

## Bestanden

- `src/wereld.js`: de polder als pixelraster (aarde, steen), kuilen graven.
- `src/bouw.js`: huizen van onderdelen, Planck.js, breken, instorten, puin.
- `src/huisbeeld.js`: beeld van de huizen (texturen, cartoonrand, barsten, kamers met gaten, bedragen).
- `src/regels.js`: teams, beurten, lopen/springen, wapens, natuurkunde (vaste stap 1/120 s), ontploffingen, mijnen, vaten, vliegtuig, helikopter, water, opslaan, herhaling.
- `src/ai.js`: de computer (drie niveaus, zelfde regels).
- `src/beeld.js`: three.js in 2D: cartoongrond (shader), achtergrondlagen, water, figuren, effecten, vizier.
- `src/main.js`: besturing (toetsen, muis, aanraken), beurten, computerbeurt, herhaling, opslaan, updates.

## Bronnen

Beelden sinds 7.0 (gerenderd in Blender): Poly Haven (CC0: meubels, planten, bomen, lantaarn, gasfles, texturen, lucht), Quaternius (CC0: figuren, schotel), Poly Pizza CC BY 3.0: molen (Pixel), vuurpijl (GkStudio), grasmaaier, auto, caravan, trampoline, kruiwagen, parachute (Poly by Google), barbecue (Zsky). Kenney-figuren en -achtergronden hieronder zijn vervangen.

| Wat | Bron | Maker | Licentie |
|---|---|---|---|
| Figuren | [Toon Characters 1](https://kenney.nl/assets/toon-characters-1) | Kenney | CC0 |
| Raketten, mijnen, vaten | [Tanks](https://kenney.nl/assets/tanks) | Kenney | CC0 |
| Vliegtuig | [Tappy Plane](https://kenney.nl/assets/tappy-plane) | Kenney | CC0 |
| Explosies, rook | [Smoke Particles](https://kenney.nl/assets/smoke-particles), [Particle Pack](https://kenney.nl/assets/particle-pack) | Kenney | CC0 |
| Bergen, heuvels, wolken | [Background Elements Redux](https://kenney.nl/assets/background-elements-redux) | Kenney | CC0 |
| Bazooka, granaat | Poly Pizza | CreativeTrio | CC0 |
| Shotgun | Poly Pizza | Quaternius | CC0 |
| Dynamiet | Poly Pizza | Neko | CC BY 3.0 |
| Helikopter | [Helicopter](https://poly.pizza/m/eb7b31pjGtQ) | jeremy | CC BY 3.0 |
| Aarde | [Brown Mud 03](https://polyhaven.com/a/brown_mud_03) | Poly Haven | CC0 |
| Baksteen, dakpannen, vloer, stuc, planken | Bricks059, Bricks101, RoofingTiles014A, RoofingTiles013A, WoodFloor051, Plaster001, WoodSiding005 ([ambientCG](https://ambientcg.com)) | ambientCG | CC0 |
| Meubels | [Furniture Kit](https://kenney.nl/assets/furniture-kit) | Kenney | CC0 |
| Natuurkunde brokstukken | [Planck.js](https://github.com/piqnt/planck.js) | Ali Shakiba | MIT |
| Stappen, doek, steen, kraak | RPG Audio, Impact Sounds | Kenney | CC0 |
| Stemmen van de gezinnen (`assets/geluid/stem/`) | eigen opnames | Bob | eigendom van Bob, met toestemming gebruikt (namen gelijk aan de kreten uit de klassieke spellen) |
| Menusymbool | [game-icons.net](https://game-icons.net) | Delapouite | CC BY 3.0 |
| three.js | | | MIT |

Geluiden van Freesound (geknipt en even hard gemaakt; ook in `assets/geluid/bronnen.json`):

| Bestand | Opname | Maker | Licentie |
|---|---|---|---|
| au1 | [Voice_AdultMale_PainGrunts_18.wav](https://freesound.org/people/MrFossy/sounds/547197/) | MrFossy | CC0 |
| au2 | [Voice_AdultMale_PainGrunts_07.wav](https://freesound.org/people/MrFossy/sounds/547205/) | MrFossy | CC0 |
| au3 | [Voice_AdultMale_PainGrunts_15.wav](https://freesound.org/people/MrFossy/sounds/547198/) | MrFossy | CC0 |
| drone | [dron.wav](https://freesound.org/people/monosfera/sounds/569665/) | monosfera | CC0 |
| fluit | [rocket-whistle2.wav](https://freesound.org/people/ReadeOnly/sounds/186931/) | ReadeOnly | CC0 |
| heli | [HeloFlyby.aif](https://freesound.org/people/TheNashvilleJason/sounds/420442/) | TheNashvilleJason | CC0 |
| hoest | [coughs_mixed.wav](https://freesound.org/people/Leemuffin/sounds/585440/) | Leemuffin | CC0 |
| inslag | [rock_hit_impact_dirt_01062026](https://freesound.org/people/Artninja/sounds/841240/) | Artninja | CC BY 4.0 |
| juich | [AF Crowd Cheer  Natural Ending.wav](https://freesound.org/people/mglennsound/sounds/678541/) | mglennsound | CC0 |
| klang | [Shield Bash Impact](https://freesound.org/people/Hybrid_V/sounds/319590/) | Hybrid_V | CC BY 4.0 |
| klik | [RadioClick2.wav](https://freesound.org/people/ciaranm758/sounds/422845/) | ciaranm758 | CC0 |
| kliko | [220517 metal garbage can banging falling crashing](https://freesound.org/people/TRP/sounds/717566/) | TRP | CC0 |
| knal | [custom_short_explosion_impact_sound](https://freesound.org/people/Artninja/sounds/750822/) | Artninja | CC BY 4.0 |
| motor | [car_idle_ext_loop.wav](https://freesound.org/people/AndrewAlexander/sounds/369054/) | AndrewAlexander | CC0 |
| pan | [Hit with frying pan.mp3](https://freesound.org/people/Whiprealgood/sounds/529567/) | Whiprealgood | CC0 |
| plof | [Thud.ogg](https://freesound.org/people/egomassive/sounds/536766/) | egomassive | CC0 |
| plons | [33_Splash.wav](https://freesound.org/people/Atrius1/sounds/470164/) | Atrius1 | CC0 |
| radio | [Police Radio Chatter.wav](https://freesound.org/people/Guardian2433/sounds/320351/) | Guardian2433 | CC0 |
| sfeer | [Forest quiet atmosphere with some birds](https://freesound.org/people/felix.blume/sounds/414098/) | felix.blume | CC0 |
| sis | [FOL-gas-leak-02.wav](https://freesound.org/people/henrikcederblad/sounds/615667/) | henrikcederblad | CC0 |
| splat | [Jelly Falling Onto Plate 2.wav](https://freesound.org/people/lolamadeus/sounds/181911/) | lolamadeus | CC0 |
| stofzuiger | [Robot vacuum cleaner](https://freesound.org/people/copyc4t/sounds/792776/) | copyc4t | CC BY 4.0 |
| val | [Bodyfall](https://freesound.org/people/magnuswaker/sounds/614064/) | magnuswaker | CC0 |
| vliegtuig | [Bi-plane flyby.wav](https://freesound.org/people/itinerantmonk108/sounds/648720/) | itinerantmonk108 | CC0 |
| vuur | [Fire Crackling](https://freesound.org/people/StevenMyat_/sounds/676385/) | StevenMyat_ | CC0 |
| maaier | [Lawn.Mower_with.Shut.Off.wav](https://freesound.org/people/DslainteC/sounds/245790/) | DslainteC | CC0 |
| scheet | [Fart 4](https://freesound.org/people/Under7dude/sounds/163380/) | Under7dude | CC0 |
| vlam | [Magic Fire Spell Movement](https://freesound.org/people/TheLittleCrow/sounds/761330/) | TheLittleCrow | CC0 |
| vuurwerk | [Firecracker (Corsair 4)](https://freesound.org/people/Walking.With.Microphones/sounds/559842/) | Walking.With.Microphones | CC0 |
| ratel | [Firecracker - Multiple String.wav](https://freesound.org/people/iliyabylich04/sounds/651328/) | iliyabylich04 | CC0 |
| brander | [Gas Torch Burn](https://freesound.org/people/SyntaxSeed/sounds/244230/) | SyntaxSeed | CC0 |
| giert | [S18-18 Whistling rockets.wav](https://freesound.org/people/craigsmith/sounds/675779/) | craigsmith | CC0 |
| glas | [Glass_Shards_Impact_02](https://freesound.org/people/BlondPanda/sounds/778605/) | BlondPanda | CC0 |
| walkie | [Walkie Talkie power on](https://freesound.org/people/SEF7/sounds/701327/) | SEF7 | CC0 |
