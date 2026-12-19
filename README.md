# Burenruzie

Een spel om de beurt in 2D-cartoonstijl, van opzij: twee teams van vier op een eiland. Lopen, springen, richten, kracht opladen, schieten. De grond gaat kapot, wie in het water valt is af. Het laatste team dat over is, wint.

Live: https://bobvindt.nl/burenruzie/ (bron: GitHub Pages). Plan in `PLAN.md`. (Het oudere huizen-en-kaarten-ontwerp staat nog in `ONTWERP.md`; sinds 5.0 niet meer in gebruik.)

## Spelen (5.0)

- **Eiland:** elke keer nieuw (zaad): heuvels, grotten, keien (taaier dan aarde), twee zwevende eilandjes, mijnen en olievaten. Na 30 beurten stijgt het water.
- **Een beurt:** één figuur, 45 seconden. Lopen, springen, richten, wapen kiezen, één keer schieten (shotgun: twee schoten). Daarna 3 seconden om weg te lopen, dan is de ander.
- **Laptop:** A/D of ←/→ lopen · spatie of W/↑ springen · Backspace salto achterover · muis = richten (figuur kijkt mee) · linkermuisknop vasthouden = kracht opladen, loslaten = schieten · rechtermuisknop = wapenmenu · Q/E = vorig/volgend wapen · 1–5 = lont · Enter = schieten zonder muis · wieltje = zoomen.
- **Telefoon:** ◀ ▲ ▶ lopen en springen · vinger op het veld = richten · rode knop vasthouden = kracht, loslaten = schieten · knop met het wapen = wapenmenu · twee vingers = rondkijken en zoomen.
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
| Regels en computer | `node tools/test.mjs` (55 controles: lopen, elk wapen, explosies, beurten, water, opslaan, herhaling exact gelijk, nauwkeurigheid per niveau, potjes computer tegen computer) |
| In de browser | `node tools/speel.cjs` (laptop: toetsen, muis, laden, wapenmenu, granaat, luchtaanval, helikopter; telefoon staand licht en liggend donker: knoppen ≥ 44 px, lopen, richten, schieten) |
| Hele potjes | `node tools/potje.cjs [url] [beurten]` (tegen elk niveau, kijkt of beurten nooit vastlopen) |
| Schermafbeeldingen | `node tools/kijk.cjs` |
| Versie en cache | `node tools/versie.mjs` (pre-commit) |
| 2D-plaatjes | Kenney-pakketten: `tools/kenney.sh`, dan `python3 tools/sprites2d.py`; modellen van Poly Pizza (`tools/polypizza.sh <id> <naam>`) naar plaatje: `node tools/render2d.cjs` |
| Icoon | `node tools/icoon.cjs` |

## Bestanden

- `src/wereld.js`: het eiland als pixelraster (aarde, steen), kraters graven.
- `src/regels.js`: teams, beurten, lopen/springen, wapens, natuurkunde (vaste stap 1/120 s), ontploffingen, mijnen, vaten, vliegtuig, helikopter, water, opslaan, herhaling.
- `src/ai.js`: de computer (drie niveaus, zelfde regels).
- `src/beeld.js`: three.js in 2D: cartoongrond (shader), achtergrondlagen, water, figuren, effecten, vizier.
- `src/main.js`: besturing (toetsen, muis, aanraken), beurten, computerbeurt, herhaling, opslaan, updates.

## Bronnen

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
| Stappen, doek, steen, kraak | RPG Audio, Impact Sounds | Kenney | CC0 |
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
| walkie | [Walkie Talkie power on](https://freesound.org/people/SEF7/sounds/701327/) | SEF7 | CC0 |
