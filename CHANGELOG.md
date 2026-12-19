# Changelog Burenruzie (eerder Beleg)

## 4.1.0 · 19 december 2026
- Op aanwijzing van Bob: één besturing voor alles (kaart kiezen, punt aanwijzen; laptop rechtermuisknop, telefoon lang drukken; lopen = klikken/tikken), hint zonder tekst; figuur mikt zelf op het punt (wind telt).
- Walkietalkie-aanvallen met camera naar het toestel: afvalhelikopter (vuilnisbakken, stinkwolk maakt ziek), pakketdrone, wasmachine, sproeivliegtuigje. Nieuw: gasfles, robotstofzuiger. Weg: kabouter, stoeptegel.
- Huizen dichter bij elkaar (veld 1500); gezinsleden beginnen gemengd (tuin, schuurtje, dak, hooguit twee binnen); worpen gaan door ramen.
- Herhaling: snel door tot de eerste klap, dan vertraagd. Computerbeurt kan niet meer vastlopen (regressie: rijder zonder doel). Korte tik wordt gemeten met de echte tijd van de aanraking.
- Nieuw icoon: koekenpan. Getest: tools/test.mjs (77), tools/speel.cjs (laptop + telefoon, lokaal en live).

## 4.0.0 · 19 december 2026
- Nieuw spel Burenruzie (fase 1 uit ONTWERP.md): twee huizen in doorsnede met materialen en instorting, sloten, schuurtjes, schutting; gezinnen van 4 met eigen eigenschappen (Kenney Mini Characters); kaarten (3 per beurt uit een stapel van 20): tuinkabouter, stoeptegel, frikandel speciaal, vuurwerk, koekenpan, verhuisdoos, knokploeg, sproeivliegtuigje; vuur, gladde plekken, ambulance, naambordje, sudden death (sluizen open).
- Alle middeleeuwse onderdelen weg.
- Getest: tools/test.mjs, tools/speel.cjs, schermafbeeldingen.

## 3.0.0 · 18 december 2026
- Op aanwijzing van Bob: geen geld/winkel; wapens kiezen vóór het spel (pistool altijd + 1–2 uit granaat, bazooka, kanon; vier uitgegrijsd voor later); beurten van 1 minuut met één schot; tik op de grond om te lopen; mikken door je strijder te spannen (band, pijl, vizier, begin van de baan); camera volgt het schot en blijft bij de inslag; vertraagde herhaling bij ≥ 40 schade of een verslagen strijder; gemetselde schuilblokken op het veld.
- Computer: kiest plek en schot, loopt (hooguit 2 sprongen), mikt zichtbaar, schiet één keer. Rent niet meer terug, springt niet meer de hele beurt.
- Wapens van Kenney (Blaster Kit, Pirate Kit).
- Getest: tools/test.mjs (o.a. herhaling eindigt precies zo, computer springt ≤ 2×), stresstest 12 potjes, tools/speel.cjs, schermafbeeldingen.

## 2.0.0 · 18 december 2026
- De actiebeurt (op verzoek van Bob: besturing onbegrijpelijk, iconen verwarrend, te weinig actie, te veel een kloon). Elke beurt 15 seconden zelf sturen; stuurknop links, één aanvalsknop rechts met het echte wapen, vanzelf mikken of zelf mikken.
- Vijanden slaan terug, duiken weg en blokken; torens schieten zelf. Kamp tussen de beurten voor kiezen en kopen; voorraad voor katapult, blijde en muur.
- Losse symbolen vervangen door plaatjes van de echte modellen; alleen menu en munt nog als symbool.
- Computer speelt live (rent, schiet, geneest, trekt terug).
- Getest: tools/test.mjs (63 controles, drie potjes computer tegen computer), stresstest 20 potjes, tools/speel.cjs (alle bediening in Chromium op iPhone-formaat), schermafbeeldingen staand donker en liggend licht.

## 1.0.0 · 18 december 2026
- Eerste versie: twee kampen, vier soorten strijders, kraters, wind, goud en winkel (katapult, blijde, muur, strijder), toren met vlag.
- Tegen de computer (drie niveaus) of samen op één telefoon. Spel wordt per beurt bewaard.
- Getest: `tools/test.mjs` (50 controles, drie hele potjes computer tegen computer, stresstest 40 potjes), `tools/speel.cjs` (echte bediening in Chromium op iPhone-formaat), schermafbeeldingen staand/liggend en licht/donker.
