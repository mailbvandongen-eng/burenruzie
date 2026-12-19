# Burenruzie — werkinstructie

Volg de standaard werkwijze in `/root/.claude/CLAUDE.md`. Aanvullend:

- **Wat het is (sinds 5.0.0, 20-12):** 2D-spel om de beurt van opzij, teams van 4 op een eiland, bediening en gevoel als de klassieke artilleriespellen (opdracht Bob 20-12: "echte Worms-ervaring", maar eigen figuren, omgeving en beeld; geen originele assets). Prioriteit: 1 besturing, 2 beurten, 3 eerlijke computer, 4 banen/explosies, 5 voertuigen, 6 beeld. Huizen/kaarten (4.x, `ONTWERP.md`) zijn vervangen.
- **Eerdere keuzes van Bob (19-12, 4.x):** naam Burenruzie; elke beurt 3 nieuwe kaarten; 60 s per beurt. Na 4.0: geen kabouter, geen stoeptegel; huizen dichter bij elkaar; niet iedereen binnen; ramen om door te gooien; besturing: rechtermuisknop / lang drukken = aanvallen; walkietalkie-aanvallen uit de lucht (zie 4.1.0).
- **Versie:** bovenaan `src/versies.js` (semver). `tools/versie.mjs` draait vóór elke commit (`.git/hooks/pre-commit`; na een verse clone opnieuw: `printf '#!/bin/sh\nnode tools/versie.mjs && git add index.html versie.json\n' > .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit`).
- **Updates:** `versie.json`; oranje bolletje op de menuknop, nooit vanzelf herladen. Lopend spel in localStorage `burenruzie-spel` (`versie: 5`; oudere spellen worden netjes geweigerd).
- **Testen vóór live:** `node tools/test.mjs`, `node tools/speel.cjs`, `node tools/potje.cjs`, `node tools/kijk.cjs` (server op 8790). De testbrowser (swiftshader) haalt maar ~4 beelden/s; de lus rekent met stappen tot 0,25 s, dus het spel loopt dan wel op tempo. Schermafbeeldingen zelf bekijken.
- **Beeld en geluid:** alleen echte modellen (Kenney, Poly Pizza CC0/CC BY) en opnames (Freesound, Kenney); bron in README én Makers. Bronbestanden in `/root/data/burenruzie-bron` (niet in /tmp: die is klein).
- **Teksten:** geen uitleg of meldingen in beeld tijdens het spelen zonder akkoord van Bob. Wapens zijn plaatjes met naam in het menu.
- **Computer:** nooit valsspelen: alleen `spel.loop/spring/kiesWapen/zetDoel/vuur`, zelfde tijd; fouten per niveau in `NIVEAU` (`src/ai.js`).
- **Voorspelbaar:** alle toeval via `spel.rnd()`; de herhaling speelt exact hetzelfde (test). Instorten in hele pixels.
- **Publiceren:** push naar `main` → GitHub Pages. bobvindt.nl/burenruzie/ via de router in `/root/apps/bobvindt`; /beleg/ stuurt door.
