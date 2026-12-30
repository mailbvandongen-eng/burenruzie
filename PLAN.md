# Plan Burenruzie

Opdracht van Bob (19-12-2026). Ontwerp: `ONTWERP.md`.

- [x] **Fase 0:** ontwerp, akkoord (naam Burenruzie, elke beurt 3 nieuwe kaarten, 60 s).
- [x] **Fase 1 (4.0.0):** huizen in het raster met instorting, twee gezinnen, 6 kaarten + knokploeg + sproeivliegtuigje, trekken en spelen, tegen de computer en samen op één telefoon; middeleeuwen weg.
- [ ] **Fase 2:** tegelijk plannen (testvlag naast om de beurt, Bob kiest), alle kaarten uit het ontwerp, herhaling van de chaos, kaarten die op elkaar inwerken.
- [ ] **Fase 3:** computerspeler met drie karakters; 50 potjes per combinatie; balans.
- [ ] **Fase 4:** gevoel: hit-stop, rondvliegend meubilair, tuimelen, reacties, eindscherm met instortend huis; instorten sneller (piek nu ~20 ms).
- [ ] **Fase 5:** potje = zaad + lijst zetten, byte-voor-byte opnieuw af te spelen; basis voor online via een Cloudflare Worker.

- [x] **5.0.0 (20-12):** op opdracht van Bob herontwikkeld naar een 2D-spel om de beurt (eiland, teams van 4, artilleriebesturing, 8 wapens, helikopter en luchtaanval, computer op 3 niveaus). Fasen 2–5 hierboven horen bij het oude huizenontwerp en liggen stil.
- [x] **6.0.0 (20-12), stap 1 slopen bij de buren:** percelen, huizen van onderdelen (Planck.js), brokstukken, instorten, euro's, winnen op schade.
- [x] **6.1.0 (23-12):** stemmen van de gezinnen (eigen opnames van Bob).
- [x] **6.1.1 / 6.2.0 (24–25-12):** vastzittende knop/camera opgelost; controller.
- [x] **6.3.0 (25-12):** online met een WhatsApp-link.
- [x] **7.0.0 (26-12):** nieuwe stijl uit Blender, tuinspullen met prijs.
- [x] **7.1.0 (26-12), fase 1–3 van de opdracht "burenoorlog":** wapens in de handen, besturing, dekking, cartoonstijl.
- [x] **7.2.0 (26-12), fase 4:** vuur en burenwapens. Bob wil geen kabouter, tuinslang of bladblazer. Niet gebouwd uit de opdracht: verfemmer, bloempotkatapult, sprinkler.
- [x] **7.3.0 (26-12), fase 5:** computer: dekking, wapenkeuze, tactische fouten, verschil per niveau (meten met `tools/balans.mjs`).
- [x] **7.3.2 (26-12), fase 6:** volledige testreeks groen (`tools/alles.sh`, nu met `schermen`); opdracht "burenoorlog" klaar op verfemmer, bloempotkatapult en sprinkler na (bewust niet gebouwd).
- [ ] **Rest van stap 2: vuur en rook (zie VERBETERBLAD.md):** eigendommen met waarde (auto voor de deur, schotelantenne, zonnepanelen, duiventil met duiven, schuurtje, trampoline, barbecue, gasfles, caravan), vuur dat overslaat en nasmeult, wijk op de achtergrond (rijtjeshuizen, molen, lantaarns).
- [ ] **Stap 3:** napalm, vuurpijl, walkietalkie-luchtaanval. Vervallen (Bob 26-12): euro's en schadeformulier.

Vroegere versies 1.0–3.0 heetten Beleg (middeleeuwen); die zijn vervangen.

## Voorstel na de nakijkronde (30-12-2026): akkoord Bob, gebouwd in 7.6.0 (behalve uitleg in beeld bij het eerste potje)
Metingen: schade komt voor 44% van vallend puin, 49% van klappen, 6% van vuur; bijna de helft van de beurten heeft een herhaling; wind verschuift een bazookaschot tot ruim 500 en springt elke beurt; gasfles 94, brandbom 28, mestbom 29 per rake klap.
1. Eindscherm: nu alleen een gekleurde rondje. Winnend gezin juichend met namen, stand in potjes, revanche.
2. Vorige schot onthouden: streepje bij de kracht en hoek van dat figuur; wind die geleidelijk verandert.
3. Vuur sterker (brandbom, mestbom), gasfles iets zwakker.
4. Pakketjes uit de lucht (plaatje `kist.png` ligt er al).
5. Sloot tussen de tuinen of diepere kuilen: water als wapen.
6. WhatsApp-kaartje met echt spelbeeld; eerste potje uitleg in beeld zonder tekst.

## 8.0.0 (30-12-2026): oudejaarsavond in klei
- [x] Figuren, wereld, regels, menu's, online.
- [ ] Na Bobs proef: balans kinderen, meer straten, uitleg in beeld bij het eerste potje (alleen na akkoord).
