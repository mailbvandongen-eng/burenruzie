# Klei-beelden inpakken voor het spel: python3 -I inpak2.py
from PIL import Image,ImageEnhance; import glob,os
U='/root/data/burenruzie-bron/me/uit/'; N='/root/apps/burenruzie/assets/klei/'; os.makedirs(N,exist_ok=True)
ID=dict(f01='f01',f02='f02',f03='f03',f04='f04',f05='f05',f06='f06',f07='f07',f08='f08',f09='f09',f10='f10',f11='f11',truus='b1',greet='b2',appie='b3',sjonnie='b4',me1='m1',me2='m2',me3='m3',me4='m4')
LUT=[min(255,int(255*((v/255)**.92*1.10))) for v in range(256)]
def fris(i,s=1.12):
    i=i.convert('RGBA'); a=i.getchannel('A'); r=ImageEnhance.Color(i.convert('RGB').point(LUT*3)).enhance(s).convert('RGBA'); r.putalpha(a); return r
def weg(i,n,q=88): i.save(N+n+'.webp',quality=q,method=6,alpha_quality=92)
for w,d in ID.items():
    if not os.path.exists(U+f'fr/{w}_a4.png'): print('mist',w); continue
    A=Image.new('RGBA',(1280,1152))
    for k in range(20): A.paste(Image.open(U+f'fr/{w}_{k:02d}.png').convert('RGBA'),((k%5)*256,(k//5)*288))
    weg(fris(A),'fig_'+d,84); n=6 if os.path.exists(U+f'fr/{w}_a5.png') else 5; A=Image.new('RGBA',(1152,512))
    for k in range(n): A.paste(Image.open(U+f'fr/{w}_a{k}.png').convert('RGBA'),((k%3)*384,(k//3)*256))
    weg(fris(A),'arm_'+d,86)
A=Image.new('RGBA',(1024,576))
for k in range(12): A.paste(Image.open(U+f'fr/dax_{k}.png').convert('RGBA'),((k%4)*256,(k//4)*192))
weg(fris(A),'dax',86)
# binnenkant van het huis en oude spullen: sinds 8.2.0 niet meer in het spel
OUD=set('binnenmuur dak_a deur muur_a muur_b raam schoorsteen_a trap vloer s_bank s_bed s_boekenkast s_bureau s_doos s_koelkast s_lamp s_plant s_scherm s_stoel s_tv s_tvmeubel s_wasmachine s_kerstboom s_schotel s_schuur s_auto_b s_bloembak s_kruiwagen s_speeldak s_wipkip s_klimrek s_zandbak w_goud w_vlinder w_pot w_strijker w_spuit w_zoekpijl w_brander w_kaars schut_a schut_b schut_c s_mebus s_hek s_kliko'.split())
for r in range(4): # kopgevel in blokken van 31 x 33
    i=fris(Image.open(U+'w/kopgevel.png')); b,h=i.size
    for c in range(2): weg(i.crop((round(b*c/2),round(h*(3-r)/4),round(b*(c+1)/2),round(h*(4-r)/4))),f'gevel_{r}_{c}')
i=fris(Image.open(U+'w/kopgevel.png')); b,h=i.size; [weg(i.crop((0,round(h*(3-r)/4),round(b*26/62),round(h*(4-r)/4))),f'gevel_{r}_2') for r in range(4)]
i=fris(Image.open(U+'w/dwars.png')); b,h=i.size; [weg(i.crop((b*c//2,h*(1-r)//2,b*(c+1)//2,h*(2-r)//2)),f'dwars_{r}_{c}') for r in(0,1) for c in(0,1)]
i=fris(Image.open(U+'w/kopdak.png')); [weg(i.crop((round(i.width*c/2),0,round(i.width*(c+1)/2),i.height)),f'kopdak_{c}') for c in range(2)]
for f in glob.glob(U+'w/*.png'):
    n=os.path.basename(f)[:-4]; i=fris(Image.open(f)); 
    if n in OUD or n.startswith('kamer') or n in('kopgevel','kopdak','dwars'):
        if os.path.exists(N+n+'.webp'): os.remove(N+n+'.webp')
        continue
    if n.startswith('w_'): b=i.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox(); i=i.crop(b)
    if n in('grond',) or n.startswith('kamer'): i=i.convert('RGB')
    weg(i,n,84 if n in('wijk','ver','grond') else 88)
print(sum(os.path.getsize(f) for f in glob.glob(N+'*'))//1024,'kB',len(os.listdir(N)))
# bediening, startschermen, letters
import shutil
for f in glob.glob(U+'h/*.png'): weg(fris(Image.open(f)),'h_'+os.path.basename(f)[:-4],90)
for n in('start','start_z','start_l','start_l_z'):
    if os.path.exists(U+n+'.png'): i=fris(Image.open(U+n+'.png')).convert('RGB'); i.save(N+n+'.webp',quality=84,method=6) if i.width>800 else print('klein',n)
F='/root/apps/burenruzie/assets/letters/'; os.makedirs(F,exist_ok=True)
for n in('TitanOne','Bungee','PermanentMarker'): shutil.copy('/root/data/burenruzie-bron/me/font/'+n+'-Regular.ttf',F+n+'.ttf')
