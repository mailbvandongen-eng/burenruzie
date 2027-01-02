# Kort Lontje (eerder Burenruzie)

Oudejaarsavond in een gewone straat, alles van klei. In de achtertuin staan de buren, de familie of de kinderen; aan de andere kant van de schutting staat de ME. Om de beurt schieten. Elk team heeft een lont van 100 naar 0; is die van de overkant op, dan win je. Na 20 rondes wint de langste lont.

Live: https://bobvindt.nl/kortlontje/ (het oude adres /burenruzie/ blijft werken) (GitHub Pages).

## Spelen
- **Telefoon:** knoppen lopen/springen, vinger op het veld = richten, vuurknop vasthouden = kracht. **Laptop:** A/D lopen, W/S richten, spatie springen, Enter of muis = schieten, rechtermuisknop = wapens, X = DAX. **Controller:** sticks, R2 schieten, Y wapens, L2 = DAX.
- **Teams** (`TEAMS` in `src/regels.js`): buren (b1-b4), familie (f01-f06), kinderen (f07-f11, met DAX) en ME (m1-m4). Kiezen en namen geven via het naambord.
- **Wapens** (`WAPENS`, `ARSENAAL`): nieuw wapen = regel in `WAPENS`, id in `ARSENAAL`, plaatje `w_*` en een houding (`arm`).
- **Online:** `src/online.js` + `online/worker.js` (Cloudflare Durable Object). Wie aan de beurt is rekent, de rest kijkt mee.

## Bouwen en testen
| Wat | Hoe |
|---|---|
| Lokaal spelen | `python3 -m http.server 8790 --bind 127.0.0.1` |
| Regels en computer | `node tools/test.mjs`, balans: `node tools/balans.mjs [potjes] [zaad] [niveau]` |
| Browsertests | `tools/alles.sh [url]` (schermen, gezin, herhaling, speel, pad, vast, online, potje) |
| Onlineserver | `cd online && PATH=/opt/node22/bin:$PATH /root/apps/bobvindt/node_modules/.bin/wrangler dev --port 8842`; publiceren met `deploy` (sleutel in `/root/.config/bobvindt-cf.env`). Eerst de server, dan de site |
| Beelden | Blender 4.3, `tools/klei` (werkmap `/root/data/burenruzie-bron/me`): `mens.py` figuren, `prod.sh` alle houdingen, `dingen*.py` wereld en wapens, `hudstuk.py` bediening, `scene_start.py` startscherm, dan `python3 -I inpak2.py`. Altijd met geheugengrens (`systemd-run --scope -p MemoryMax=5G`) |
| Versie en cache | `node tools/versie.mjs` (pre-commit) |

## Bronnen
Beeld: zelf gemaakt. Letters: Titan One, Bungee, Permanent Marker (OFL/Apache). Stemmen: eigen opnames van Bob. Geluid: Freesound en Kenney, met naam en licentie per bestand in `assets/geluid/bronnen.json`. Techniek: three.js (MIT).

Geluid met naamsvermelding (CC BY 4.0, ingekort en op volume gebracht):
- inslag: “rock_hit_impact_dirt_01062026” van Artninja (CC BY 4.0), https://freesound.org/people/Artninja/sounds/841240/
- klang: “Shield Bash Impact” van Hybrid_V (CC BY 4.0), https://freesound.org/people/Hybrid_V/sounds/319590/
- knal: “custom_short_explosion_impact_sound” van Artninja (CC BY 4.0), https://freesound.org/people/Artninja/sounds/750822/
- stofzuiger: “Robot vacuum cleaner” van copyc4t (CC BY 4.0), https://freesound.org/people/copyc4t/sounds/792776/
- muziek (alleen op de tv): “Scheming Weasel (faster version)” van Kevin MacLeod (CC BY 4.0), https://incompetech.com/
