# Burenruzie — ontwerp (fase 0)

Stand 19-12-2026. Nog niets gebouwd. Wacht op akkoord van Bob.

## 1. Het spel op één pagina

**Kern.** Twee huizen naast elkaar in een Nederlandse nieuwbouwwijk, als doorsnede. Twee gezinnen maken ruzie over de schutting. Om de beurt (of tegelijk, zie de twist) doe je de ander zo veel mogelijk pijn met rare kaarten. Alles kan kapot en stort in. Korte potjes (5–10 minuten), op de telefoon, tegen de computer of samen op één telefoon. Later online.

**Het veld** (van links naar rechts, van opzij gezien):
sloot · stoep met lantaarnpaal · **huis Blauw** · tuin met schuurtje · **schutting** · tuin met schuurtje · **huis Rood** · stoep · sloot.

- Elk huis: begane grond (woonkamer, keuken), eerste verdieping (twee slaapkamers), zolder onder een schuin dak, trap, voordeur met naambordje aan de straatkant.
- Het blijft het bestaande raster (wereld.js), maar met materialen:

| Materiaal | Gedrag |
|---|---|
| baksteen (gevels) | taai |
| kalkzandsteen (binnenmuren) | gewoon |
| hout (vloeren, trap, schutting, schuurtje) | zwak, vat vlam |
| dakpannen | glijden eraf |
| glas | breekt meteen |
| aarde en tegels | tuin |
| water | sloot, dodelijk |

- **Instorting:** na elke klap kijkt het spel wat nog met de grond verbonden is. Wat los hangt, valt als één brok recht naar beneden en blijft liggen waar het landt. Dat is eenvoudig, voorspelbaar en hetzelfde bij elke herhaling. Meubels (bank, koelkast, tv) staan in de kamers en vliegen weg bij een klap.

**De gezinnen** (4 per kant, cartoonfiguren uit één set):

| Wie | Eigenschap |
|---|---|
| Vader | gewoon, duwt harder bij een klap |
| Moeder | gooit verder (katapultkaarten 15% harder) |
| Puber | snel en springt hoog, maar minder taai |
| Opa of oma | langzaam, maar taai; valt zachter |

- Niemand bloedt. Wie op 0 staat, zit beteuterd op de stoep tot de ambulance hem ophaalt. De ambulance rijdt het beeld in.

**Een beurt (om de beurt):**
1. Je ziet je hand van 3 kaarten.
2. Je strijder is aan de beurt (vaste volgorde, zoals nu).
3. Je hebt 45 seconden: tik op de grond om te lopen, speel daarna 1 kaart met het eigen gebaar van die kaart.
4. Je ziet wat er gebeurt; bij een flinke treffer volgt de vertraagde herhaling. Dan is de ander aan de beurt.

**De twist: tegelijk plannen.**
1. Beide spelers kiezen in het geheim een strijder, een looprichting, een kaart en een doel.
2. Bij samen op één telefoon gaat dat om de beurt, en het scherm is afgedekt bij het doorgeven.
3. Daarna loopt alles **tegelijk** af, 8 seconden lang, met dezelfde voorspelbare natuurkunde:
   - twee raketten kunnen elkaar raken;
   - het vliegtuigje kan over je eigen knokploeg vliegen;
   - een mol kan onder een verhuisdoos door graven.
4. De herhaling laat de chaos vertraagd terugzien.

De computer plant net als jij zonder jouw zet te kennen; dat is eerlijk. In fase 2 komen beide manieren achter een testvlag, en dan kies jij.

**Winnen:** alle gezinsleden van de ander in de ambulance, **of** het naambordje naast zijn voordeur valt. Het bordje hangt aan de voorgevel: is de muur eronder weg, dan valt het.

**Sudden death:** na 12 rondes zet het waterschap de sluizen open. De sloten lopen elke ronde verder over en de tuinen lopen onder. Daarmee bouw ik voort op het stijgende water van nu.

**Kaarten:**
- Elke speler heeft een eigen stapel van 20 kaarten uit de pool, verdeeld naar zeldzaamheid: 12 vaak, 6 gewoon, 2 zeldzaam.
- Je hand is altijd 3 kaarten. Zie keuze 2.
- Elke hand heeft minstens één kaart die schade doet.

**Namen** (mijn voorkeur eerst):
1. **Burenruzie**: zegt meteen waar het over gaat.
2. **Erfgrens**: kort, en het gaat om de schutting.
3. **Heibel in het Hofje**: grappig, maar langer.

## 2. Kaarten

Kracht: ★ licht · ★★ gemiddeld · ★★★ zwaar. Zeldzaamheid: V = vaak, G = gewoon, Z = zeldzaam.

| # | Kaart (plaatje) | Gebaar | Effect | Kracht | Zeld. | Model / geluid |
|---|---|---|---|---|---|---|
| 1 | **Tuinkabouter met lont** | katapultband | stuitert, ontploft na 3 s | ★★ | V | kabouter: bron nog zoeken (Poly Pizza / Sketchfab CC0 of CC BY) · lont sist (Freesound) |
| 2 | **Stoeptegel** | katapultband | zwaar, geen last van wind, duwt hard weg, kleine krater | ★★ | V | tegel uit Kenney City Kit · Kenney Impact Sounds |
| 3 | **Frikandel speciaal** | katapultband | licht, waait mee, glibberige vlek waar hij landt | ★ | V | **frikandel-speciaal** uit Kenney Food Kit (CC0, bestaat echt) · Freesound "splat" |
| 4 | **Koekenpan** | tik een vijand naast je | klap, vijand vliegt weg | ★★ | V | frying-pan uit Kenney Food Kit · Freesound pan "bong" |
| 5 | **Verhuisdoos** | tik een plek bij jou | zet een doos neer om achter te schuilen (zwak, kan branden) | verdediging | V | cardboardBoxClosed uit Kenney Furniture Kit |
| 6 | **Vuurwerk in een poepzakje** | katapultband | vliegt recht met wind, knalt met vonkenregen (kleine branden) | ★★ | G | zakje: Kenney Food Kit "bag" · vuurwerkfluit (Freesound) |
| 7 | **Bladblazer** | veeg links of rechts | wind 2 beurten hard die kant op; vuur, duivenpoep en lichte dingen waaien mee | tactisch | G | bron zoeken · bladblazer (Freesound) |
| 8 | **Zwerm duiven** | trek een lijn | duiven poepen een strook glad: wie daar loopt of landt, glijdt door (3 beurten) | tactisch | G | duif: bron zoeken · duiven koeren en fladderen (Freesound) |
| 9 | **Trampoline** | tik plek, dan katapultband | je strijder wordt gelanceerd waar je mikt | beweging | G | bron zoeken · veer "boing" (Freesound) |
| 10 | **Tuinslang** | katapultband (straal) | dooft vuur, duwt mensen weg, maakt glad | ★ | G | slang: bron zoeken · water (Freesound) |
| 11 | **Mol** | tik een plek in de tuin of het huis van de ander | graaft een tunnel; de beurt erna verzakt de vloer erboven | ★★★ tegen huizen | G | mol: bron zoeken · graven (Kenney Impact Sounds) |
| 12 | **Rioolverstopping** | tik de sloot van de ander | zijn sloot stijgt 3 beurten; zijn tuin loopt onder | tactisch | G | Freesound borrelen |
| 13 | **Boa met bezwaarschrift** | tik een vijand | die slaat zijn volgende beurt over | tactisch | Z | agent uit Kenney Mini Characters · fluitje (Freesound) |
| 14 | **Knokploeg schoonfamilie** | tik een kant van het scherm | 3 figuurtjes rennen het veld op en slaan 8 s lang iedereen in de buurt, ook jouw mensen; de sloot in = weg | ★★★ | Z | Kenney Mini Characters (andere kleren) · Freesound geschreeuw zonder woorden |
| 15 | **Sproeivliegtuigje met barbecuenapalm** | trek een lijn over het scherm | vliegt die lijn, laat vuur vallen; vuur brandt 2 beurten, hout vat vlam | ★★★ | Z | vliegtuigje: bron zoeken (Kenney Space Kit of Quaternius) · propeller (Freesound) |
| 16 | **Carbidbus** (oud-en-nieuw) | katapultband (richting) | de deksel knalt recht weg: zware klap op afstand, weinig krater | ★★★ | Z | melkbus: bron zoeken (Kenney Survival Kit heeft "barrel" en "bucket") · carbidknal (Freesound) |
| 17 | **Robotmaaier** | tik een richting | rijdt over de grond, maait door hout en schutting, duwt mensen omver | ★★ | G | bron zoeken · Freesound maaier |
| 18 | **Buurtapp** | tik | je ziet de hand van de ander; in tegelijk-modus ook zijn doel van deze ronde | tactisch | Z | telefoon: Kenney Furniture Kit (laptop/scherm) · berichttoon (Freesound) |

**Kaarten die op elkaar inwerken** (fase 2):
- vuur + bladblazer: het vuur waait mee;
- duivenpoep + knokploeg: ze glijden de sloot in;
- tuinslang + vuur: het vuur gaat uit;
- mol + verhuisdoos: de doos zakt weg;
- rioolverstopping + sudden death: dubbel water;
- vuurwerk + hout: het brandt.

**Bronnen:**
- Gecontroleerd en zeker CC0: Kenney Mini Characters (12 mensen, agent, 32 bewegingen), Car Kit (ambulance, vuilniswagen, brandweer), Furniture Kit (140 meubels), City Kit Suburban (huizen, schuttingen), Food Kit (frikandel speciaal, koekenpan, zakje), Survival Kit (ton, emmer, gereedschap).
- Nog te zoeken: kabouter, duif, mol, vliegtuigje, trampoline, bladblazer, robotmaaier, tuinslang, melkbus. Vind ik geen goed vrij model, dan stel ik een vervanger voor. Zelf iets in elkaar zetten doe ik niet.

## 3. Drie risico's en mijn aanpak

1. **Balans.** Met kaarten en toeval kan één kaart te sterk zijn, of heb je pech met je hand.
   **Aanpak:**
   - een hand van 3 met altijd minstens één aanvalskaart;
   - zeldzame kaarten maximaal 2 in je stapel;
   - in fase 3 laat ik 50 potjes per combinatie door de computer spelen en meet ik winst, duur en hoe vaak elke kaart gespeeld wordt en wint;
   - ik stel bij tot geen kaart overheerst.
2. **Snelheid van de instorting op de iPhone.**
   **Aanpak:**
   - alleen het stuk rond de klap opnieuw nakijken, niet het hele veld;
   - losse brokken vallen als één stuk in hele pixels, en voorspelbaar;
   - kleine brokjes (minder dan ~40 pixels) worden stofdeeltjes in plaats van een vallend stuk;
   - ik meet het met een vertraagde CPU (zoals een oudere iPhone) en houd het onder 4 ms per klap;
   - lukt dat niet, dan valt alleen nog wat boven een gat hangt.
3. **Leesbaarheid op een klein scherm.** Een doorsnede met kamers, meubels, 8 figuren en vuur kan druk worden.
   **Aanpak:**
   - per materiaal één rustige kleur, en hooguit 2 meubels per kamer;
   - de figuren krijgen een omlijning in hun teamkleur;
   - kaarten zijn grote plaatjes van het echte voorwerp, zonder tekst;
   - elk gebaar laat vooraf zien wat er gebeurt: de lijn van het vliegtuig, de plek van de mol;
   - liggend speelt het het best; staand kan ook, iets meer ingezoomd.

**Extra risico bij de twist:** tegelijk afspelen kan verwarrend zijn: wat gebeurde er en door wie? Daarom krijgt elke zet een gekleurd spoor in de kleur van het team, en is de herhaling er altijd na een tegelijk-ronde, niet alleen na een grote treffer.

## 4. Keuzes voor Bob

1. **Naam:** Burenruzie, Erfgrens of Heibel in het Hofje? Een nieuwe naam krijgt een nieuw adres (bobvindt.nl/burenruzie/), en bobvindt.nl/beleg/ stuurt dan door.
2. **Kaarten trekken:**
   - A. elke beurt 3 nieuwe kaarten (meer chaos);
   - B. je houdt wat je niet speelt en vult aan tot 3 (meer plannen).

   Mijn voorstel: **B**.
3. **Speeltijd per beurt:** 45 seconden (mijn voorstel, sneller dan nu) of 60 seconden zoals nu?
4. **Kaarten:** zitten er kaarten tussen die je weg wilt, of mist er een?
5. **Fase 1:** zes gewone kaarten (kabouter, stoeptegel, frikandel, koekenpan, verhuisdoos, vuurwerk), plus de knokploeg en het vliegtuigje. Akkoord?

Tot de nieuwe versie klaar is, blijft Beleg 3.0 gewoon speelbaar.
