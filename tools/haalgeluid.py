# Download Freesound-previews (hq mp3) + metadata: python3 -I tools/haalgeluid.py <doelmap> naam:id ...
import json, sys, urllib.request, os
op = urllib.request.build_opener(); op.addheaders = [('User-Agent', 'Mozilla/5.0')]; urllib.request.install_opener(op)
tok = open('/root/.geheim/freesound-token').read().strip()
doel = sys.argv[1]; os.makedirs(doel, exist_ok=True); meta = {}
for a in sys.argv[2:]:
    naam, i = a.split(':')
    try: s = json.load(urllib.request.urlopen(f'https://freesound.org/apiv2/sounds/{i}/?fields=id,name,username,license,url,previews,duration&token={tok}'))
    except Exception as e: print('MIST', naam, i, e, flush=True); continue
    urllib.request.urlretrieve(s['previews']['preview-hq-mp3'], f'{doel}/{naam}.mp3')
    meta[naam] = {k: s[k] for k in ('id', 'name', 'username', 'license', 'url', 'duration')}
    print(naam, s['username'], s['license'], flush=True)
json.dump(meta, open(f'{doel}/bronnen.json', 'w'), indent=1, ensure_ascii=False)
