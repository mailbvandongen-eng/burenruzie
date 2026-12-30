import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
from figuren import *
S.render.film_transparent=True; T=R0+'tex/'; wereld((.7,.75,1),.9); zon((1,.9,.8),3.2,(42,0,-30),.2)
bron=open(R0+'scene_spel.py').read(); i=bron.index('def emissie('); j=bron.index('bpy.context.view_layer.update(); v=vel'); exec(bron[i:j])
rs=random.Random(3)
def touw(x0,x1,y,deel): # x0 = vast eind; brandt van x1 af
    d=1 if x1>x0 else -1; L=abs(x1-x0); f=lambda t:(x0+d*L*t,0,y+.05*math.sin(t*9)); e=deel
    slang([f(t*e/12) for t in range(13)],.085,klei((214,178,120),.8,bobbel=3)); 
    for k in range(int(L*e/.13)): t=k*.13/L; p=f(t); slang([(p[0]-.05,-.075,p[2]-.07),(p[0]+.05,-.085,p[2]+.07)],.017,klei((168,122,74)),glad=False,vz=3)
    slang([f(e+(1-e)*t/8) for t in range(9)],[.05-.004*t for t in range(9)],klei((62,56,62),.9,bobbel=3)); p=Vector(f(e))
    bol(p,.12,emissie(kl=(1,.55,.08),st=5),seg=20); bol(p+Vector((0,-.08,0)),.075,emissie(kl=(1,.95,.7),st=8),seg=16)
    for _ in range(46): a=rs.uniform(0,6.28); q=rs.uniform(.14,.42); slang([p+Vector((math.cos(a)*q*.7,-.05,math.sin(a)*q*.7)),p+Vector((math.cos(a)*q,-.05,math.sin(a)*q))],rs.uniform(.005,.014),emissie(kl=rs.choice(((1,.7,.12),(1,.4,.05),(1,.92,.6))),st=6),glad=False,vz=2)
def bordje(x,y,b,h,tekst,tb,th): blok((x,0,y),(b,.10,h),klei((247,243,230),.3,bobbel=.4),.05); [bol((x+s*(b/2-.09),-.05,y),.028,klei((150,154,160),.3,metaal=.7),seg=12) for s in(-1,1)]; vel((x,-.056,y),tb,th,plaat(T+tekst+'.png',.4))
def knop(x,y,r,kl): cil((x,.12,y),(x,-.06,y),r,klei(tuple(int(c*.72) for c in kl)),.05); cil((x,.0,y),(x,-.14,y),r*.90,klei(kl,.45),.06)
Y=lambda v:8.8-v
touw(4.05,8.25,Y(.62),.82); touw(15.07,10.87,Y(.62),.64); bordje(2.85,Y(.62),2.3,.78,'h_team',1.95,.75); bordje(16.10,Y(.62),1.75,.78,'h_me',1.7,.654); 
for x,t in((4.55,'h_82'),(14.57,'h_64')): cil((x,.0,Y(.62)),(x,-.16,Y(.62)),.44,klei((252,206,70),.4),.05); vel((x,-.166,Y(.62)),.72,.48,plaat(T+t+'.png',.4))
# wekker met de beurttijd
c=(9.56,Y(.72)); cil((c[0],.1,c[1]),(c[0],-.12,c[1]),.60,klei((206,52,46),.35),.06); cil((c[0],0,c[1]),(c[0],-.135,c[1]),.49,klei((250,246,232),.4),.02); vel((c[0],-.14,c[1]),.86,.86,plaat(T+'h_28.png',.4)); [bol((c[0]+s*.40,0,c[1]+.52),(.2,.12,.15),klei((206,52,46),.35),(0,s*38,0)) for s in(-1,1)]; slang([(c[0]-.14,0,c[1]+.60),(c[0],0,c[1]+.74),(c[0]+.14,0,c[1]+.60)],.03,klei((190,196,204),.3,metaal=.6))
# pijlen van klei
def pijl(x,y,r,rot): 
    knop(x,y,r,(250,196,60))
    with ouder((x,-.16,y),rot=(0,rot,0)): s=r*.42; slang([(-s*.6,0,-s),(s*.75,0,0),(-s*.6,0,s)],r*.13,klei((60,36,40)),glad=False)
pijl(1.05,Y(7.75),.62,180); pijl(3.25,Y(7.75),.62,0); pijl(2.15,Y(6.75),.52,-90)
# wapen: vuurwerkspuit op karton; vuurknop: vlam
blok((15.55,0,Y(7.75)),(1.75,.10,1.30),klei((206,160,104),.8,bobbel=2),.05,(0,3,0)); [blok((15.55+s*.80,-.05,Y(7.75)+s*.52),(.44,.03,.20),klei(TAPE,.35),.01,(0,-s*38,0)) for s in(-1,1)]
with ouder((15.62,-.55,Y(7.85)),rot=(-30,0,64),sch=.92): vuurspuit()
knop(17.75,Y(7.45),.92,(222,48,42)); v=(17.75,Y(7.45))
def vlam(s,kl,y): draai([(.02,-.50),(.24,-.44),(.36,-.22),(.31,.05),(.17,.30),(.05,.56),(.004,.66)],emissie(kl=kl,st=1.6) if s<.6 else klei(kl,.35,licht=.5),(v[0]+.02,y,v[1]-.02-(1-s)*.18),sy=.35).scale=(s,1,s)
vlam(1,(255,150,30),-.22); vlam(.56,(1,.88,.25),-.40)
# naamkaartjes op tape
def kaart(x,y,t,rot): 
    with ouder((x,0,y),rot=(0,rot,0)): blok((0,0,0),(.98,.03,.38),klei((246,232,184),.6,bobbel=.6),.01); vel((0,-.02,0),.90,.364,plaat(T+t+'.png',.6))

d=bpy.data.cameras.new('c'); d.type='ORTHO'; d.ortho_scale=19.12; o=bpy.data.objects.new('c',d); C.objects.link(o); o.location=(9.56,-20,4.4); o.rotation_euler=(math.pi/2,0,0)
S.view_settings.exposure=.15; render('hud',1912,880,90,o)
