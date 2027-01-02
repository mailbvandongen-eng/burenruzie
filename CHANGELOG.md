# Changelog Kort Lontje (eerder Burenruzie, daarvoor Beleg)

## Tv-versie · 2 januari 2027 (geen nieuw versienummer, de gewone app is niet veranderd)
- `tv.html` + `tv/`: hetzelfde spel voor Bobs Samsung-tv (Chrome 63), met controller of afstandsbediening, muziek, Nederlands en Engels. Online is daar verborgen.
- Bouwen met `node tools/bouw-tv.mjs` (gaat vanzelf bij elke commit), test `node tools/test-tv.mjs`. Snelheid op de echte tv nog niet gemeten.

## 8.5.0 · 31 december 2026
- Veld naar Bobs luchtfoto: `PARK` (parkeerplaats direct achter de tuin), gras, `RUBBER`, `PAD`. 1088 → 1320 breed.
- Hoogte: `DAK` (overkapping tegen het huis), airco als opstapje naar het huisdak, klimtoestel met tweede verdieping, kisten. Auto's, busje en waterkanon zijn massief tot ze wegvliegen (`STAAN`, `staanVlak`).
- Dwarsschutting van 66 naar 33: worpen die de overkant halen vlak erachter van 25% naar 67% (advies, akkoord Bob).
- Vaste startplekken: overkapping, klimtoestel, schommel; de rest verspreid.
- Stand `versie: 14`, online `v: 14`.

## 8.4.0 · 31 december 2026
- Uitgeschakeld = engelvleugels en wegfladderen in plaats van wegrennen met een witte vlag (verzoek Bob). Vleugel uit de bouwdoos (`dingen7.py`), klapwieken in `stapWeg`; de beurt wacht 4 s en de camera kijkt mee (`stand.engel`); eindscherm iets later.
- Uitsparing van de iPhone (opmerking Bob met schermafbeelding): buitenmuur verbreed tot 84, figuren blijven tussen `GRENS_L` en `GRENS_R` (test). Veld 1040 → 1088. Stand `versie: 13`, online `v: 13`.

## 8.3.1 · 31 december 2026
- Controller: rechterstick stuurt de richthoek met een snelheid in plaats van de stand van de stick direct over te nemen (Bob: "heel schokkerig"). Omdraaien pas bij een duidelijke duw opzij. Regressietest in `tools/pad.cjs`.

## 8.3.0 · 31 december 2026
- Akkoord Bob op advies: gaten slaan bij wat vaststaat, wegblazen bij losse spullen, nooit puin dat blijft liggen. In 8.2.0 lagen er na negen klappen 295 losse stukken, waarvan 54 zonder steun in de lucht.
- `bouw.js` herschreven: gatenmasker `weg` (bit 1 decor, bit 2 hard) met `hap`; `kijkSteun` laat los hangende stukken vallen; `blaasWeg` voor losse spullen. Planck.js is eruit, net als brokstukken, kamers, ramen en schade door puin.
- Beeld: gaten en roetranden in de shader (`gaten`-textuur), splinters en wegvliegende stukken alleen in beeld, weg binnen twee tellen.
- Veld 1400 → 1040. Zoom nooit verder dan het veld, camera stopt links, rechts en onder aan de rand. ME-bus, hekje en kliko eruit; het waterkanon blijft.
- Startplekken: op een kort veld kon een figuur zonder plek beginnen; nu altijd vier per kant (test met 60 velden).
- Stand `versie: 12`, online `v: 12`.

## 8.2.0 · 30 december 2026
- Veld opnieuw naar Bobs foto's (verzoek Bob: niet het huis, vooral de tuin; tuin met schutting hooguit een derde van het veld). `tuinPlan`: kopgevel in acht blokken plus plat dak, schutting als decor (`tuinhek`, materiaal `latten`: je staat ervoor, hij gaat wel stuk), poort, grasrand, dwarsschutting (`dwars_*`) die je wel tegenhoudt. `pleinPlan`: haag, grasveld met boom, rubbervloer (`RUBBER`), parkeerplaats (`PARKEER`) met klinkers, grijze straatschutting en de ME.
- Kamers, trap, ramen en meubels zijn uit het spel en uit `assets/klei` (de bron blijft in de bouwdoos). Nieuwe beelden: `tools/klei/dingen6.py`.
- Veld 1500 → 1400; camera stopt aan de rand van het veld. Gezichtje van de ME staat hoger, los van de richtknop.
- Stand `versie: 11`, online `v: 11`.

## 8.1.0 · 30 december 2026
- Nieuwe naam: Kort Lontje (keuze Bob). Adres bobvindt.nl/kortlontje; /burenruzie blijft hetzelfde spel tonen, zodat apps op het beginscherm en oude uitnodigingen blijven werken. Repo, opslagsleutels en onlineserver houden hun naam.
- Vuurwerk opnieuw (verzoek Bob): `cobra` standaard; `kaars`/`kaars3` als soort `straal` met `bal` (live bijsturen via `beurt.straal.hoek`, geen herhaling); `vuurpijl` (`direct`: één druk, inslag → 0,38 s later `bol` → `bolsterren`); `shell` trekt een effect uit `SHELLS` (goud, knetter, vlinder, palm, splitter) en barst net voorbij het hoogste punt (`top`), sterren met `zweef` drijven op de wind; `reus` met `waaier`; `fontein` als object; `random` uit `RANDOM`. Tapen eruit.
- Vallend puin doet hooguit 22 schade per beurt per figuur (een omvallende schommel was dodelijk).
- Camera volgt neerdwarrelende sterren tot op de grond (`zwerm`).
- Stand `versie: 10`, online `v: 10`: oude potjes worden netjes geweigerd.
- Balans gemeten, gewone speler wint: makkelijk 19/24, normaal 12/24, moeilijk 6/24.
- Richtknop en loopknoppen passen nu ook op een scherm van 320 breed.
- Besturing na Bobs proef: één vinger = rondkijken en blijft staan; richten alleen via het figuur, het kruis of de richtknop (`kRicht`); dubbeltik zoomt; gezichtjes aan de rand (`wijs0/1`). Test `tools/vinger.cjs`.
- Veld 2000 → 1500 breed, standaardzicht 780 → 620 (staand 380 → 320); figuren krijgen uitgezoomd een minimale hoogte (`vergroot`).
- Speeltuin groter, met bewegende schommels en draaimolen (`BEWEEGT` in huisbeeld.js), klimtoren waar je op kunt staan.
- Herhaling: camera vast op de grootste klap (`stand.knal`).

## 8.0.0 · 30 december 2026
- Nieuwe richting op verzoek van Bob: weg van Worms en van de standaard-vormgeving. Oudejaarsavond, achtertuin tegen de ME in de speeltuin.
- Beeld: alles van klei, één bouwdoos in Blender (`tools/klei`, uitvoer `assets/klei`). Figuren: 20 houdingen plus lijf en armen los, zodat richten vloeiend draait (`fig_*`, `arm_*`). Oude beelden (Kenney, Poly Haven, Quaternius, Poly Pizza) zijn eruit.
- Teams in `TEAMS` (regels.js), elk met een eigen `ARSENAAL`: familie, kinderen, me. Namen per figuur in `burenruzie-namen`; een lijst "f01=Piet, f02=Riet" plakken in het naamveld vult alles in.
- Nieuwe soorten wapens: `salvo` (kaarsen, eieren, getapet geweer), `tape`, `jet` (waterkanon), `ren` (DAX, charge), zones `gas`, blussen met water. DAX: `laatDax`, één keer per beurt.
- Veld: rijtjeshuis met plat dak, schutting (solide, kan kapot), speeltuin, plein. Geen water en geen sloot meer; de bodem is van steen.
- Uitgeschakeld = witte vlag en wegrennen (geen grafsteen).
- Opmaak helemaal opnieuw (`stijl.css`): startscherm is de schutting, vensters zijn planken, levensbalk is een lont (nog steeds 100 naar 0).
- Stand `versie: 9`; online krijgt elke speler een eigen team (links) en een overkant (rechts, gewoon de ME).
- Tests herschreven: 125 regeltests, browsertests omgezet.

## 7.6.0 · 30 december 2026
- Zes verbeteringen na de nakijkronde, akkoord Bob ("1 t/m 6").
- Vorig schot: `e.vorig` per figuur (hoek, kracht), gele cirkel bij het vizier en streep op de vuurknop; richten begint op de vorige hoek. Wind loopt in stapjes van hooguit 0,4 (`waai`).
- Eindscherm: winnend gezin juicht, namen, stand (`burenruzie-stand`; online telt de kamer), revanche.
- Vuur: vlam 6→9, brandbom 9 vlammen, mestwolk 5→9 per beurt, mestknal 34→44. Gasfles 62→50, straal 66→56. Gemeten met nawerking: brandbom 28→48, mestbom 29→42.
- Pakketjes (`pakketje`, `pakOp`): vanaf beurt 3 ongeveer een op de drie beurten, hooguit twee tegelijk; de computer haalt ze ook.
- Sloot met brug (`maakVeld`, `BRUG_Y`; planken zijn gewone onderdelen). Schutting per kant van twee naar één.
- Uitnodiging: `uitnodiging.jpg` (maken met `tools/uitnodiging.cjs`).
- Figuren zweefden 10 eenheden boven de grond (lege rand in de plaatjes); gras daarom lager.
- Stand is `versie: 8`. Online moet iedereen in een kamer dezelfde versie hebben (`v` in `hallo`), anders reden `oud`.

## 7.5.1 · 30 december 2026
- Nakijkronde op verzoek van Bob. Hersteld, elk met een regressietest:
  - Herhaling speelde het schot na en ging met dát resultaat verder: helikopterbom weg, tweede shotgunschot opnieuw, weglopen teruggedraaid (bijna de helft van de beurten heeft een herhaling). Nu wordt de echte stand bewaard en teruggezet; helikopter krijgt geen herhaling.
  - Beurtvolgorde liep via de lijst levenden: na een dode sloeg er iemand over.
  - Hervatten (opslag en elke onlinebeurt) koos de volgende figuur in plaats van dezelfde; online klopte dat niet met wie volgens de server aan de beurt was.
  - Springen terwijl je tegen een muurtje staat lukte nooit (0 van 60). Nu langs de muur omhoog en eroverheen.
  - Menu of wijzigingen open: spel staat stil (behalve online).
- Nieuwe test `tools/herhaling.cjs`.

## 7.5.0 · 29 december 2026
- Op verzoek van Bob: eigen gezinnen met eigen namen, en tegen elkaar spelen met een code via WhatsApp.
- `src/gezin.js`: venster "Mijn gezin / De buren", bewaard in `burenruzie-gezin` en `burenruzie-buren`; alles van een ander toestel gaat door `schoonGezin`. `new Spel({ gezinnen })`.
- Online: kamercode van 5 tekens (oude links van 12 blijven werken), code, link of heel WhatsApp-bericht plakken kan (`leesCode`). Nodig omdat een link op de iPhone in Safari opent en niet in de app op het beginscherm.
- Server (`online/worker.js`): gezin per speler, kant kiezen (`plek`), starten kan pas met iemand aan beide kanten.
- Twee spelers in één team: om en om een figuur, elk uit zijn eigen gezin.
- Namen boven de figuren (Bob: "je moet de namen ook kunnen lezen"): minstens 15 punten bij elke zoom, wit met teamrand, schuiven boven elkaar (`zetNamen` in beeld.js). Waren zo'n 9 punten. Rechtop staat de gezinsnaam onder de balk.
- Nieuwe test `tools/gezin.cjs`.

## 7.4.0 · 26 december 2026
- Op verzoek van Bob: euro's uit beeld (bovenbalk en zwevende bedragen) en geen schadeformulier. Per gezin één balk van 100 naar 0 (`spel.leven(team)`).
- Winnen: balk van de buren op 0. Noodrem na 20 rondes (was 10): volste balk wint, niet meer de minste huisschade.
- Bovenbalk vangt geen tikken en klikken meer op: je richt en schiet er doorheen (controle in `tools/schermen.cjs`).
- Intern houdt `bouw.js` nog een prijs per onderdeel bij als maat voor "zware klap" (slow motion, herhaling); de speler ziet die niet.

## 7.3.2 · 26 december 2026
- Fase 6 (alles testen op mobiel en desktop). Gevonden op schermafbeeldingen: wapenknop over ▶ bij 360 breed, afgekapte teamnaam en bedrag bij 440 breed, witte zoekraket onzichtbaar, kopjes tegen de knoppen.
- Nieuwe test `tools/schermen.cjs`: zes schermformaten, knoppen in beeld, minstens 44 px en nergens over elkaar. Zit in `tools/alles.sh`.

## 7.3.1 · 26 december 2026
- Helikopter vanuit een kamer of onder een boom begint boven het dak (stortte direct neer op het plafond). Regressietest in test.mjs.

## 7.3.0 · 26 december 2026
- Fase 5 van Bobs opdracht: computertegenstander en balans. Vooral `src/ai.js`.
- Gemeten beginstand (7.2.0): bazooka in ruim 80% van de beurten, makkelijk liep nooit, moeilijk won 8 van 8. Nieuw meetprogramma: `node tools/balans.mjs [potjes] [zaad] [niveau]`.
- Wapens: per beurt een andere greep, straf op de laatste twee wapens, eigen waardering voor burenwapens (`ECHT`). Bazooka nu 35 à 45%.
- Tactische fouten (`fout`: wind, roekeloos, kort, ver, blijf), inschieten op hetzelfde doel, niet beurt na beurt zijn eigen huis raken.
- Lopen: plekken met dekking tellen mee; niets te raken = naar de buren toe; na het schot `terugtrekken()`; weg bij vuur, mest en mijnen.
- Nadenken in stukjes (`*denk()`), zodat het beeld doorloopt. Het duurde op de server ruim een seconde aan één stuk.
- Bereik omhoog: handgranaat 720→830, brandbom 680→880, mestbom 640→860, gasfles 470→680, vuurwerk 820→900 en langer onderweg. De tuinen liggen 900 tot 1200 uit elkaar; de meeste haalden dat niet.
- Test "makkelijk < normaal < moeilijk" gebruikt nu vast toeval en faalt niet meer af en toe.

## 7.2.0 · 26 december 2026
- Fase 4 van Bobs opdracht, op zijn verzoek met vuur en explosies in plaats van tuinslang, bladblazer en kabouter.
- Acht wapens in `WAPENS` (regels.js). Nieuw wapen toevoegen: regel in `WAPENS` + `ARSENAAL`, plaatje `assets/2d/w_*.png`, eventueel `na` (gevolg bij inslag, `naKnal`) of `ding` (voorwerp dat zelf iets doet).
- Vuur (`zones`): schade per beurt aan hout, inboedel en gips (`bouw.brand`), overslaan, doven na 3 beurten, narook. Figuren in het vuur: 6 schade en een sprongetje. Auto en barbecue vatten vlam, auto ontploft na 0,9 s, mestwolk plus vuur = knal.
- Computer overweegt per beurt twee willekeurige burenwapens, plus maaier, brander en knalmat als dat kan.
- Hersteld: luchtaanval naar links liet alle bommen op één plek vallen en miste het doel door de vaart van het vliegtuig (test: beide richtingen binnen 45 px).
- Richtlijn recht en uitschuivend met de kracht (Bob: "gewoon in de richting waarop je wijst maar dan verder"; de gebogen lijn uit 7.1 klapte omlaag bij het laden). Bovenbalk weg tijdens de herhaling. Oever en water achter het eiland.
- Getest: test.mjs (110), speel, pad, vast, online, potje.

## 7.1.0 · 26 december 2026
- Fase 1 t/m 3 van Bobs opdracht "Gameplay, besturing en visuele herziening" (26-12).
- Wapens vasthouden: per figuur 35 mikhoudingen uit Blender (11 richthoeken x bazooka/shotgun/granaat, iets in de handen, wegduiken), handen met IK aan het wapen (`mik_*.webp`).
- Cartoonfilter in `tools/blender/inpakken.py`; achtergrond kleiner, waziger en lichter; donker randje om figuren en spullen; vloeiende kuilranden.
- Vastzitten opgelost: losse spullen, takken en kleine brokken botsen niet; zwaar puin gaat open na 0,45 s duwen. Regressietests (8 van 14 bomen vast voor, 0 na).
- Tuinmuurtjes en dekking (`gedekt`, `dekking` in regels.js): 65 % minder schade achter iets dat vaststaat; computer zoekt een muurtje op.
- Camera blijft bij de inslag; zware klap op 0,28x; de herhaling spoelt niet meer zichtbaar door. Weglooptijd 4 s, telt pas vanaf de inslag.
- Grafsteen met naam. Tuimelen en indeuken bij een treffer.
- Laptop: pijl omhoog/omlaag en W/S richten (was springen).

## 7.0.0 · 26 december 2026
- Nieuwe stijl (Bob: "akkoord, bouw maar" op het proefbeeld van 25-12). Alles gerenderd in Blender (`tools/blender`, beelden in `assets/mooi`, samen 2 MB): lucht, molen, wijk, bodem in doorsnede, gras, acht figuren met 20 houdingen, huisdelen, negen kamers met diepte, inboedel. Nieuwe knoppen en balken.
- 25 spullen in tuin en straat met een prijs (`buiten` in `src/bouw.js`); prijzen zijn schattingen (tweedehands auto/caravan, verder winkelprijs). Gasfles ontploft mee.
- Hersteld: na een klap werden huizen even als grond getekend; bazooka stond achterstevoren; een gemist plaatje hield het laden tegen.
- Opslagversie 7: bewaarde potjes van 6.x worden geweigerd, omdat er spullen bij zijn gekomen.
- Getest: test.mjs (88), speel, pad, vast en online groen; schermafbeeldingen dwars en rechtop, voor en na slopen.

## 6.3.0 · 25 december 2026
- Online met een WhatsApp-link (Bob: "ja, met link via WhatsApp"): 2–4 spelers, geen account. Server `online/worker.js` (Cloudflare Worker, één Durable Object per potje) op burenruzie-online.bobvindt.nl; past in het gratis deel (100.000 verzoeken per dag, een potje kost er grofweg 500; boven de grens stopt het, er komt geen rekening).
- Wie aan de beurt is rekent; anderen krijgen ~12 bewegingen per seconde en spelen het schot na (`spel.volger`). Aan het eind van de beurt laadt iedereen dezelfde stand. Speler 20 s weg of beurt langer dan 100 s: de computer neemt die beurt over op de telefoon van een ander. Potje blijft een week bewaard. Online geen vertraagde herhaling.
- Wapen wees naar rechts als je naar links keek (schermafbeelding Bob).
- Getest: `tools/online.cjs` met twee nagebootste telefoons.

## 6.2.1 · 25 december 2026
- Bob zag weer alleen lucht. Oorzaak: bij draaien meldt de iPhone 'resize' soms voordat de nieuwe hoogte klopt; het tekenvlak bleef dan zo hoog als rechtop en de grond viel onder het scherm. Nu controleert `beeld.kijkMaat()` elk beeld de maat. (De uitleg bij 6.1.1, een gemiste vinger, was een echte fout maar niet de oorzaak van die schermafbeelding.)
- Camera-verschuiving schaalt mee met de zoom; bewaarde zoom hoort bij de echte stand van het beeld; vuurknop schoof over de wapenknop (oude CSS-plek telde mee).
- Getest: `tools/vast.cjs` doet het draaien met een oude hoogte na (gaf eerst hetzelfde beeld als Bobs schermafbeelding) en controleert vijf zooms, dwars en rechtop.

## 6.2.0 · 25 december 2026
- Controller (Bob: "ja, bouw dat in"): `src/gamepad.js` overgenomen uit het steentijdspel (zelfde gedrag: Gamepad-API, ook Safari op iPhone; knoppen voor vingers weg bij controller/toetsenbord, aanraken haalt ze terug; menu's met oranje rand). Indeling: linkerstick/◀▶ lopen, rechterstick richten, A springen, B salto, R2/X kracht en schieten, L1/R1 wapen, Y wapenmenu, ▲▼ zoomen, Start menu; doelkruis met de rechterstick voor zoekraket en luchtaanval; helikopter met de linkerstick, bom met A/R2.
- Test `tools/pad.cjs` met een nagebootste controller (23 controles). speel.cjs: helikopter stijgt eerst en vliegt naar het midden (vloog eerder tegen het huis: terecht neergestort, test stuurde verkeerd).

## 6.1.1 · 24 december 2026
- Bob: "ik loop automatisch uit beeld en kan niet mee naar beneden" (schermafbeelding: alleen lucht). Niet de GameSir (het spel leest geen controller). Oorzaken: (1) loopknop bleef ingedrukt als de knoppen verdwenen terwijl je hem vasthield (einde beurt) → figuur liep de volgende beurt vanzelf; (2) gemist loslaten van een vinger hield de vrije camera vast. Opgelost: alles los bij begin beurt, verbergen van de knoppen, blur/achtergrond; loslaten overal op de pagina telt; vergeten vingers vervallen na 4 s stil; lopen en springen brengen de camera altijd terug.
- Regressietest `tools/vast.cjs` (faalde eerst op beide, nu groen).

## 6.1.0 · 23 december 2026
- Stemmen van de gezinnen: 49 eigen opnames van Bob (namen zoals de kreten uit de klassieke spellen), omgezet naar mp3 (stilte eraf, even hard) in `assets/geluid/stem/`. Gekoppeld aan: begin beurt, schot (granaat, dynamiet/mijn = wegrennen, vuur), luchtaanval (incoming/takecover van de tegenpartij), au (klein/groot), eerste bloed, dood/verdrinken, na de beurt (raak, mis, eigen schade, wraak, lafaard als er niet geschoten is), haast bij 10 s, winnen (flawless/victory + lachen), springen, bom uit de helikopter. Eén stem tegelijk; toonhoogte per figuur en team; stil tijdens de herhaling.
- Spel meldt nu waarom de helikopter neerstort (`neergestort`), voor de test.
- Getest: test.mjs 84 goed; speel.cjs controleert dat alle 49 stemmen laden en tijdens het spelen klinken.

## 6.0.1 · 20 december 2026
- Bob: "besturing werkt niet goed, zoom gaat fout". Gevonden en opgelost: (1) figuren binnen zaten opgesloten en schoten bijna altijd het eigen huis kapot → deuren zijn open voor figuren (masker 5, dicht voor projectielen), achterdeur naar de tuin, trap van de keuken naar boven met trapgat; (2) zoom sprong terug en elke fase had een eigen zoom → één zoom die de speler kiest, per stand bewaard; knijpen zoomt rond de vingers en richt niet meer; (3) camera kon NaN worden door een plons zonder hoogte (puin in de sloot) → hoogte meegegeven en vangnet in de camera.
- Regressietests: van binnen naar de tuin lopen, deur open voor figuren/dicht voor raketten; browsertest knijpen (zoom verandert, blijft, bewaard na herladen, figuur draait niet).

## 6.0.0 · 20 december 2026
- Stap 1 van "slopen bij de buren" (akkoord Bob 20-12): twee percelen in de polder met elk een huis in doorsnede, opgebouwd uit onderdelen met materiaal, sterkte en echte prijs (ambientCG-texturen, Kenney-meubels).
- Brokstukken en instorten met Planck.js; puin blijft liggen; kamers krijgen gaten en storten mee in. Glas laat projectielen door en breekt.
- Elk perceel begint op € 400.000; schade in euro's in de bovenbalk en als zwevend bedrag. Winnen: gezin weg, of na 10 rondes de minste schade.
- Camera: staand dichterbij, beeld schuift onder de bovenbalk.
- Getest: tools/test.mjs (79), tools/speel.cjs (laptop + telefoon), tools/potje.cjs (14 beurten per niveau), tools/huis.cjs, schermafbeeldingen staand/liggend.

## 5.0.0 · 20 december 2026
- Opdracht van Bob: herontwikkeld tot een echt spel om de beurt in de stijl van de klassieke artilleriespellen, met eigen figuren en beeld. Huizen en kaarten zijn weg.
- Nieuwe motor: eiland als pixelraster (aarde, keien, grotten, zwevende eilandjes), vaste natuurkundestap, wind, kraters, wegvliegen, valschade, water = af, stijgend water na 30 beurten. Teams van 4, 45 s per beurt, na het schieten 3 s weglopen.
- Besturing: A/D/pijltjes lopen, spatie springen, muis richten (figuur kijkt mee), linkermuisknop vasthouden = kracht, loslaten = schieten, rechtermuisknop = wapenmenu, 1–5 lont. Telefoon: ◀ ▲ ▶, vinger richt, vuurknop vasthouden. Niets beweegt vanzelf.
- Wapens: bazooka, handgranaat (lont), shotgun (2 schoten), zoekraket, dynamiet, mijn, luchtaanval (vliegtuig neus vooruit, in kijkrichting), helikopter (zelf vliegen, vloeiend keren, één bom). Mijnen en olievaten op het veld.
- Computer op drie niveaus met dezelfde regels; richt en laadt zichtbaar; schiet bij de shotgun ook het tweede schot.
- Beeld: 2D-cartoon met Kenney-figuren en -pakketten, gerenderde wapens van Poly Pizza, achtergrondlagen, golvend water, rook, vuur, brokjes.
- Getest: tools/test.mjs (55), tools/speel.cjs (laptop + telefoon staand/liggend, alles groen), tools/potje.cjs (potjes tegen elk niveau), schermafbeeldingen.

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
