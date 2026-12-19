# Burenruzie

Twee gezinnen, twee huizen naast elkaar in een Nederlandse nieuwbouwwijk, een schutting ertussen. Om de beurt doe je de buren zo veel mogelijk pijn met rare kaarten. Alles kan kapot en stort in. Wie in de sloot valt, is af.

Live: https://bobvindt.nl/burenruzie/ (bron: GitHub Pages). Het ontwerp staat in `ONTWERP.md`, het plan in `PLAN.md`.

## Spelen (4.0, fase 1)

- **Veld:** sloot · stoep · huis Blauw · tuin met schuurtje · schutting · tuin met schuurtje · huis Rood · stoep · sloot. Materialen: baksteen (taai), kalkzandsteen, hout (brandt), glas (breekt meteen), dakpannen, karton, tegels. Wat nergens meer aan vastzit, valt als één brok naar beneden.
- **Gezinnen:** vader (duwt harder), moeder (gooit verder), puber (snel, springt hoog, minder taai), opa/oma (langzaam, taai, valt zacht). Wie op 0 staat, zit op de grond tot de ambulance komt.
- **Een beurt:** één gezinslid, 60 seconden. Je krijgt 3 kaarten uit je stapel van 20 (altijd minstens één die pijn doet) en speelt er één.
- **Lopen:** tik op de grond. Over een randje of de trap springt je figuur vanzelf. Naar zolder: door het luik springen.
- **Kaarten en gebaren:**

| Kaart | Gebaar | Wat |
|---|---|---|
| Tuinkabouter | span je figuur | stuitert, ontploft na 3 s |
| Stoeptegel | span je figuur | zwaar, duwt hard weg |
| Frikandel speciaal | span je figuur | waait mee, maakt een gladde plek |
| Vuurwerk | span je figuur | knalt, vonken steken in brand |
| Koekenpan | tik een buur naast je | klap, wegvliegen |
| Verhuisdoos | tik een plek | doos om achter te schuilen |
| Knokploeg | tik de pijl links of rechts | 3 man rennen het veld op, slaan iedereen (ook jou), trappen deuren in |
| Sproeivliegtuigje | trek een lijn | vliegt de lijn, laat barbecuevuur vallen |

- **Vuur** brandt 2 beurten, doet pijn en brandt hout weg (vloeren, trap, schutting, schuur, dozen).
- **Winnen:** het hele gezin van de ander is weg, of zijn naambordje valt (de muur achter het bordje is weg).
- **Sudden death:** na 12 rondes zet het waterschap de sluizen open: de sloten stijgen elke beurt.
- **Herhaling:** na veel schade of als iemand afgaat, zie je het vertraagd terug (filmstroken).
- Tegen de computer (makkelijk, normaal, moeilijk) of samen op één telefoon (na elke beurt de kleur van wie aan zet is).

## Bouwen en testen

| Wat | Hoe |
|---|---|
| Lokaal spelen | `python3 -m http.server 8790 --bind 127.0.0.1` |
| Regels en computer | `node tools/test.mjs` (o.a. instorten, kaarten, herhaling exact gelijk, drie potjes computer tegen computer) |
| In de browser | `node tools/speel.cjs` (lopen, verhuisdoos, kabouter spannen, knokploeg, vliegtuiglijn, computerbeurt, herladen) |
| Schermafbeeldingen | `node tools/kijk.cjs` |
| Plaatje van het raster | `node tools/veldplaatje.mjs [zaad] [uit.ppm] [x0 x1 y0 y1]` |
| Versie en cache | `node tools/versie.mjs` (pre-commit) |
| Modellen | bronnen in `/root/data/burenruzie-bron`, dan `node tools/modellen.mjs`; Poly Pizza: `tools/polypizza.sh <id> <naam>` |
| Icoon | `node tools/icoon.cjs` |

## Bestanden

- `src/wereld.js`: het raster met materialen, de huizen, kraters, instorten (`losseBrokken`).
- `src/regels.js`: gezinnen, kaarten, beurten, natuurkunde, vallende brokken, vuur, gladde plekken, knokploeg, vliegtuig, naambordje, herhaling.
- `src/ai.js`: de computerspeler.
- `src/beeld.js`: three.js: veld (materialen in één textuur), achterwand met behang, meubels, gezinnen, ambulance.
- `src/main.js`: hand, gebaren, beurten, opslaan, updates.

## Bronnen

| Wat | Bron | Maker | Licentie |
|---|---|---|---|
| Gezinnen, knokploeg | [Mini Characters](https://kenney.nl/assets/mini-characters) | Kenney | CC0 |
| Meubels, verhuisdoos | [Furniture Kit](https://kenney.nl/assets/furniture-kit) | Kenney | CC0 |
| Huizen in de verte, bomen, plantenbak | [City Kit Suburban](https://kenney.nl/assets/city-kit-suburban) | Kenney | CC0 |
| Ambulance, auto's | [Car Kit](https://kenney.nl/assets/car-kit) | Kenney | CC0 |
| Frikandel speciaal, koekenpan | [Food Kit](https://kenney.nl/assets/food-kit) | Kenney | CC0 |
| Ton | [Survival Kit](https://kenney.nl/assets/survival-kit) | Kenney | CC0 |
| Tuinkabouter | [Gnome](https://poly.pizza/m/Yy3yuQ4l6r) | Polygonal Mind | CC0 |
| Sproeivliegtuigje | [Airplane](https://poly.pizza/m/8VysVKMXN2J) | Poly by Google | CC BY 3.0 |
| Vuurpijl | [Firework](https://poly.pizza/m/7ZuN5uYCrbf) | Josh Graham | CC BY 3.0 |
| Lucht, aarde | [Kloofendal Partly Cloudy](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky), [Brown Mud 03](https://polyhaven.com/a/brown_mud_03), [Rocks Ground 05](https://polyhaven.com/a/rocks_ground_05) | Poly Haven | CC0 |
| Stappen, doek, steen, kraak | RPG Audio, Impact Sounds | Kenney | CC0 |
| Menusymbool | [game-icons.net](https://game-icons.net) | Delapouite | CC BY 3.0 |
| three.js, meshoptimizer | | | MIT |

Geluiden van Freesound (geknipt en even hard gemaakt; ook in `assets/geluid/bronnen.json`):

| Bestand | Opname | Maker | Licentie |
|---|---|---|---|
| au1 | [Voice_AdultMale_PainGrunts_18.wav](https://freesound.org/people/MrFossy/sounds/547197/) | MrFossy | CC0 |
| au2 | [Voice_AdultMale_PainGrunts_07.wav](https://freesound.org/people/MrFossy/sounds/547205/) | MrFossy | CC0 |
| au3 | [Voice_AdultMale_PainGrunts_15.wav](https://freesound.org/people/MrFossy/sounds/547198/) | MrFossy | CC0 |
| fluit | [rocket-whistle2.wav](https://freesound.org/people/ReadeOnly/sounds/186931/) | ReadeOnly | CC0 |
| inslag | [rock_hit_impact_dirt_01062026](https://freesound.org/people/Artninja/sounds/841240/) | Artninja | CC BY 4.0 |
| juich | [AF Crowd Cheer  Natural Ending.wav](https://freesound.org/people/mglennsound/sounds/678541/) | mglennsound | CC0 |
| klang | [Shield Bash Impact](https://freesound.org/people/Hybrid_V/sounds/319590/) | Hybrid_V | CC BY 4.0 |
| knal | [custom_short_explosion_impact_sound](https://freesound.org/people/Artninja/sounds/750822/) | Artninja | CC BY 4.0 |
| motor | [car_idle_ext_loop.wav](https://freesound.org/people/AndrewAlexander/sounds/369054/) | AndrewAlexander | CC0 |
| pan | [Hit with frying pan.mp3](https://freesound.org/people/Whiprealgood/sounds/529567/) | Whiprealgood | CC0 |
| plof | [Thud.ogg](https://freesound.org/people/egomassive/sounds/536766/) | egomassive | CC0 |
| plons | [33_Splash.wav](https://freesound.org/people/Atrius1/sounds/470164/) | Atrius1 | CC0 |
| sfeer | [Forest quiet atmosphere with some birds](https://freesound.org/people/felix.blume/sounds/414098/) | felix.blume | CC0 |
| splat | [Jelly Falling Onto Plate 2.wav](https://freesound.org/people/lolamadeus/sounds/181911/) | lolamadeus | CC0 |
| val | [Bodyfall](https://freesound.org/people/magnuswaker/sounds/614064/) | magnuswaker | CC0 |
| vliegtuig | [Bi-plane flyby.wav](https://freesound.org/people/itinerantmonk108/sounds/648720/) | itinerantmonk108 | CC0 |
| vuur | [Fire Crackling](https://freesound.org/people/StevenMyat_/sounds/676385/) | StevenMyat_ | CC0 |
