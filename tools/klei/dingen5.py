# Het vuurwerk van 8.2: Cobra, kaarsen, shells, fonteinen, keukenmeid, random
import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
WEL=[]; bron=open('/root/data/burenruzie-bron/me/dingen.py').read(); from mens import *
exec(bron[bron.index('K=1/26.3'):bron.index('# ---- bouw ----')]); P=lambda n: foto(n,60,60,5)
def vonk(x,z,y=-2,r=3.2): bo(x,z,r*.55,kl((255,236,170),.3,licht=9,bobbel=0),y,seg=14); [sl([(x+r*.9*math.cos(a),z+r*.9*math.sin(a),y),(x+r*1.7*math.cos(a),z+r*1.7*math.sin(a),y)],.34,kl((255,170,50),.3,licht=8,bobbel=0),glad=False) for a in[i*.785 for i in range(8)]]
with ouder(Q(30,29),rot=(0,24,0)):
    cil(Q(0,-22),Q(0,20),8.4*K,kl((176,26,32),.35)); vel(Q(0,-1,-8.7),13*K,38*K,plaat(R0+'tex/l_cobra.png',.35)); [cil(Q(0,z),Q(0,z+2.4),8.8*K,kl((250,206,70),.3,metaal=.4),.006) for z in(-22,18)]; sl([(0,20,0),(3,25,0),(-1,29,0)],1.1,kl((70,150,84)))
vonk(43,54); P('w_cobra')
def kaarsje(x0,z0,x1,z1,k,r=4.4,y=0): cil(Q(x0,z0,y),Q(x1,z1,y),r*K,kl(k),.01); dx,dz=x1-x0,z1-z0; [cil(Q(x0+dx*f,z0+dz*f,y),Q(x0+dx*(f+.05),z0+dz*(f+.05),y),(r+.35)*K,kl(WIT),.006) for f in(.2,.45,.7)]; cil(Q(x0+dx*.985,z0+dz*.985,y),Q(x0+dx*1.003,z0+dz*1.003,y),r*.75*K,kl((38,28,30)),.003)
kaarsje(11,11,42,42,(226,60,56)); [bo(47+i*4,47+i*3.4-i*i*.5,2.6-.2*i,kl(k,.3,licht=2.4,bobbel=0),-3,seg=16) for i,k in enumerate(((255,90,70),(255,214,80),(100,220,130)))]; P('w_kaars1')
for q,(o,k) in enumerate(((-6.4,(66,170,90)),(0,(250,196,40)),(6.4,(226,60,56)))): kaarsje(12+o,12-o,42+o,42-o,k,4.2,-abs(q-1)*-2)
for f in(.28,.40,.72): sl([(12+30*f-10,12+30*f+10,-5.4),(12+30*f+10,12+30*f-10,-5.4)],1.9,kl(TAPE,.35),glad=False)
P('w_kaars3')
def shell(n,k,k2,extra=None,r=15):
    bol(Q(30,26),(r*K,)*3,kl(k,.5)); draai([(r*1.015*K*math.cos(a),r*1.015*K*math.sin(a)) for a in[-.16,-.05,.05,.16]],kl(k2),Q(30,26)); [sl([(30+r*1.01*math.cos(a)*s,26+r*1.01*math.sin(a),-1) if False else (30+s*r*.55*math.cos(a),26+r*1.0*math.sin(a),-r*.87*math.cos(a)) for a in[i*.314-1.57 for i in range(11)]],.7,kl(k2)) for s in(-1,1)]
    cil(Q(30,26+r*.94),Q(30,26+r*1.2),r*.22*K,kl((196,150,98))); sl([(30,26+r*1.15),(33,26+r*1.42),(29,26+r*1.6)],1,kl((70,150,84))); vonk(29,26+r*1.62); extra and extra(); P(n)
shell('w_goud',(180,120,30),(255,214,90),lambda:[sl([(30+x,30-abs(x)*.5,-15.6),(30+x*1.5,20-abs(x)*.7,-15)],[1.1,.4],kl((255,226,120),.3,licht=1.6,bobbel=0)) for x in(-6,-3,0,3,6)])
shell('w_knetter',(70,60,110),(230,236,250),lambda:[ster(Q(30+x,26+z,-16),r*K) for x,z,r in((-6,4,3.4),(6,3,3),(0,-6,3.6),(1,8,2.4))])
shell('w_vlinder',(206,70,140),(120,220,240),lambda:[(bol(Q(30+s*4.6,28,-15),(4.4*K,1.4*K,5.4*K),kl((120,226,240)),rot=(0,s*24,0)),bol(Q(30+s*3.6,21,-15),(3*K,1.2*K,3.6*K),kl((250,210,80)),rot=(0,-s*20,0))) for s in(-1,1)]+[sl([(30,18,-16.4),(30,33,-16)],1.2,kl((50,30,50)))])
shell('w_reus',(44,56,84),(226,60,52),lambda:(sl([(20,22,-19),(25,27,-20.6),(30,22,-21),(35,27,-20.6),(40,22,-19)],1.5,kl((255,206,70)))),20)
def fontein(n,k,licht):
    draai([(12*K,0),(12.6*K,1.4*K),(3.2*K,30*K),(2.4*K,31*K)],streep(k,(250,240,220),6,'Z'),Q(30,6)); B(16,44,3,7,kl((60,50,70)),0,20,1.6); rs=random.Random(3)
    for i in range(26): a=1.57+rs.uniform(-.62,.62); l=rs.uniform(8,22); sl([(30+2*math.cos(a),37,-2),(30+l*.7*math.cos(a),37+l*.75,-2),(30+l*1.15*math.cos(a),37+l*.92*math.sin(a),-2)],[.9,.7,.25],kl(licht,.3,licht=2.2,bobbel=0),vz=3)
    P(n)
fontein('w_fontein',(214,60,120),(255,214,110)); fontein('w_fontein_1',(60,130,214),(120,210,255)); fontein('w_fontein_2',(60,160,90),(150,255,150))
with ouder(Q(30,28),rot=(0,40,0)): # gillende keukenmeid
    cil(Q(0,-14),Q(0,12),7*K,kl((250,196,60),.4)); bol(Q(0,13),(7*K,7*K,5*K),kl((250,196,60),.4)); bol(Q(0,2,-7),(3.6*K,1.6*K,4.8*K),kl((92,22,28))); [(bo(s*3,9,2.4,kl(WIT,.3),-6.4),bo(s*3,9.2,1.1,kl(ZW),-8.4,seg=12)) for s in(-1,1)]; [sl([(s*6,0),(s*12,6),(s*10,11)],1.3,kl((250,196,60))) for s in(-1,1)]; draai([(8*K,0),(4*K,5*K),(1*K,7*K)],kl(WIT),Q(0,15))
vonk(18,14); P('w_keukenmeid')
B(9,51,6,46,kl((92,42,168),.5),0,34,2.4); vel(Q(30,26,-17.4),40*K,38*K,plaat(R0+'tex/l_vraag.png')); B(7,53,44,50,kl((250,196,60)),0,36,2); sl([(30,50),(33,54),(29,57)],1,kl((70,150,84))); vonk(28,57); P('w_random')
