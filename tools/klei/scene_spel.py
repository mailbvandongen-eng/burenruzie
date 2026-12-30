import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
from figuren import *; import mathutils
SNEL='--snel' in sys.argv
# ---------- lucht: oudejaarsavond, vlak voor twaalven ----------
import numpy as np
def lucht():
    W,H=1600,700; rs=np.random.RandomState(4); y=np.linspace(0,1,H)[:,None]; st=np.array([[250,150,86],[236,104,104],[150,70,128],[62,52,120],[24,30,78]],float); px=[0,.20,.42,.68,1]
    kl=np.stack([np.interp(y[:,0],px,st[:,i]) for i in range(3)],1)[:,None,:].repeat(W,1)
    def ruis(o): 
        n=np.zeros((H,W)); a=1
        for k in range(o,o+5): g=rs.rand(2**k//2+2,2**k+2); yy=np.linspace(0,g.shape[0]-1.001,H); xx=np.linspace(0,g.shape[1]-1.001,W); y0=yy.astype(int); x0=xx.astype(int); fy=(yy-y0)[:,None]; fx=(xx-x0)[None]; fy=fy*fy*(3-2*fy); fx=fx*fx*(3-2*fx); n+=a*((g[y0][:,x0]*(1-fx)+g[y0][:,x0+1]*fx)*(1-fy)+(g[y0+1][:,x0]*(1-fx)+g[y0+1][:,x0+1]*fx)*fy); a*=.55
        return n/2.2
    w=np.clip((ruis(3)-.52)*3.2,0,1)[:,:,None]*(1-abs(y[:,:,None]-.42)*1.5).clip(0,1); kl=kl*(1-w*.6)+np.array([255,176,150])*w*.6
    im=bpy.data.images.new('lucht',W,H); a=np.ones((H,W,4)); a[:,:,:3]=kl/255; im.pixels=a.ravel().tolist(); im.pack(); return im
def emissie(im=None,kl=None,st=1):
    m=bpy.data.materials.new('e'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; n.clear(); o=n.new('ShaderNodeOutputMaterial'); e=n.new('ShaderNodeEmission'); e.inputs[1].default_value=st; l.new(e.outputs[0],o.inputs[0])
    if im: i=n.new('ShaderNodeTexImage'); i.image=im; l.new(i.outputs[0],e.inputs[0])
    else: e.inputs[0].default_value=(*kl,1)
    return m
bpy.context.view_layer.update(); v=vel((0,120,8),130,34,emissie(lucht(),st=.95)); 
wereld((.30,.30,.62),.75); zon((1,.72,.52),3.6,(58,0,-34),.12); zon((.55,.65,1),1.3,(46,0,42),.4); d=bpy.data.lights.new('v','AREA'); d.energy=900; d.size=9; d.color=(1,.86,.76); o=bpy.data.objects.new('v',d); o.location=(-1,-11,6.5); o.rotation_euler=(math.radians(62),0,0); C.objects.link(o)
def knal(x,y,z,r,kl,n=26,st=9): # vuurwerk: strepen met bolletjes
    m=emissie(kl=kl,st=st); 
    for i in range(n):
        a=i/n*6.283+random.uniform(-.06,.06); q=r*random.uniform(.82,1.05); p=[(x+math.cos(a)*q*t,y,z+math.sin(a)*q*t-.09*r*t*t) for t in(.28,.6,1)]; slang(p,[r*.004,r*.010,r*.017],m); bol(p[2],r*.03,m,seg=10)
knal(-19,97,12.2,4.6,(1,.22,.03),28,5); knal(4.5,99,12.6,4.8,(.05,.45,1),32,5); knal(27,92,13.5,3.2,(1,.06,.30),24,5); knal(-34,98,9.5,3,(.12,1,.12),22,4); knal(-7,97,7.2,2.2,(1,.55,.04),18,4)
# ---------- achtergrond: flats, rijtjeshuizen met platte daken, kale bomen ----------
def flat(x,y,b,h,kl,rijen,kol,extra):
    blok((x,y,h/2),(b,8,h),klei(kl),.25); 
    for r in range(rijen):
        for k in range(kol):
            aan=random.random()<.34; c=(255,206,120) if aan else random.choice(extra); blok((x-b/2+(k+.5)*b/kol,y-4.02,1.0+r*(h-1.2)/rijen),(b/kol*.70,.12,(h-1.2)/rijen*.60),klei(c,.4,licht=1.5 if aan else 0,bobbel=0),.05)
flat(19,106,9.5,17,(150,84,74),13,7,[(70,86,120),(96,60,66),(204,120,80),(86,120,140)]); flat(30.5,108,7,10.5,(120,66,64),9,5,[(74,86,118),(60,64,92)]); flat(39.5,110,8,13,(150,164,176),10,6,[(66,84,120),(88,108,140)])
def rij(x0,x1,y,h=5.6):
    st=klei((176,92,68)); blok(((x0+x1)/2,y,h/2),(x1-x0,6,h),st,.06); blok(((x0+x1)/2,y-.05,h+.16),(x1-x0+.3,6.3,.42),klei((52,48,58)),.08); blok(((x0+x1)/2,y-3.03,2.86),(x1-x0,.1,.16),klei((236,230,220)),.02)
    x=x0+1.5
    while x<x1-1:
        for z,hh in((4.2,1.3),(1.35,1.5)):
            aan=random.random()<.55; blok((x,y-3.04,z),(1.75,.12,hh+.2),klei((240,236,226)),.04)
            for s in(-1,1): blok((x+s*.41,y-3.12,z),(.72,.06,hh),klei((255,204,120) if aan else (70,84,124),.3,licht=1.6 if aan else 0,bobbel=0),.02)
        for zz in range(5): blok((x-1.28,y-3.0,1+zz),(.02,.05,.5),klei((140,70,54)),0)
        x+=2.75
rij(-46,-3,44,4.9); rij(1.5,40,52,4.9); rij(43,70,46,4.9)
def boom(x,y,h,kl=(92,62,66)):
    m=klei(kl)
    def tak(p,d,l,r,n):
        q=p+d*l*.5+Vector((random.uniform(-.06,.06),0,random.uniform(0,.05)))*l; e=p+d*l; slang([p,q,e],[r,r*.85,r*.68],m,vz=3)
        if n: [tak(e,(d+Vector((random.uniform(-.85,.85),random.uniform(-.3,.3),random.uniform(-.05,.5)))).normalized(),l*random.uniform(.62,.8),r*.64,n-1) for _ in range(3 if n>1 else 4)]
    tak(Vector((x,y,0)),Vector((0,0,1)),h*.32,h*.028,3 if SNEL else 4)
boom(9.4,15,7.5); boom(-2.6,30,8.5); boom(17,26,9.5); boom(-14,34,8)
# ---------- grond ----------
gras=klei((92,146,58),.8,bobbel=2.4); blok((14.6,20,-.2),(28.4,43.2,.4),gras,.1); blok((-13,20,-.24),(27,43.2,.4),klei((104,108,122)),.05)
for i in range(700 if SNEL else 2600):
    x=random.uniform(.9,11); y=random.uniform(-1.5,11)**1; 
    if ((x-5.6)/4.3)**2+((y-6.4)/2.7)**2<1.1: continue
    h=random.uniform(.05,.13); o=bpy.data.objects.new('g',C.objects['spriet'].data) if 'spriet' in C.objects else None
    if not o:
        o=draai([(.022,0),(.016,.5),(.003,1)],klei((118,176,66),.8),seg=6); o.modifiers.clear(); o.name='spriet'
    elif o: C.objects.link(o)
    o.location=(x,y,0); o.scale=(1,1,h); o.rotation_euler=(random.uniform(-.4,.4),random.uniform(-.4,.4),0)
teg=[klei(k) for k in((142,146,156),(130,134,146),(152,154,160),(136,138,152))] # tegels van de achtertuin
for i in range(10):
    for j in range(9): x=-5.0+i*.60+(j%2)*.3; x<.75 and blok((x,-1.34+j*.5,.0+random.uniform(-.012,.012)),(.575,.475,.10),random.choice(teg),.025,(random.uniform(-1,1),random.uniform(-1,1),0))
# doorsnede: ronde lagen klei met stenen, een buis en een verloren voetbal
for x0,x1,kl,z0,z1 in((-9,9.5,(150,98,62),-.05,-.62),(-9,9.5,(112,70,58),-.62,-1.25),(-9,9.5,(78,54,66),-1.25,-2.4)):
    n=40; ps=[(x0+(x1-x0)*i/n) for i in range(n+1)]; me=bpy.data.meshes.new('l'); v=[]; f=[]
    for i,x in enumerate(ps): a=.06*math.sin(x*1.7+z0*9)+.04*math.sin(x*3.9+z0); v+=[(x,-1.62-.05*(-z0),z0+(a if z0<-.1 else 0)),(x,-1.72-.05*(-z1),(z0+z1)/2),(x,-1.62-.05*(-z1),z1-.1),(x,3,z0+(a if z0<-.1 else 0))]
    for i in range(n): [f.append((i*4+q,i*4+4+q,i*4+5+q,i*4+1+q)) for q in(0,1)]; f.append((i*4,i*4+3,i*4+7,i*4+4))
    me.from_pydata(v,[],f); o=bpy.data.objects.new('l',me); zet(o,klei(kl,.75,bobbel=3))
for _ in range(46): x=random.uniform(-7.6,7.6); z=random.uniform(-2.0,-.3); s=random.uniform(.05,.17); bol((x,-1.72,z),(s*1.3,.07,s*.8),klei(random.choice(((170,120,84),(134,128,140),(92,64,70),(186,150,110)))),(0,random.uniform(0,90),0),seg=18)
slang([(-7.8,-1.74,-.95),(-3.4,-1.74,-.95),(-3.1,-1.74,-1.15),(-3.1,-1.74,-2.3)],.10,klei((222,120,60)),glad=False); bol((3.9,-1.70,-.86),.16,klei(WIT)); [bol((3.9+dx,-1.83,-.86+dz),(.05,.03,.05),klei(ZW),seg=12) for dx,dz in((0,.01),(.10,.07),(-.09,.08),(.05,-.10),(-.08,-.08))]
for i in range(150): x=random.uniform(.7,8); slang([(x,-1.60,.0),(x+random.uniform(-.04,.04),-1.70,random.uniform(-.02,-.14))],[.03,.008],klei((104,160,60)),glad=False,vz=2)
# ---------- huis (doorsnede), links ----------
def huis(x0,x1):
    st=klei((178,92,66)); 
    for z in(0,2.75): pass
    blok(((x0+x1)/2,1.9,2.85),(x1-x0,.1,5.7),klei((120,150,150)),0)
    for i,z in enumerate((-.02,2.78,5.62)): blok(((x0+x1)/2,.4,z),(x1-x0+.1,3.2,.17 if i<2 else .34),klei((214,170,120) if i<2 else (54,50,60)),.03)
    for r in range(28): z=.12+r*.198; [blok((x1-.02,-1.15+q*.62+(r%2)*.31,z),(.24,.58,.17),klei(random.choice(((184,94,66),(170,84,62),(196,106,76)))),.025) for q in range(5) if not(.0<z<2.15 and -.75<-1.15+q*.62+(r%2)*.31<.45) and not(3.5<z<4.9 and -.9<-1.15+q*.62+(r%2)*.31<.7)]
    # beneden: bank, kerstboom, lamp
    bk=klei((222,150,44)); blok((x0+1.15,.95,.45),(1.5,.75,.34),bk,.12); blok((x0+1.15,1.32,.78),(1.6,.26,.72),bk,.12); [blok((x0+1.15+s*.80,.95,.58),(.24,.8,.5),bk,.11) for s in(-1,1)]
    kx=x1-1.02; [draai([(.42-.11*i,0),(.10,.52)],klei((40,112,72),.8,bobbel=2.5),(kx,.9,.42+i*.36)) for i in range(4)]; cil((kx,.9,.1),(kx,.9,.5),.07,klei((110,70,50)))
    for i in range(22): a=i*2.4; h=i/22; bol((kx+(.44-.36*h)*math.cos(a),.9-(.44-.36*h)*abs(math.sin(a)),.48+h*1.42),.04,klei(random.choice(((255,80,70),(255,214,90),(90,190,255))),.3,licht=3.5,bobbel=0),seg=12)
    bol((kx,.9,2.05),.09,klei((255,220,90),.3,licht=3,bobbel=0)); lamp((x0+1.2,.1,2.2),46); slang([(x0+1.2,.6,2.7),(x0+1.2,.6,2.36)],.012,klei(ZW),glad=False); draai([(.24,0),(.07,.2)],klei((236,90,70)),(x0+1.2,.6,2.16))
    # boven: bed met bange kat
    blok((x0+1.25,.9,3.20),(1.9,.95,.28),klei((150,100,70)),.06); blok((x0+1.35,.88,3.42),(1.75,.98,.24),klei((90,140,210)),.10); bol((x0+.62,.8,3.60),(.26,.32,.13),klei(WIT)); lamp((x1-.7,.0,4.9),34,(1,.8,.6)); vel((x0+1.4,1.83,4.55),.9,.6,klei((240,206,110))); blok((x0+1.4,1.84,4.55),(1.02,.03,.72),klei((130,84,60)),.02)
    blok((x1-.55,1.4,3.45),(.7,.6,1.15),klei((206,120,90)),.06); [blok((x1-.55,1.08,3.15+i*.36),(.58,.04,.28),klei((222,140,106)),.03) for i in range(3)]
    # schotel en schoorsteen
    cil((x0+1.0,.6,5.7),(x0+1.0,.6,6.15),.13,klei((190,196,204))); bol((x1-.7,.2,6.12),(.34,.10,.34),klei((226,228,232)),(0,0,28),knip=None)
huis(-8.05,-5.0)
# ---------- achtertuin ----------
HOUT=[(222,168,96),(212,156,86),(230,178,108),(204,146,80)]
def plank(p,h=1.95,b=.17,rz=0,rx=0,ry=0,kl=None): return blok(p,(b,.05,h),klei(kl or random.choice(HOUT),.7,bobbel=1.6),.018,(rx,ry,rz))
def schutting(a,b,gat=()):
    a,b=Vector(a),Vector(b); L=(b-a).length; d=(b-a)/L; hk=math.degrees(math.atan2(d.y,d.x)); n=int(L/.185); no=Vector((-d.y,d.x,0))
    for z in(.35,1.65): 
        for i in range(n):
            if i not in gat: p=a+d*(i+.5)*L/n; blok(p+Vector((0,0,z))+no*.04,(L/n+.01,.05,.11),klei(HOUT[1]),.0,(0,0,hk))
    for i in range(n):
        if i in gat: continue
        p=a+d*(i+.5)*L/n; plank(p+no*(-.05 if i%2 else .10)+Vector((0,0,1.0+random.uniform(-.02,.02))),rz=hk)
    for q in range(0,n+1,8): p=a+d*q*L/n; blok(p+Vector((0,0,1.05)),(.12,.12,2.1),klei((196,138,78)),.02,(0,0,hk)); blok(p+Vector((0,0,2.13)),(.16,.16,.06),klei((236,232,222)),.02,(0,0,hk))
schutting((-4.95,3.0,0),(-.9,3.0,0)); schutting((-.9,3.0,0),(1.35,-1.35,0),gat=(8,9,10,11,12,13,14,15,16))
for i in(7.6,8.7,15.6,16.6): # versplinterde resten naast het gat
    d=(Vector((1.35,-1.35,0))-Vector((-.9,3.0,0))); p=Vector((-.9,3.0,0))+d*(i+.5)/26; h=random.uniform(.45,.95); plank(p+Vector((0,0,h/2)),h=h,rz=-63,ry=random.uniform(-14,14))
for p,r in(((1.2,.6,1.9),(30,70,20)),((1.75,-.2,1.35),(60,20,50)),((.95,-.5,2.35),(10,120,60)),((2.2,.5,2.25),(80,40,10)),((1.5,-.9,.75),(20,95,30)),((1.35,-1.1,.06),(88,8,30)),((2.35,-1.25,.05),(90,0,-25))): plank(p,h=random.uniform(.5,1.0),rx=r[0],ry=r[1],rz=r[2])
# schep, gele slang, speelgoedauto uit de foto
cil((-4.55,2.55,.35),(-4.72,2.86,1.30),.028,klei((222,60,40))); cil((-4.72,2.86,1.30),(-4.77,2.94,1.52),.034,klei(ZW)); blok((-4.52,2.50,.22),(.20,.05,.30),klei((90,94,104),.4,metaal=.5),.03,(18,0,0))
slang([(-4.7,1.9,.10),(-3.9,1.4,.10),(-3.2,1.9,.10),(-3.7,2.3,.10),(-2.6,2.3,.10),(-1.5,1.6,.10),(-1.7,1.1,.10)],.03,klei((246,214,50),.4)); cil((-1.7,1.1,.10),(-1.74,.92,.10),.05,klei((206,50,44)))
def autootje(p,rz):
    with ouder(p,rz,.95):
        zi=klei((206,212,222),.28,metaal=.45,bobbel=.3); zw=klei((34,34,42),.4)
        bol((0,-.12,.27),(.33,.66,.17),zi); blok((0,.02,.24),(.64,1.05,.24),zi,.11); blok((0,-.12,.44),(.46,.34,.05),zw,.02); blok((0,.22,.44),(.44,.42,.10),zw,.04); bol((0,.42,.52),(.20,.09,.20),zw); vv=blok((0,-.02,.52),(.50,.02,.18),klei((150,200,230),.08,alfa=.45,bobbel=0),.01,(-32,0,0))
        slang([(.13*math.cos(a),.10+.05*math.sin(a),.56+.12*math.sin(a)) for a in[i*math.pi/4 for i in range(8)]],.02,zw,gesloten=True); blok((0,-.755,.22),(.40,.05,.10),zw,.03)
        for s in(-1,1):
            [cil((s*.30,y,.15),(s*.385,y,.15),.15,zw,.03) or cil((s*.37,y,.15),(s*.395,y,.15),.085,klei((214,218,226),.3,metaal=.5),.01) for y in(-.42,.40)]; bol((s*.21,-.68,.30),(.075,.06,.045),klei((255,244,200),.2,licht=2.5,bobbel=0)); slang([(s*.31,-.02,.44),(s*.40,-.06,.50)],.016,zw,glad=False); bol((s*.42,-.06,.52),(.06,.035,.04),zi)
autootje((-1.75,2.25,.05),42)
# ---------- speeltuin ----------
draai([(4.35,-.06),(4.35,.03),(4.05,.035)],klei((196,176,160)),(5.6,6.4,0),sy=.62); draai([(4.05,-.05),(4.05,.05)],klei((70,160,112),.85),(5.6,6.4,0),sy=.62)
hp=klei((206,142,80)); st=klei((196,204,214),.25,metaal=.6,bobbel=0)
for x in(6.6,9.0): [slang([(x,5.4+s*.55,.05),(x,5.4,2.55)],.07,hp,glad=False) for s in(-1,1)]
slang([(6.4,5.4,2.55),(9.2,5.4,2.55)],.075,hp,glad=False)
for x,z in((7.3,.0),(8.3,.25)): [slang([(x+s*.22,5.4,2.5),(x+s*.22+z,5.35-z,.65+z*.3)],.012,klei((90,94,104)),glad=False) for s in(-1,1)]; blok((x+z,5.35-z,.63+z*.3),(.52,.22,.05),klei((230,64,52)),.02)
for x in(2.7,3.7): [blok((x,y,1.1),(.12,.12,2.2),hp,.03) for y in(6.2,7.1)]
blok((3.2,6.65,1.35),(1.15,1.05,.10),hp,.03); draai([(.95,0),(.06,.62)],klei((222,64,52)),(3.2,6.65,2.25)); slang([(3.75,6.4,1.42),(4.3,6.2,1.15),(5.0,5.95,.42),(5.6,5.8,.26)],.05,st); slang([(3.75,6.9,1.42),(4.3,6.7,1.15),(5.0,6.45,.42),(5.6,6.3,.26)],.05,st)
for i in range(14): t=i/13; x=3.75+1.85*t; z=1.36-1.14*(3*t*t-2*t**3); blok((x,6.65-.6*t,z),(.17,.5,.03),st,.01,(0,35*math.sin(math.pi*t)+4,0))
for z in(.35,.7,1.05): slang([(2.62,6.3,z),(2.62,7.0,z)],.035,hp,glad=False)
def lantaarn(x,y): cil((x,y,0),(x,y,3.3),.055,klei((226,228,232))); draai([(.10,0),(.44,.24),(.44,.30),(.12,.40)],klei((230,232,236)),(x,y,3.3)); draai([(.09,-.02),(.40,.20)],klei((255,220,150),.3,licht=7,bobbel=0),(x,y,3.29)); lamp((x,y,3.1),120,(1,.76,.44),.3)
lantaarn(1.55,4.6); lantaarn(10.2,8.5)
blok((9.7,3.6,.45),(1.2,.4,.08),klei((150,156,166)),.03); [blok((9.7+s*.45,3.6,.22),(.08,.34,.44),klei((120,124,134)),.02) for s in(-1,1)]
# ---------- waterkanon ----------
def waterkanon(p):
    with ouder(p):
        bl=klei((40,62,128),.35); wi=klei((236,240,246),.35); zw=klei((34,34,42),.5)
        blok((1.0,0,1.35),(3.6,1.9,1.5),wi,.16); blok((1.0,-.02,1.02),(3.64,1.94,.42),bl,.05); blok((-1.45,0,1.18),(1.35,1.85,1.75),bl,.24); blok((-1.98,0,1.55),(.36,1.55,.62),klei((150,200,230),.08,licht=.12,bobbel=0),.10,(0,-9,0)); blok((-1.45,-.93,1.55),(.8,.06,.58),klei((150,200,230),.08,licht=.12,bobbel=0),.08)
        vel((1.05,-.985,1.62),2.3,.62,plaat(R0+'tex/politie.png')); blok((-2.12,0,.62),(.22,1.9,.34),zw,.08); [bol((-2.17,s*.68,.95),(.06,.15,.12),klei((255,246,210),.2,licht=9,bobbel=0)) for s in(-1,1)]
        for x in(-1.35,.35,2.05): cil((x,-.80,.46),(x,-1.04,.46),.46,zw,.06); cil((x,-1.02,.46),(x,-1.07,.46),.22,klei((200,206,216),.3,metaal=.4),.03)
        for i in range(9): slang([(-2.30,-.9+i*.225,.5),(-2.36,-.9+i*.225,2.15)],.016,klei((90,96,108),.4),glad=False)
        [bol((-1.35,s*.42,2.18),(.17,.24,.15),klei((70,140,255),.2,licht=9,bobbel=0)) for s in(-1,1)]; lamp((-1.35,-.6,2.5),150,(.25,.5,1),.2)
        cil((-.35,0,2.1),(-.35,0,2.34),.34,bl,.04); bol((-.35,0,2.44),.25,klei((90,98,116),.4)); cil((-.38,0,2.46),(-1.35,-.12,2.72),.10,klei((90,98,116),.35)); cil((-1.30,-.12,2.71),(-1.48,-.14,2.76),.14,klei((222,60,50)))
waterkanon((7.0,1.9,.03))
# straal: van het kanon over de schutting, spat uiteen op de paraplu
A=Vector((5.45,1.75,2.82)); B=Vector((-3.0,-.05,2.32)); wm=klei((150,214,250),.06,licht=.18,alfa=.80,bobbel=1); pt=[A.lerp(B,t)+Vector((0,0,4.4*t*(1-t)*.62)) for t in[i/12 for i in range(13)]]
slang(pt,[.09+.012*i for i in range(13)],wm); slang([p+Vector((0,-.06,.07)) for p in pt],[.03+.004*i for i in range(13)],klei((236,250,255),.1,licht=.7,bobbel=0))
for i in range(120): t=random.random(); p=A.lerp(B,t)+Vector((0,0,4.4*t*(1-t)*.62)); r=.12+.25*t; bol(p+Vector((random.gauss(0,r),random.gauss(0,r),random.gauss(-.05,r))),random.uniform(.015,.05),wm,seg=10)
for i in range(95): a=random.uniform(0,6.28); r=random.uniform(.2,1.0); bol(B+Vector((math.cos(a)*r,-.2,abs(math.sin(a))*r*.9-.05)),random.uniform(.02,.075),wm,seg=10)
# ---------- wie doet mee ----------
with ouder((-1.35,-.35,.05)): vader(58)
with ouder((-3.15,-.30,.05)): moeder(52)
with ouder((-3.05,-.05,.05)): # paraplu tegen het waterkanon
    n=8; draai([(.95,-.02),(.88,.14),(.62,.33),(.30,.43),(.04,.47)],klei((226,60,56),.4),(0,.05,1.93),seg=16,rot=(6,16,0)); slang([(.05,.05,1.0),(.12,.05,2.38)],.02,klei((120,80,56)),glad=False)
with ouder((-4.25,-.55,.05)): oma(50)
with ouder((.42,-1.12,.05)): kind(56,staart=True,haar=(150,84,48),shirt=(250,200,60),broek=(214,70,110),wapen='katapult',sch=.80)
with ouder((-2.25,-1.15,.05)): kind(48,sch=.64,shirt=(84,176,96),haar=(240,206,120))
with ouder((1.95,-.75,.52)): dax(66,-12)
with ouder((3.15,-.35,.03)): agent(-62,boos=-.7,mond='bang',buk=.14)
with ouder((4.10,.35,.03)): agent(-52,boos=.9)
with ouder((5.15,-.55,.03)): agent(-52,'gas',snor=(82,50,30),boos=.8)
with ouder((6.45,-.75,.03)): agent(-46,boos=-.4,mond='bang')
# schot uit de vuurspuit: vuurbal met staart, romeinse kaarsen
def vuurbal(p,q,r,kl,bocht=.25,n=9):
    p,q=Vector(p),Vector(q); m=emissie(kl=kl,st=3.4); k=emissie(kl=tuple(min(1,c*.5+.5) for c in kl),st=5); d=q-p; f=lambda t: p+d*t+Vector((0,0,4*bocht*t*(1-t)))
    bol(q,r,m,seg=24); bol(q+Vector((0,-r*.45,0)),r*.72,k,seg=20)
    slang([f(t) for t in(.45,.65,.85,1)],[r*.05,r*.28,r*.55,r*.85],m)
    for i in range(70): t=1-random.random()**1.7*.95; b=r*(.15+1.3*(1-t)); bol(f(t)+Vector((random.gauss(0,b),random.gauss(0,b*.6),random.gauss(-.2*b,b))),r*random.uniform(.04,.16),m if i%3 else k,seg=8)
    lamp(q+Vector((0,-.5,0)),110*r*4,kl,.2)
vuurbal((.15,-1.1,1.42),(3.0,-1.1,2.55),.21,(1,.20,.02)); vuurbal((.15,-1.1,1.36),(1.75,-1.1,2.42),.15,(1,.45,.02),.1)
for q,(x,z,kl) in enumerate(((-.9,2.25,(1,.05,.16)),(.35,2.95,(.05,1,.15)),(1.9,3.45,(1,.5,.02)),(4.4,3.62,(.06,.3,1)))): vuurbal((-2.15,-.95,1.5),(x,-.8,z),.125,kl,.18+.05*q)
rook=klei((236,226,232),.9,alfa=.42,bobbel=2); [bol((-.05+random.gauss(.15,.22),-1.0+random.gauss(0,.15),1.50+random.gauss(.12,.16)),random.uniform(.08,.2),rook,seg=18) for _ in range(8)]
# traangasblik dat de tuin in rolt
cil((-.62,-1.42,.14),(-.40,-1.45,.15),.06,klei((90,100,112),.35,metaal=.4)); gs=klei((200,214,190),.9,alfa=.32,bobbel=2); [bol((-.72-random.random()*.5,-1.35+random.gauss(0,.08),.18+random.random()*.42),random.uniform(.07,.18),gs,seg=16) for _ in range(15)]
b,h,sp=(956,440,24) if SNEL else (1912,880,110)
S.view_settings.exposure=.25
render('spel',b,h,sp,camera((-.1,-19.5,2.7),(-.1,0,1.62),45))
