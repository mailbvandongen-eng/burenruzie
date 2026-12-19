# Burenruzie

Twee gezinnen, twee huizen naast elkaar in een Nederlandse nieuwbouwwijk, een schutting ertussen. Om de beurt doe je de buren zo veel mogelijk pijn met rare kaarten. Alles kan kapot en stort in. Wie in de sloot valt, is af.

Live: https://bobvindt.nl/burenruzie/ (bron: GitHub Pages). Het ontwerp staat in `ONTWERP.md`, het plan in `PLAN.md`.

## Spelen (4.1)

- **Veld:** sloot · stoep · huis Blauw · tuin met schuurtje · schutting · tuin met schuurtje · huis Rood · stoep · sloot (1500 breed). Materialen: baksteen (taai), kalkzandsteen, hout (brandt), glas (worpen gaan erdoor en breken het), dakpannen, karton, tegels. Wat nergens meer aan vastzit, valt als één brok.
- **Gezinnen:** vader (duwt harder), moeder (gooit verder), puber (snel, springt hoog), opa/oma (taai, valt zacht). Ze beginnen gemengd: hooguit twee binnen, de rest in de tuin, op het schuurtje of op het dak. Wie af is, wordt met de ambulance opgehaald.
- **Een beurt:** één gezinslid, 60 seconden, 3 kaarten (altijd minstens één die pijn doet), één spelen. De eerste pijnkaart is al gekozen.
- **Besturing (voor alles hetzelfde):** kies een kaart, wijs een plek aan; groen vizier = kan, rood = kan niet.
  - Laptop: muis wijzen, **rechtermuisknop = aanvallen**, linkermuisknop = lopen. Wieltje = zoomen.
  - Telefoon: tik = lopen, **lang drukken = vizier** (schuif, het vizier staat boven je vinger), loslaten = aanvallen; loslaten op je eigen figuur = toch niet. Twee vingers = zoomen.
  - Linksonder een hint zonder tekst: muis met gekleurde rechterknop, of vinger die vasthoudt.

| Kaart | Wat |
|---|---|
| Vuurpijl | figuur gooit hem naar je punt (wind telt), knalt, vonken steken in brand |
| Frikandel speciaal | licht, waait mee, gladde plek |
| Gasfles | stuitert, ontploft na 2,5 s, grote krater en vuur |
| Koekenpan | wijs een buur naast je aan: klap |
| Verhuisdoos | wijs een plek in de buurt aan: schuilplek |
| Knokploeg | wijs een kant aan: 3 man van de schoonfamilie, slaan iedereen, trappen deuren in |
| Robotstofzuiger | wijs een kant aan: rijdt, ook trappen op, ontploft tegen iemand of na 7 s |
| Sproeivliegtuigje | walkietalkie: vliegt over je punt en laat barbecuevuur vallen |
| Afvalhelikopter | walkietalkie: hangt boven je punt, laat 3 vuilnisbakken vallen; stinkwolk maakt 3 beurten ziek |
| Pakketdrone | walkietalkie: 4 pakketjes die ontploffen |
| Wasmachine | walkietalkie: helikopter laat een wasmachine vallen: zware klap |

- **Herhaling:** na veel schade of als iemand afgaat: snel door tot de eerste klap, dan vertraagd (filmstroken).
- **Winnen:** het hele gezin van de ander is weg, of zijn naambordje valt (de voorgevel is grotendeels weg). Na 12 rondes gaan de sluizen open.

## Bouwen en testen

| Wat | Hoe |
|---|---|
| Lokaal spelen | `python3 -m http.server 8790 --bind 127.0.0.1` |
| Regels en computer | `node tools/test.mjs` (o.a. instorten, kaarten, herhaling exact gelijk, drie potjes computer tegen computer) |
| In de browser | `node tools/speel.cjs` (laptop: klikken, wijzen, rechtermuisknop, afvalhelikopter; telefoon: lang drukken, robotstofzuiger, tikken; computerbeurt, herladen) |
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
| Sproeivliegtuigje | [Airplane](https://poly.pizza/m/8VysVKMXN2J) | Poly by Google | CC BY 3.0 |
| Vuurpijl | [Firework](https://poly.pizza/m/7ZuN5uYCrbf) | Josh Graham | CC BY 3.0 |
| Helikopter | [Helicopter](https://poly.pizza/m/eb7b31pjGtQ) | jeremy | CC BY 3.0 |
| Drone | [Drone](https://poly.pizza/m/3Ae_y67lzvd) | Silly Fear | CC BY 3.0 |
| Vuilnisbak | [Trashcan Large](https://poly.pizza/m/eYNKnGlhon) | Quaternius | CC0 |
| Wasmachine | [Washing Machine](https://poly.pizza/m/UFxsKNSl8W) | Quaternius | CC0 |
| Vuilniszak | [Trash Bag](https://poly.pizza/m/jYrMKg2Q7C) | Quaternius | CC0 |
| Gasfles | [Propane Tank](https://poly.pizza/m/Fsk9PE6o74) | CreativeTrio | CC0 |
| Robotstofzuiger | [Roomba](https://poly.pizza/m/5WERTPcyIMn) | Poly by Google | CC BY 3.0 |
| Walkietalkie | [Walkie talkie](https://poly.pizza/m/aYdn7ZZaYqa) | Poly by Google | CC BY 3.0 |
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
