import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
from mens import *
bron=open(R0+'scene_spel.py').read(); i=bron.index('def emissie('); j=bron.index('bpy.context.view_layer.update(); v=vel'); exec(bron[i:j]); T=R0+'tex/'
h=open(R0+'hud.py').read(); exec(h[h.index('def knop('):h.index('Y=lambda')]); exec(h[h.index('def pijl('):h.index('pijl(1.05')])
wereld((.7,.75,1),.9); zon((1,.9,.8),3.2,(42,0,-30),.2); S.render.film_transparent=True; S.view_settings.exposure=.15; S.render.image_settings.color_mode='RGBA'
d=bpy.data.cameras.new('c'); d.type='ORTHO'; cam=bpy.data.objects.new('c',d); C.objects.link(cam); cam.rotation_euler=(math.pi/2,0,0); BLIJF={o.name for o in bpy.data.objects}; rs=random.Random(3)
def foto(naam,b,h,px=100,sp=48): # gecentreerd rond 0,0
    W,H=round(b*px),round(h*px); d.ortho_scale=max(b,h); cam.location=(0,-20,0); render('h/'+naam,W,H,sp,cam); print('KLAAR',naam,flush=True)
    for o in list(bpy.data.objects):
        if o.name not in BLIJF: bpy.data.objects.remove(o)
os.makedirs(R0+'uit/h',exist_ok=True)
pijl(0,0,.62,180); foto('knop_l',1.32,1.32,140); pijl(0,0,.62,0); foto('knop_r',1.32,1.32,140); pijl(0,0,.62,-90); foto('knop_o',1.32,1.32,140)
knop(0,0,.62,(250,196,60)); [slang([(-.24,-.17,z),(.24,-.17,z)],.055,klei((60,36,40))) for z in(-.19,0,.19)]; foto('knop_menu',1.32,1.32,120)
knop(0,0,.92,(222,48,42)); v=(0,-.05); i=h.index('def vlam('); exec(h[i:h.index('\n',i)]); vlam(1,(255,150,30),-.22); vlam(.56,(1,.88,.25),-.40); foto('knop_vuur',1.94,1.94,130)
knop(0,0,.62,(96,166,90)); foto('knop_dax',1.32,1.32,140)
blok((0,0,0),(1.5,.10,1.12),klei((206,160,104),.8,bobbel=2),.05,(0,2,0)); [blok((s*.68,-.05,s*.44),(.40,.03,.18),klei(TAPE,.35),.01,(0,-s*38,0)) for s in(-1,1)]; foto('kaart',1.84,1.4,130)
# touw: naadloos stuk van 4 eenheden
slang([(-3,0,0),(3,0,0)],.105,klei((214,178,120),.8,bobbel=3),glad=False); [slang([(k*.16-.06,-.092,-.085),(k*.16+.06,-.104,.085)],.021,klei((168,122,74)),glad=False,vz=3) for k in range(-20,21)]; foto('touw',3.2,.26,150)
slang([(-3,0,0),(3,0,0)],.055,klei((66,58,66),.9,bobbel=3),glad=False); foto('as',3.2,.26,100)
bol((0,0,0),.12,emissie(kl=(1,.55,.08),st=5),seg=20); bol((0,-.08,0),.075,emissie(kl=(1,.95,.7),st=8),seg=16)
for _ in range(60): a=rs.uniform(0,6.28); q=rs.uniform(.14,.46); slang([(math.cos(a)*q*.7,-.05,math.sin(a)*q*.7),(math.cos(a)*q,-.05,math.sin(a)*q)],rs.uniform(.005,.014),emissie(kl=rs.choice(((1,.7,.12),(1,.4,.05),(1,.92,.6))),st=6),glad=False,vz=2)
foto('vonk',1,1,130)
def bordje(b,hh): blok((0,0,0),(b,.10,hh),klei((247,243,230),.3,bobbel=.4),.05); [bol((s*(b/2-.09),-.05,0),.028,klei((150,154,160),.3,metaal=.7),seg=12) for s in(-1,1)]
bordje(2.4,.62); foto('bordje',2.44,.66,130)
cil((0,.0,0),(0,-.16,0),.44,klei((252,206,70),.4),.05); foto('munt',.92,.92,140)
cil((0,.1,0),(0,-.12,0),.60,klei((206,52,46),.35),.06); cil((0,0,0),(0,-.135,0),.49,klei((250,246,232),.4),.02); [bol((s*.40,0,.52),(.2,.12,.15),klei((206,52,46),.35),(0,s*38,0)) for s in(-1,1)]; slang([(-.14,0,.60),(0,0,.74),(.14,0,.60)],.03,klei((190,196,204),.3,metaal=.6)); [slang([(s*.34,.02,-.46),(s*.46,.02,-.68)],.06,klei((60,44,48))) for s in(-1,1)]; foto('wekker',1.5,1.6,130)
HO=[(222,168,96),(212,156,86),(230,178,108),(204,146,80)]
random.seed(4)
for i in range(9): blok((0,random.uniform(-.02,.02),-2+.25+i*.5),(6.0,.12,.485),klei(HO[i%4],.7,bobbel=1.8),.035,(0,0,0)) if i<8 else None
for x in(-2.62,2.62): blok((x,-.09,0),(.30,.07,4.0),klei((190,132,74),.7,bobbel=1.6),.03); [bol((x,-.13,z),.045,klei((150,154,160),.3,metaal=.7),seg=14) for z in(-1.7,-.6,.6,1.7)]
foto('paneel',6.0,4.0,110)
blok((0,0,0),(3.6,.14,.62),klei((236,186,112),.7,bobbel=1.8),.06); [bol((s*1.66,-.07,0),.05,klei((150,154,160),.3,metaal=.7),seg=14) for s in(-1,1)]; foto('plank',3.64,.66,110)
blok((0,0,0),(3.6,.14,.62),klei((222,60,48),.6,bobbel=1.8),.06); [bol((s*1.66,-.07,0),.05,klei((250,206,70),.3,metaal=.6),seg=14) for s in(-1,1)]; foto('plank_rood',3.64,.66,110)
blok((0,0,0),(1.3,.05,1.3),klei((250,240,212),.8,bobbel=1.2),.02,(0,-1,0)); foto('papier',1.36,1.36,110)
