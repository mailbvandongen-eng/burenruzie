# De tuin en het speelveld: schutting als decor (losse delen van 22 breed), poort, kopgevel, straatschutting, haag, grasrand
import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
bron=open('/root/data/burenruzie-bron/me/dingen.py').read(); from mens import *
exec(bron[bron.index('WEL='):bron.index('# ---- bouw ----')])
GO=[(232,172,92),(218,154,78),(240,184,106),(208,144,72),(226,164,86)]; ME=kl((198,204,212),.3,metaal=.6)
def planken(b,h,kls,breed=5.5,los=0,dik=1.7): # dubbele rij: om en om voor en achter de regels
    for z in(11,h*.52,h-9): B(-1,b+1,z-2,z+2,kl((168,112,58)),1.6,2.4,.6)
    n=round(b/breed)
    for i in range(n):
        v=i%2; k=kls[(i*3+los)%len(kls)]; dz=random.uniform(-1.1,.6)
        B(i*breed+(.35 if v else -.55),(i+1)*breed-(.35 if v else -.55),-3,h-1.4+dz,kl(k,.72,bobbel=1.6),3.4 if v else -.6,dik,.7)
        if random.random()<.5: bo(i*breed+breed/2+random.uniform(-1,1),random.uniform(14,h-14),(.75,.4,1.1),kl((150,92,44)),-1.5 if not v else 2.4,seg=10)
for i in range(4): random.seed(i+3); planken(22,66,GO,los=i*2); foto(f'tuin_{i}',22,66,6)
random.seed(8); planken(22,66,GO,los=1); B(8.5,13.5,0,68,kl((206,146,76)),-2.2,3,1); foto('tuin_paal',22,66,6)
random.seed(9); planken(22,66,GO,los=3); sl([(12,8,-5),(9,49,-4)],1.1,kl((206,60,44)),glad=False); sl([(6.4,49,-4),(11.6,50,-4)],1.5,kl((36,34,42))); bol(Q(12.4,6.5,-5),(3.4*K,1.2*K,5*K),kl((110,112,122),.35,metaal=.4)); foto('tuin_schep',22,66,6)
random.seed(10); planken(44,64,GO,los=2) # poort: palen, bovenregel, beslag
[B(x,x+4.6,-2,71,kl((214,154,82)),-2.4,4,1.1) for x in(-.2,39.6)]; B(-1,45,67,71.6,kl((224,166,92)),-2.6,4.4,1.1); [B(5,24,z,z+3,ME,-3.6,1,.5) for z in(12,52)]; [bo(q,z+1.5,.8,kl((120,126,136)),-4.4,seg=10) for z in(12,52) for q in(8,14,20)]; B(31,41,33,36,ME,-3.8,1.2,.5); bo(33,34.6,1.7,ME,-4.6,seg=14); foto('tuin_poort',44,72,6)
GR=[(150,144,142),(166,160,156),(138,132,134),(158,150,146)]
for i in range(3): random.seed(20+i); [B(j*5.5+.3,(j+1)*5.5-.3,-3,53+random.uniform(-1.6,1.2),kl(GR[(j+i)%4],.8,bobbel=1.8),random.uniform(-.3,.3),1.7,.6) for j in range(4)]; [B(-1,23,z,z+3,kl((120,114,118)),1.8,1.6,.5) for z in(12,40)]; foto(f'straat_{i}',22,56,5.5)
for n,s in(('s_haag',4),('s_haag_b',6)):
    random.seed(s); [bo(random.uniform(4,62),random.uniform(6,30),(random.uniform(7,10),5,random.uniform(6,9)),kl(random.choice(((58,112,74),(48,98,70),(72,128,78),(66,104,62))),.8,bobbel=2.6),random.uniform(0,4)) for _ in range(34)]; B(4,62,0,22,kl((44,88,64)),4,5,3); foto(n,66,40,5)
for n,s in(('s_grasrand',2),('s_grasrand_b',5)):
    random.seed(s)
    for i in range(46):
        x=random.uniform(1,43); h=random.uniform(5,12); sl([(x,0,random.uniform(-3,2)),(x+random.uniform(-1,1),h*.6,-1),(x+random.uniform(-3,3),h,-2)],[1.2,1,.3],kl(random.choice(((86,150,72),(70,132,70),(112,170,84),(98,120,64)))),glad=False)
    [bo(random.uniform(4,40),random.uniform(8,12),1.3,kl(random.choice(((240,240,232),(196,130,210),(250,206,90)))),-3.5,seg=10) for _ in range(5)]; foto(n,44,14,6)
# kopgevel van het rijtjeshuis: baksteen, witte band, raampje, regenpijp; het inpakscript knipt hem in blokken
random.seed(1); B(-3,65,-8,140,kl((150,136,128)),2,3,0); ST=[(188,96,68),(174,86,64),(198,108,78),(182,92,70),(168,82,62)]
for r in range(-1,18):
    for c in range(-1,6): x=c*12.4+(6.2 if r%2 else 0); B(x+.3,x+12.1,r*7.8+.4,r*7.8+7.4,kl(ST[(r*2+c*3)%5]),0,5,1.3)
B(-3,65,65,71,kl((242,240,232)),-1,6,1.2); B(30,51,86,112,kl(WIT),-1.4,6,1.2); B(32.6,48.4,88.6,109.4,kl((255,214,130),.3,licht=1.5,bobbel=0),-3.4,3,.6); B(39.7,41.3,88,110,kl(WIT),-4.4,2,.4); B(28,53,83,86.4,kl((214,210,204)),-2,8,1)
sl([(57,-4,-4),(57,140,-4)],2,kl((206,212,220),.35,metaal=.3),glad=False); [B(54,60,z,z+2,kl((170,176,186)),-4,5,.6) for z in(30,100)]; foto('kopgevel',62,132,5.6)
B(-4,70,2.4,12,kl((58,52,64)),0,9,1.4); B(-4,69,.2,3,kl((242,240,232)),-1,9,.8); [bo(random.uniform(2,64),12,random.uniform(1,2),kl((150,146,150)),seg=12) for _ in range(22)]; foto('kopdak',72,13,5.6)
# dwarsschutting: op de kop gezien, met twee dikke palen, kappen en een betonnen voet
random.seed(31); DO=[(196,128,62),(182,114,54),(206,138,70)]; [B(6+i*6+.3,12+i*6-.3,3,68+random.uniform(-1,1),kl(DO[i%3],.75,bobbel=1.6),1+(i%2)*1.6,3,.8) for i in range(4)]
[B(5,31,z,z+5,kl((150,92,44)),-1.8,2.4,.8) for z in(16,38,58)]; [(B(x,x+7.6,-3,70,kl((168,104,50),.75,bobbel=1.8),-2,7,1.4),draai([(6.4*K,0),(6.4*K,1.6*K),(.6*K,4.2*K)],kl((96,58,34)),Q(x+3.8,69.6,-2),seg=4,rot=(0,0,45))) for x in(.2,28.2)]; B(-1,37,-2,7,kl((172,170,178)),-3,8,1.4); foto('dwars',36,74,6)
