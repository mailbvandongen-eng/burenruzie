# Zet de renders om naar kleine webp-plaatjes in assets/mooi: python3 -I tools/blender/inpakken.py
import os,glob,sys
from PIL import Image,ImageEnhance,ImageFilter,ImageChops
V='/root/data/burenruzie-bron/beelden/'; N=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/mooi/'); os.makedirs(N,exist_ok=True)
def op(n): return Image.open(V+n+'.png').convert('RGBA')
def kleur(im,s=1.12,c=1.06):
    a=im.getchannel('A'); r=ImageEnhance.Contrast(ImageEnhance.Color(im.convert('RGB')).enhance(s)).enhance(c); r.putalpha(a); return r
def weg(im,n,q=86): im.save(N+n+'.webp',quality=q,method=6)
def nevel(im,kl,f,b):
    a=im.getchannel('A').filter(ImageFilter.GaussianBlur(b)); r=Image.blend(im.convert('RGB').filter(ImageFilter.GaussianBlur(b)),Image.new('RGB',im.size,kl),f); r.putalpha(a); return r
def cartoon(im,vlak=5,kleuren=28,rand=.55,verz=1.32):
    # foto-echt -> getekend: kleine details weg, vlakke kleuren, donkere lijnen op de grote overgangen
    a=im.getchannel('A') if im.mode=='RGBA' else None; r=im.convert('RGB')
    for _ in range(2): r=r.filter(ImageFilter.MedianFilter(vlak))
    r=ImageEnhance.Contrast(ImageEnhance.Color(r).enhance(verz)).enhance(1.10); q=r.quantize(kleuren,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB').filter(ImageFilter.ModeFilter(vlak)); r=Image.blend(r,q,.80)
    e=r.convert('L').filter(ImageFilter.GaussianBlur(1)).filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(.6)).point(lambda v:0 if v<26 else min(255,int((v-26)*5*rand))); b,h=e.size; e.paste(0,(0,0,b,2)); e.paste(0,(0,h-2,b,h)); e.paste(0,(0,0,2,h)); e.paste(0,(b-2,0,b,h))
    r=Image.composite(Image.new('RGB',r.size,(46,30,20)),r,e)
    if a: r.putalpha(a)
    return r
def bestaat(n): return os.path.exists(V+n+'.png')
def gazon(im,h): # het gras onderaan frisser groen
    b=im.crop((0,im.height-h,im.width,im.height)); r,g,bl,a=b.split(); im.paste(Image.merge('RGBA',(r.point(lambda v:int(v*.60)),g.point(lambda v:int(v*.80)),bl.point(lambda v:int(v*.36)),a)),(0,im.height-h)); return im
if bestaat('wijk'): weg(nevel(gazon(cartoon(op('wijk'),7,24,.3),41),(196,217,236),.42,5.0),'wijk',80)
if bestaat('ver'): weg(nevel(gazon(cartoon(op('ver'),5,20,.3),50),(200,221,240),.52,3.0),'ver',80)
if bestaat('lucht'): op('lucht').convert('RGB').filter(ImageFilter.MedianFilter(13)).filter(ImageFilter.GaussianBlur(2)).save(N+'lucht.webp',quality=80,method=6)
if bestaat('grond'): cartoon(op('grond').convert('RGB'),9,56,.75,1.35).save(N+'grond.webp',quality=80,method=6)
if bestaat('gras'): weg(kleur(op('gras'),1.15,1.0),'gras',86)
for f in glob.glob(V+'kamer_*.png'): n=os.path.basename(f)[:-4]; cartoon(op(n).convert('RGB'),5,30,.5,1.25).save(N+n+'.webp',quality=84,method=6)
for n in 'muur_a muur_b schoorsteen_a schoorsteen_b dak_a dak_b vloer deur raam trap binnenmuur'.split():
    if bestaat(n): weg(cartoon(op(n),3 if n!='vloer' else 5,14,.6),n,90)
for f in glob.glob(V+'s_*.png'):
    n=os.path.basename(f)[:-4]; im=op(n)
    if n=='s_auto_b': oud=op('s_auto_a'); r,g,b,a=oud.split(); im=Image.merge('RGBA',(b,g.point(lambda v:int(v*.42)),r.point(lambda v:int(v*.75)),a)); im=Image.composite(im,oud,ImageChops.subtract(b,r).point(lambda v:255 if v>45 else 0))
    im=cartoon(im,5 if n in('s_boom','s_bank','s_bed','s_caravan','s_schuur') else 3,22,.5)
    if n!='s_boom': K=Image.new('RGBA',(im.width+8,im.height+8)); K.paste(im,(4,4)); m=K.getchannel('A').filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(.7)); R=Image.new('RGBA',K.size,(38,24,14,255)); R.putalpha(m); R.alpha_composite(K); im=R.crop((4,4,K.width-4,K.height-4))
    weg(im,n,88)
for f in glob.glob(V+'w_*.png'): # wapens: in assets/2d, zoals de oudere
    n=os.path.basename(f)[:-4]; im=cartoon(op(n),3,22,.6,1.35); K=Image.new('RGBA',(im.width+8,im.height+8)); K.paste(im,(4,4)); m=K.getchannel('A').filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(.7)); R=Image.new('RGBA',K.size,(38,24,14,255)); R.putalpha(m); R.alpha_composite(K); R.save(N+'../2d/'+n+'.png',optimize=True)
for n in ('muurtje_onder','muurtje_boven','brug'):
    if bestaat(n): weg(cartoon(op(n),3,14,.6),n,90)
for w in ('male1','female1','male2','female2','male3','female3','male4','female4'): # mikhoudingen: 6 x 6 van 288 x 256
    if not bestaat(f'mik_{w}_34'): continue
    A=Image.new('RGBA',(1728,1536))
    for i in range(35): A.paste(op(f'mik_{w}_{i:02d}'),((i%6)*288,(i//6)*256))
    A=kleur(A,1.2,1.08); m=A.getchannel('A').filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(.8)); R=Image.new('RGBA',A.size,(38,24,14,255)); R.putalpha(m); R.alpha_composite(A); weg(R,'mik_'+w,84)
for w in ('male1','female1','male2','female2','male3','female3','male4','female4'):
    if not bestaat(f'{w}_19'): continue
    A=Image.new('RGBA',(960,1024))
    for i in range(20): im=op(f'{w}_{i:02d}'); im=im.resize((192,256)) if im.size!=(192,256) else im; A.paste(im,((i%5)*192,(i//5)*256))
    A=kleur(A,1.2,1.08); m=A.getchannel('A').filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(.8)); R=Image.new('RGBA',A.size,(38,24,14,255)); R.putalpha(m); R.alpha_composite(A); weg(R,'fig_'+w,88) # donker randje: springt los van de achtergrond
print(sum(os.path.getsize(f) for f in glob.glob(N+'*'))//1024,'kB',len(os.listdir(N)))
