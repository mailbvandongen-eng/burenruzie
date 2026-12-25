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
def bestaat(n): return os.path.exists(V+n+'.png')
def gazon(im,h): # het gras onderaan frisser groen
    b=im.crop((0,im.height-h,im.width,im.height)); r,g,bl,a=b.split(); im.paste(Image.merge('RGBA',(r.point(lambda v:int(v*.60)),g.point(lambda v:int(v*.80)),bl.point(lambda v:int(v*.36)),a)),(0,im.height-h)); return im
if bestaat('wijk'): weg(nevel(gazon(kleur(op('wijk')),41),(186,212,235),.20,1.5),'wijk',82)
if bestaat('ver'): weg(nevel(gazon(kleur(op('ver')),50),(190,215,238),.30,1.0),'ver',82)
if bestaat('lucht'): op('lucht').convert('RGB').save(N+'lucht.webp',quality=80,method=6)
if bestaat('grond'): kleur(op('grond')).convert('RGB').save(N+'grond.webp',quality=80,method=6)
if bestaat('gras'): weg(kleur(op('gras'),1.15,1.0),'gras',86)
for f in glob.glob(V+'kamer_*.png'): n=os.path.basename(f)[:-4]; kleur(op(n),1.1,1.04).convert('RGB').save(N+n+'.webp',quality=84,method=6)
for n in 'muur_a muur_b schoorsteen_a schoorsteen_b dak_a dak_b vloer deur raam trap binnenmuur'.split():
    if bestaat(n): weg(kleur(op(n),1.25,1.12),n,90)
for f in glob.glob(V+'s_*.png'):
    n=os.path.basename(f)[:-4]; im=op(n)
    if n=='s_auto_b': oud=op('s_auto_a'); r,g,b,a=oud.split(); im=Image.merge('RGBA',(b,g.point(lambda v:int(v*.42)),r.point(lambda v:int(v*.75)),a)); im=Image.composite(im,oud,ImageChops.subtract(b,r).point(lambda v:255 if v>45 else 0))
    weg(kleur(im,1.25,1.1),n,88)
for w in ('male1','female1','male2','female2','male3','female3','male4','female4'):
    if not bestaat(f'{w}_19'): continue
    A=Image.new('RGBA',(960,1024))
    for i in range(20): im=op(f'{w}_{i:02d}'); im=im.resize((192,256)) if im.size!=(192,256) else im; A.paste(im,((i%5)*192,(i//5)*256))
    weg(kleur(A,1.2,1.08),'fig_'+w,88)
print(sum(os.path.getsize(f) for f in glob.glob(N+'*'))//1024,'kB',len(os.listdir(N)))
