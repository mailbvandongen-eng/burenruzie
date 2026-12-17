# Beleg

Een spel om de beurt voor de telefoon. Twee kampen staan op een heuvelland in de middeleeuwen. Om de beurt kies je een strijder: je loopt een stukje, mikt met je vinger en schiet. Waar een schot inslaat, verdwijnt de grond. Met goud koop je een katapult, een blijde (een grote werparm), een muur of een extra strijder. Je wint als alle strijders van de ander zijn verslagen of als zijn toren valt.

Live: https://bobvindt.nl/beleg/ (bron: GitHub Pages).

## Spelen

- **Strijders:** ridder (zwaard: slag van dichtbij, duwt weg), schutter (kruisboog: snel en recht, weinig last van wind), barbaar (vuurpot: ontploft, grote krater), magiër (toverbol, en genezen van een eigen strijder).
- **Een beurt:** tik op een eigen strijder om te kiezen (alleen vóór het lopen). Lopen met ◀ ▶, springen met de springknop. Richten: zet je vinger op de strijder en sleep. De richting is de hoek, de lengte is de kracht. Je ziet alleen het begin van de baan. Loslaten = schieten.
- **Wind:** bovenin; verschilt per beurt.
- **Goud:** 10 per beurt, 15 extra als je een strijder bij de bron in het midden hebt. Daarbij de helft van de schade die je doet, en 20 per verslagen strijder.
- **Winkel (muntknop):** katapult 40, blijde 75 (voor het volgende schot), muur 25 (tik waar hij moet staan), strijder 60 (kies welke).
- **Toren:** 250 punten. Ontploffingen vlakbij en zwaardslagen tegen de toren kosten punten. Bij 0 valt de toren en win je.
- **Tegen de computer:** makkelijk, normaal of moeilijk. De computer rekent met dezelfde natuurkunde en mikt slordiger op makkelijk.
- **Samen op één telefoon:** na elke beurt verschijnt het schild van wie aan zet is; tik en geef de telefoon door.
- Het spel wordt bij elke beurt bewaard. Na herladen: "Verder spelen".

## Bouwen en testen

Alles is gewone JavaScript (ES-modules), zonder bouwstap.

| Wat | Hoe |
|---|---|
| Lokaal spelen | `python3 -m http.server 8790 --bind 127.0.0.1` en open http://127.0.0.1:8790/ |
| Regels en computer testen | `node tools/test.mjs` (ook drie hele potjes computer tegen computer) |
| In de browser spelen | `node tools/speel.cjs` (lopen, richten, schieten, computerbeurt, kopen, muur, herladen) |
| Schermafbeeldingen | `node tools/kijk.cjs` (staand/liggend), `node tools/dichtbij.cjs` (close-ups, donker menu) |
| Versie en cache | `node tools/versie.mjs` (draait vóór elke commit via `.git/hooks/pre-commit`) |
| Icoon | `node tools/icoon.cjs` (de echte blijde uit de Castle Kit) |
| Modellen opnieuw | downloads naar `/tmp/beleg-dl` (zie hieronder), dan `node tools/modellen.mjs` |
| Geluiden opnieuw | `python3 -I tools/haalgeluid.py /tmp/beleg-dl/fs naam:id …`, dan `bash tools/geluiden.sh` |
| Beelden opnieuw | `python3 -I tools/beelden.py` |
| Iconen opnieuw | `node tools/iconen.mjs` |

## Bestanden

- `src/wereld.js`: het veld (raster van 2000 × 900, lucht/aarde/steen/toren), kraters, opslaan.
- `src/regels.js`: spelregels en natuurkunde (wind, zwaarte, schade, goud, beurten). Puur rekenwerk, ook in Node te testen.
- `src/ai.js`: de computerspeler.
- `src/beeld.js`: three.js: veld (vooraf uitgerekende textuur, achterwand), lucht, heuvels, figuren, torens, stof en vuur.
- `src/main.js`: knoppen, aanraken, beurten, opslaan, updates.
- `src/versies.js`: versienummer en "Wat is er nieuw".

## Bronnen

| Wat | Bron | Maker | Licentie |
|---|---|---|---|
| Strijders met 76 bewegingen | [KayKit Adventurers 1.0](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0) | Kay Lousberg | CC0 |
| Torens, vlaggen, katapult, blijde, bomen, burcht | [Castle Kit 2.0](https://kenney.nl/assets/castle-kit) | Kenney | CC0 |
| Bron, bomen, hek, kar | [Fantasy Town Kit](https://kenney.nl/assets/fantasy-town-kit) | Kenney | CC0 |
| Lucht | [Kloofendal 48d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) | Greg Zaal, Jarod Guest | CC0 |
| Aarde | [Brown Mud 03](https://polyhaven.com/a/brown_mud_03) | Poly Haven | CC0 |
| Steen | [Rocks Ground 05](https://polyhaven.com/a/rocks_ground_05) | Poly Haven | CC0 |
| Iconen | [game-icons.net](https://game-icons.net) | Lorc, Delapouite, Carl Olsen, Heavenly Dog, Zeromancer, Willdabeast, Sbed | CC BY 3.0 |
| Munten, kraak, stappen, steen, doek | [RPG Audio](https://kenney.nl/assets/rpg-audio), [Impact Sounds](https://kenney.nl/assets/impact-sounds) | Kenney | CC0 |
| three.js, meshoptimizer | | | MIT |

Geluiden van Freesound (bewerkt: geknipt, uitgefaded, even hard gemaakt; gegevens ook in `assets/geluid/bronnen.json`):

| Bestand | Opname | Maker | Licentie |
|---|---|---|---|
| boog | [Bow Release (Bow and Arrow) 2](https://freesound.org/people/Ali_6868/sounds/384916/) | Ali_6868 | CC0 |
| pijl | [Arrow Flying 1](https://freesound.org/people/Ali_6868/sounds/384907/) | Ali_6868 | CC0 |
| pijlhout | [ARROW_WOOD_IMPACT_SINGLE_ARCHERY_01](https://freesound.org/people/JoeDinesSound/sounds/534956/) | JoeDinesSound | CC0 |
| katapult | [catapult.wav](https://freesound.org/people/cetsoundcrew/sounds/521321/) | cetsoundcrew | CC BY 4.0 |
| inslag | [rock_hit_impact_dirt_01062026](https://freesound.org/people/Artninja/sounds/841240/) | Artninja | CC BY 4.0 |
| knal | [custom_short_explosion_impact_sound](https://freesound.org/people/Artninja/sounds/750822/) | Artninja | CC BY 4.0 |
| plof | [Thud.ogg](https://freesound.org/people/egomassive/sounds/536766/) | egomassive | CC0 |
| plons | [33_Splash.wav](https://freesound.org/people/Atrius1/sounds/470164/) | Atrius1 | CC0 |
| val | [Bodyfall](https://freesound.org/people/magnuswaker/sounds/614064/) | magnuswaker | CC0 |
| juich | [AF Crowd Cheer  Natural Ending.wav](https://freesound.org/people/mglennsound/sounds/678541/) | mglennsound | CC0 |
| klang | [Shield Bash Impact](https://freesound.org/people/Hybrid_V/sounds/319590/) | Hybrid_V | CC BY 4.0 |
| vuur | [Fire Crackling](https://freesound.org/people/StevenMyat_/sounds/676385/) | StevenMyat_ | CC0 |
| au1 | [Voice_AdultMale_PainGrunts_18.wav](https://freesound.org/people/MrFossy/sounds/547197/) | MrFossy | CC0 |
| au2 | [Voice_AdultMale_PainGrunts_07.wav](https://freesound.org/people/MrFossy/sounds/547205/) | MrFossy | CC0 |
| au3 | [Voice_AdultMale_PainGrunts_15.wav](https://freesound.org/people/MrFossy/sounds/547198/) | MrFossy | CC0 |
| hoorn | [medieval horn by kris klavenes .wav..wav](https://freesound.org/people/klavo1985/sounds/402753/) | klavo1985 | CC0 |
| sfeer | [Forest quiet atmosphere with some birds](https://freesound.org/people/felix.blume/sounds/414098/) | felix.blume | CC0 |
