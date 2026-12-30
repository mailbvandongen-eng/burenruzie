# Startscherm: de schutting van de achtertuin; het vuurwerk op de tegels is het menu
import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
from mens import *
SNEL='--snel' in sys.argv; LIG='--lig' in sys.argv; ZONDER='--zonder' in sys.argv; T=R0+'tex/'
HOUT=[(222,168,96),(212,156,86),(230,178,108),(204,146,80)]
wereld((.34,.33,.62),.8); zon((1,.74,.54),3.0,(52,0,-32),.12); zon((.55,.65,1),1.0,(46,0,42),.4)
d=bpy.data.lights.new('v','AREA'); d.energy=330; d.size=5; d.color=(1,.88,.78); o=bpy.data.objects.new('v',d); o.location=(-1,-6,4.5); o.rotation_euler=(math.radians(58),0,0); C.objects.link(o)
import types; bron=open(R0+'scene_spel.py').read(); a=bron.index('# ---------- lucht'); b=bron.index('bpy.context.view_layer.update(); v=vel'); exec(bron[a:b]); i=bron.index('def knal('); j=bron.index('knal(-19,97'); exec(bron[i:j])
vel((0,30,6.0 if not LIG else 4.2),60,14 if not LIG else 10,emissie(lucht(),st=.95)); knal(-1.9 if not LIG else -4.2,26,8.4 if not LIG else 6.0,1.2,(1,.22,.03),26,5); knal(1.95 if not LIG else 5.4,27,8.9 if not LIG else 6.2,1.3,(.05,.45,1),28,5); knal(.15,26,9.7,.75,(1,.06,.30),20,5)
# schutting recht van voren
n=26 if not LIG else 52; B=.20; X0=-n*B/2
for i in range(n): blok((X0+i*B,(0 if i%2 else -.05),(1.68 if not LIG else 1.31)+random.uniform(-.03,.03)),(.185,.05,3.36 if not LIG else 2.62),klei(random.choice(HOUT),.7,bobbel=1.7),.02,(0,random.uniform(-.4,.4),0))
for z in(.35,2.85 if not LIG else 2.2): blok((0,.08,z),(5.4 if not LIG else 11,.06,.16),klei(HOUT[1]),.02)
vel((0 if not LIG else -1.85,-.082,2.95 if not LIG else 2.08),1.95 if not LIG else 2.25,.676 if not LIG else .78,plaat(T+'bord.png',.5,licht=.35))
# tegels
for i in range(12 if not LIG else 24):
    for j in range(7): blok(((-2.6 if not LIG else -5.8)+i*.50+(j%2)*.25,-2.75+j*.42,-.05+random.uniform(-.008,.008)),(.482,.402,.10),klei(random.choice(((142,146,156),(130,134,146),(152,154,160),(136,138,152)))),.022)
def pak(p,b,h,di,img,kant,rz=0): # vuurwerkpakket met etiket
    with ouder(p,rz): blok((0,0,h/2),(b,di,h),klei(kant,.5),.02); vel((0,-di/2-.004,h/2),b*.95,h*.95,plaat(T+img+'.png',.45))
def lont(ps,aan=True):
    slang(ps,.010,klei((70,150,84)))
    if aan:
        q=Vector(ps[-1]); bol(q,.022,emissie(kl=(1,.75,.25),st=14),seg=14); lamp(q+Vector((0,-.12,.02)),2.2,(1,.6,.25),.04)
        for _ in range(20): a=random.uniform(0,6.28); e=random.uniform(.03,.09); bol(q+Vector((math.cos(a)*e,random.uniform(-.03,.03),math.sin(a)*e)),random.uniform(.002,.006),emissie(kl=(1,.7,.2),st=9),seg=6)
with ouder((0 if not LIG else .72,0,0),sch=1):
    # tegen de ME: drie soorten vuurwerk = drie niveaus, op een krat
    kr=klei((176,120,70),.7,bobbel=1.6)
    for z in(.10,.27,.44,.61,.78): blok((0,-.62,z),(1.98,.05,.14),kr,.015)
    blok((0,-.42,.87),(2.0,.5,.05),kr,.015)
    for x in(-.93,.93): blok((x,-.655,.44),(.09,.04,.86),klei((150,98,56)),.012)
    vel((0,-.655,.665),1.50,.375,plaat(T+'me_kop.png',.5,licht=.3))
    pak((-.70,-.46,.895),.42,.42,.26,'sisser',(120,206,190),5); lont([(-.70,-.46,1.30),(-.68,-.47,1.39),(-.74,-.48,1.43)])
    pak((-.13,-.46,.895),.54,.54,.30,'knaller',(250,170,40),-3); lont([(-.10,-.46,1.42),(-.05,-.47,1.52),(-.13,-.48,1.56)])
    with ouder((.58,-.46,.895),4): # de grote: potten aan elkaar getapet
        for x,z,kl in((-.17,.0,(200,34,38)),(.17,.0,(200,34,38)),(0,-.02,(250,186,36))): cil((x,.10,z),(x,.10,.84),.13,klei(kl),.01); cil((x,.10,.80),(x,.10,.86),.137,klei(KARTON),.008); cil((x,.10,.85),(x,.10,.865),.10,klei((38,30,30)),.003)
        blok((0,-.02,.36),(.66,.26,.70),klei((150,22,28),.5),.03); vel((0,-.155,.37),.64,.64,plaat(T+'illegaal.png',.45)); blok((0,-.02,.755),(.70,.29,.07),klei(TAPE,.35),.02)
    lont([(.58,-.36,1.75),(.66,-.38,1.84),(.56,-.40,1.89)])
with ouder((0 if not LIG else -2.35,0,0 if not LIG else -.98),sch=1):
    # online: vuurpijl met een briefje eraan
    with ouder((-.82,-.17,1.95),rot=(0,14,0)):
        slang([(0,0,-.62),(0,0,.30)],.014,klei((206,170,120)),glad=False); cil((0,-.02,.10),(0,-.02,.52),.066,klei((226,56,50))); cil((0,-.02,.20),(0,-.02,.26),.069,klei(WIT),.004); cil((0,-.02,.36),(0,-.02,.42),.069,klei(WIT),.004); cil((0,-.02,.52),(0,-.02,.70),.078,klei((250,196,44)),.006,.008)
    with ouder((-.40,-.13,2.02),rot=(0,-4,0)): blok((0,0,0),(.60,.012,.70),klei((251,243,217),.8),.004); vel((0,-.009,0),.59,.70,plaat(T+'briefje.png',.8)); slang([(-.28,-.03,.30),(-.40,-.06,.26),(-.44,-.04,.16)],.007,klei((222,60,50))); cil((-.02,-.03,.30),(-.02,.02,.30),.022,klei((60,120,220),.3),.004)
with ouder((0 if not LIG else 2.12,0,0 if not LIG else -.42),sch=1 if not LIG else 1.0):
    # mijn gezin: emaillen naambord naast de bel
    with ouder((.50,-.10,2.24),rot=(0,2,0)): blok((0,0,0),(.86,.03,.41),klei((246,243,230),.25),.012); vel((0,-.018,0),.85,.40,plaat(T+'naam.png',.22)); [bol((x,-.02,z),.014,klei((150,154,160),.3,metaal=.7),seg=12) for x in(-.38,.38) for z in(-.15,.15)]
with ouder((0 if not LIG else -1.42,0 if not LIG else .82,0),sch=1 if not LIG else 1.0):
    # samen op een telefoon: dubbelknal aan twee lonten
    pak((-.04,-1.34,0),1.02,.43,.28,'dubbel',(44,85,171),-3); lont([(-.42,-1.34,.42),(-.52,-1.36,.53),(-.60,-1.38,.50)]); lont([(.44,-1.30,.42),(.56,-1.32,.52),(.62,-1.36,.48)])
with ouder((0 if not LIG else 2.30,0 if not LIG else 1.18,0)):
    if not ZONDER:
        with ouder((-.54,-1.98,.05),rot=(-62,0,14)): blok((0,0,0),(.52,.12,.25),klei((226,181,60)),.012); vel((0,-.064,0),.51,.24,plaat(T+'lucifer.png',.5))
        for i,(x,y,r) in enumerate(((-.20,-1.80,20),(-.12,-1.90,-35))): a=math.radians(r); slang([(x,y,.02),(x+.22*math.cos(a),y+.22*math.sin(a),.02)],.010,klei((222,186,130)),glad=False); bol((x+.23*math.cos(a),y+.23*math.sin(a),.022),.017,klei((190,40,40)),seg=12)

# gluurders
from dax import dax2
def gluur(x,z,naam):
    w=WIE[naam]
    with ouder((x,.42,z),sch=1.0):
        with ouder((0,0,.14)): gezicht(1.48,boos=w.get('boos',.6),mond=w.get('mond','grijns'),neus=w.get('neus',.08),kijk=(-.45 if x>0 else .45,-.5),wenk=w['wenk'],lid=.35); haar(w,1.48)
        [bol((q,-.50,1.41),(.055,.09,.05),klei(HUID)) for q in(-.44,-.35,-.26,.26,.35,.44)]
gluur(-.68 if not LIG else .62,1.98 if not LIG else 1.24,'appie')
if LIG: gluur(-3.15,1.24,'truus'); gluur(2.55,1.24,'greet')
with ouder((.90 if not LIG else 2.95,-1.72 if not LIG else -1.2,0),sch=.50 if not LIG else .74): 
    with ouder(rot=(0,0,-150)): dax2('zit',.2)
blok((0,0,-3),(.01,.01,.01),kr)
b,h,sp=((440,956,36) if SNEL else (880,1912,110)) if not LIG else ((956,440,36) if SNEL else (1912,880,110))
S.view_settings.exposure=.2
if LIG: c=camera((0,-9.0,1.55),(0,0,1.43),50); c.data.sensor_fit='VERTICAL'; c.data.sensor_height=24; c.data.lens=62.5
else: c=camera((0,-9.0,1.85),(0,0,1.80),50); c.data.sensor_fit='VERTICAL'; c.data.sensor_height=24; c.data.lens=43.5
render('start'+('_l' if LIG else '')+('_z' if ZONDER else ''),b,h,sp,c)
