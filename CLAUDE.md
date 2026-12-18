# Beleg — werkinstructie

Volg de standaard werkwijze in `/root/.claude/CLAUDE.md`. Aanvullend voor dit spel:

- **Wat het is (3.0, op Bobs aanwijzing 18-12):** om de beurt, 1 minuut per beurt, één schot. Pistool altijd + 1–2 gekozen wapens (granaat, bazooka, kanon; de rest uitgegrijsd 'later'). Tik op de grond = lopen, je strijder spannen = mikken (band, pijl, vizier). Camera volgt het schot, vertraagde herhaling bij grote schade (`momentopname`/`terugNaar` in regels.js, de natuurkunde is voorspelbaar). Schuilblokken (soort 4) op het veld. Geen geld, geen winkel. Eigen naam, figuren en beeld.
- **Bob over 1.0 en 2.0:** besturing onbegrijpelijk, losse symbolen en geld verwarrend, stuurknop 'een drama', computer die terugrent en blijft springen. Daarom: tik-lopen, spannen-mikken, plaatjes van echte modellen (`beeld.plaatje`), computer loopt hooguit naar één plek en springt hooguit 2× (test in tools/test.mjs).
- **Versie:** bij elke wijziging die spelers merken bovenaan `src/versies.js` een versie toevoegen (semver, korte uitleg in gewone taal). `tools/versie.mjs` draait vóór elke commit (`.git/hooks/pre-commit`, niet in git: na een verse clone opnieuw neerzetten met `printf '#!/bin/sh\nnode tools/versie.mjs && git add index.html versie.json\n' > .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit`).
- **Updates:** de app kijkt bij openen, bij terugkomen en elk halfuur naar `versie.json`. Bij een hoger nummer: oranje bolletje op de menuknop en "Nieuwe versie · bijwerken" bovenaan het menu en het beginscherm. Nooit vanzelf herladen. Het lopende spel staat in localStorage (`beleg-spel`) en blijft bewaard.
- **Testen voor live:** `node tools/test.mjs`, `node tools/speel.cjs`, `node tools/kijk.cjs` en `node tools/dichtbij.cjs` (lokale server op poort 8790). Schermafbeeldingen zelf bekijken.
- **Beeld:** alleen echte modellen (KayKit, Kenney), texturen (Poly Haven) en geluiden (Freesound, Kenney). Bron, maker en licentie in README én in het Makers-scherm.
- **Teksten:** geen uitleg of meldingen in beeld tijdens het spelen zonder akkoord van Bob.
- **Alleen pistool is te zwak** op dit heuvelland (potjes eindigen niet): daarom altijd minstens één extra wapen.
- **Prestaties:** het veld wordt vooraf uitgerekend in `vulVeld` (beeld.js); niet terug naar lussen in de shader.
- **Publiceren:** push naar `main` → GitHub Pages. bobvindt.nl/beleg/ gaat via de router in `/root/apps/bobvindt`.
- **Volgende stap (stap 2):** online tegen vrienden (zet doen, seintje naar de ander). Nog niet gebouwd.
