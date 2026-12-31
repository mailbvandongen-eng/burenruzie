# Kort Lontje (map en repo heten nog burenruzie) — werkinstructie

Volg de standaard werkwijze in `/root/.claude/CLAUDE.md`. Aanvullend:

- **Wat het is (sinds 8.0.0, 30-12):** oudejaarsavond in klei, familie/buren/kinderen in de achtertuin tegen de ME in de speeltuin. Bob wil weg van Worms en van de standaard-vormgeving: alle beelden uit één kleibouwdoos (`tools/klei`), menu's zijn dingen uit de straat. Geen losse modellen of iconen uit andere stijlen erbij.
- **Keuzes van Bob:** geen euro's, geen formulieren, geen tuinkabouter, tuinslang of bladblazer; één balk (lont) van 100 naar 0; veel vuur en explosies; namen altijd leesbaar. Kinderen krijgen geen vuurwerk.
- **Openbaar:** geen echte namen, straatnaam of foto's in de repo. Figuren heten f01-f11; namen staan alleen op het toestel.
- **Gebouwen technisch:** `spel.grond` = aarde/steen, `spel.m` = grond + wat hard is (3). `bouw.weg` = gatenmasker. Vast spul krijgt gaten (`hap`), losse spullen vliegen weg (`blaasWeg`), er blijft nooit puin liggen (Bob 31-12). Splinters zijn alleen beeld, dus geen invloed op de herhaling. Nieuwe onderdelen in `tuinPlan` of `pleinPlan` (bouw.js). Bob wil de tuin als toneel: van het huis alleen de buitenmuur, tuin met schutting hooguit een derde van het veld (test). Altijd ook bekijken hoe het veld eruitziet na tien klappen.
- **Versie:** bovenaan `src/versies.js` (semver). `tools/versie.mjs` draait vóór elke commit (`.git/hooks/pre-commit`; na een verse clone opnieuw: `printf '#!/bin/sh\nnode tools/versie.mjs && git add index.html versie.json\n' > .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit`).
- **Updates:** `versie.json`; oranje bolletje op de menuknop, nooit vanzelf herladen. Lopend spel in localStorage `burenruzie-spel` (`versie: 14`; oudere spellen worden netjes geweigerd).
- **Testen vóór live:** `node tools/test.mjs`, `node tools/speel.cjs`, `node tools/potje.cjs`, `tools/alles.sh` (server op 8790). De testbrowser (swiftshader) haalt maar ~4 beelden/s; de lus rekent met stappen tot 0,25 s, dus het spel loopt dan wel op tempo. Schermafbeeldingen zelf bekijken.
- **Beelden:** zie `tools/klei` en README; altijd met geheugengrens. Nooit commentaar midden in een regel plakken in main.js/regels.js; altijd `node --check`.
- **Geluid:** alleen echte opnames (Freesound CC0/CC BY, Kenney); bron in `assets/geluid/bronnen.json`.
- **Teksten:** geen uitleg of meldingen in beeld tijdens het spelen zonder akkoord van Bob. Wapens zijn plaatjes met naam in het menu.
- **Computer:** nooit valsspelen: alleen `spel.loop/spring/kiesWapen/zetDoel/vuur`, zelfde tijd; fouten per niveau in `NIVEAU` (`src/ai.js`).
- **Voorspelbaar:** alle toeval via `spel.rnd()`; de herhaling speelt exact hetzelfde (test). Instorten in hele pixels.
- **Publiceren:** push naar `main` → GitHub Pages. bobvindt.nl/kortlontje/ via de router in `/root/apps/bobvindt`; /burenruzie/ toont hetzelfde spel, /beleg/ stuurt door. Verandert de spelregel of stand: `versie` (regels.js, main.js) en `v` (online.js) ophogen en eerst de onlineserver bekijken.
