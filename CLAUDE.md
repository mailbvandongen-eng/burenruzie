# Burenruzie — werkinstructie

Volg de standaard werkwijze in `/root/.claude/CLAUDE.md`. Aanvullend:

- **Wat het is:** eigen spel (geen kloon): twee gezinnen, twee huizen in doorsnede, kaarten als wapens. Ontwerp in `ONTWERP.md`, fasen in `PLAN.md`. Opdracht van Bob van 19-12-2026 (fasen 0–5, per fase plan met keuzes, tests groen, schermafbeeldingen, versie).
- **Keuzes van Bob (19-12):** naam Burenruzie; elke beurt 3 nieuwe kaarten; 60 s per beurt. Na 4.0: geen kabouter, geen stoeptegel; huizen dichter bij elkaar; niet iedereen binnen; ramen om door te gooien; besturing: rechtermuisknop / lang drukken = aanvallen; walkietalkie-aanvallen uit de lucht (zie 4.1.0).
- **Versie:** bovenaan `src/versies.js` (semver). `tools/versie.mjs` draait vóór elke commit (`.git/hooks/pre-commit`; na een verse clone opnieuw: `printf '#!/bin/sh\nnode tools/versie.mjs && git add index.html versie.json\n' > .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit`).
- **Updates:** `versie.json`; oranje bolletje op de menuknop, nooit vanzelf herladen. Lopend spel in localStorage `burenruzie-spel` (spellen uit Beleg worden netjes geweigerd).
- **Testen vóór live:** `node tools/test.mjs`, `node tools/speel.cjs`, `node tools/kijk.cjs` (server op 8790). Schermafbeeldingen zelf bekijken.
- **Beeld en geluid:** alleen echte modellen (Kenney, Poly Pizza CC0/CC BY) en opnames (Freesound, Kenney); bron in README én Makers. Bronbestanden in `/root/data/burenruzie-bron` (niet in /tmp: die is klein).
- **Teksten:** geen uitleg of meldingen in beeld tijdens het spelen zonder akkoord van Bob. Kaarten zijn alleen plaatjes.
- **Voorspelbaar:** alle toeval via `spel.rnd()`; de herhaling speelt exact hetzelfde (test). Instorten in hele pixels.
- **Publiceren:** push naar `main` → GitHub Pages. bobvindt.nl/burenruzie/ via de router in `/root/apps/bobvindt`; /beleg/ stuurt door.
