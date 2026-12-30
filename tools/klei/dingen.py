# Alle losse beelden van de wereld. Maten in spelpixels (26,3 px = 1 m); foto(naam, breedte, hoogte)
import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
from mens import *
WEL=sys.argv[sys.argv.index('--')+1:]
K=1/26.3
wereld((.62,.66,.95),.85); zon((1,.82,.66),3.4,(50,0,-32),.12); zon((.6,.7,1),1.1,(50,0,50),.4); S.render.film_transparent=True; S.view_settings.exposure=.35; S.render.image_settings.color_mode='RGBA'
d=bpy.data.cameras.new('c'); d.type='ORTHO'; cam=bpy.data.objects.new('c',d); C.objects.link(cam); cam.rotation_euler=(math.pi/2,0,0); BLIJF={o.name for o in bpy.data.objects}
def foto(naam,b,h,ppp=5.7,sp=36,x0=0,z0=0):
    if WEL and naam not in WEL and not any(naam.startswith(w[:-1]) for w in WEL if w.endswith('*')): schoon(); return
    W,H=max(2,round(b*ppp)),max(2,round(h*ppp)); d.ortho_scale=max(b,h)*K; cam.location=((x0+b/2)*K,-20,(z0+h/2)*K); render('w/'+naam,W,H,sp,cam); print('KLAAR',naam,flush=True); schoon()
def schoon():
    for o in list(bpy.data.objects):
        if o.name not in BLIJF: bpy.data.objects.remove(o)
    for v in (bpy.data.meshes,bpy.data.curves): [v.remove(m) for m in list(v) if not m.users]
kl=klei; HO=[(222,168,96),(212,156,86),(230,178,108),(204,146,80)]
def B(x0,x1,z0,z1,m,y=0,dy=6,r=.8,rot=(0,0,0)): return blok(((x0+x1)/2*K,y*K,(z0+z1)/2*K),((x1-x0)*K,dy*K,(z1-z0)*K),m,r*K,rot)
def Q(x,z,y=0): return (x*K,y*K,z*K)
def bo(x,z,r,m,y=0,rz=None,**k): return bol(Q(x,z,y),((r if not isinstance(r,tuple) else r[0])*K,(r if not isinstance(r,tuple) else r[1])*K,(r if not isinstance(r,tuple) else r[2])*K),m,**k)
def sl(ps,r,m,**k): return slang([Q(*p) for p in ps],[a*K for a in r] if isinstance(r,(list,tuple)) else r*K,m,**k)
def wiel(x,z,r,y=-6): cil(Q(x,z,y+3),Q(x,z,y-2),r*K,kl((40,38,46),.5),.02); cil(Q(x,z,y-1.6),Q(x,z,y-2.6),r*.5*K,kl((206,210,218),.3,metaal=.4),.01)
# ---- bouw ----
def baksteen(naam,st):
    B(-2,14,-10,140,kl((150,136,128)),2,3,0)
    for r in range(-1,17):
        z=r*8; 
        if r%2: B(.3,11.7,z+.4,z+7.5,kl(st[r%16%len(st)]),0,5,1.4)
        else: B(-6,5.6,z+.4,z+7.5,kl(st[(r+1)%16%len(st)]),0,5,1.4); B(6.2,18,z+.4,z+7.5,kl(st[(r+2)%16%len(st)]),0,5,1.4)
    foto(naam,12,128,5)
baksteen('muur_a',[(188,96,68),(174,86,64),(198,108,78),(182,92,70)]); baksteen('muur_b',[(170,160,156),(156,148,148)])
[B(i*25+.3,i*25+24.7,2.4,7.8,kl(HO[i%4])) for i in range(-1,9)]; B(-5,205,0,2.6,kl((240,236,226)),0,7); foto('vloer',200,8,5)
B(-6,50,2,12,kl((56,50,62)),0,7,1); B(-6,50,.2,2.6,kl((240,236,226)),-1,7,.8); [bo(random.uniform(0,44),12,random.uniform(1,2),kl((150,146,150)),seg=12) for _ in range(20)]; foto('dak_a',44,12)
cil(Q(7,0),Q(7,18),5*K,kl((196,202,210),.35,metaal=.3)); draai([(6.6*K,0),(3*K,5*K)],kl((170,176,186),.35,metaal=.3),Q(7,18.5)); foto('schoorsteen_a',14,24)
B(1,11,0,44,kl((52,112,176)),0,5,1.5); B(3,9,24,39,kl((255,214,130),.3,licht=1.2,bobbel=0),-2,3,1); B(3,9,5,18,kl((44,96,156)),-2,3,1); bo(9.4,21,1.2,kl((250,206,70),.3),-4); foto('deur',12,44)
B(1,11,0,3.4,kl(WIT),0,6,1); B(1,11,28.6,32,kl(WIT),0,6,1); B(1,2.8,0,32,kl(WIT),0,6,.6); B(9.2,11,0,32,kl(WIT),0,6,.6); B(2,10,15,17,kl(WIT),0,5,.6); foto('raam',12,32)
B(0,5,0,7,kl((196,138,78)),0,5,1); foto('trap',5,7,9); B(0,8,-5,25,kl((240,228,206)),0,5,1); foto('binnenmuur',8,20)
def muurt(top):
    for r in range(-1,3): [B(x+.2,x+6.6,r*6.5+.3,r*6.5+6.2,kl(random.choice(((188,96,68),(174,86,64),(198,108,78)))),0,5,1.2) for x in((0,7) if r%2 else (-3.5,3.5,10.5))]
    if top: B(-1,15,8,13,kl((214,210,204)),-1,8,1.5)
muurt(0); foto('muurtje_onder',14,13,7); muurt(1); foto('muurtje_boven',14,13,7)
for n,o in(('schut_a',0),('schut_b',2)):
    [B(x+.3,x+5.7,-4,34,kl(HO[(i+o)%4],.7,bobbel=1.5),(-1 if i%2 else 1),2,.9) for i,x in enumerate((0,6,12))]; foto(n,18,30)
[B(x+.3,x+5.7,-4,26+(i%2)*1.5,kl(HO[(i+1)%4],.7,bobbel=1.5),(-1 if i%2 else 1),2,.9) for i,x in enumerate((0,6,12))]; B(6,12,0,29,kl((196,138,78)),1.6,2); foto('schut_c',18,30)
draai([(21*K,0),(21*K,4*K),(13*K,9*K),(9*K,22*K)],kl((206,206,212)),Q(22,0),sy=.5,seg=4,rot=(0,0,45)) ; B(1,43,0,6,kl((198,200,208)),0,14,2); B(5,39,5,13,kl((206,208,214)),0,10,2); B(10,34,12,22,kl((214,216,222)),0,7,2); [B(12+i*8,16+i*8,14,19,kl((226,60,52)),-3.6,1.5,.6) for i in range(3)]; foto('beton',44,22)
B(0,8,-4,44,kl((206,142,80)),0,6,1.5); foto('speel_paal',8,40); [B(0+i*20.1,19.8+i*20.1,0,8,kl(HO[i%4]),0,8,1.5) for i in range(3)]; foto('speel_plank',60,8)
# ---- kamers ----
def kamer(naam,h,wand,streep_,vloerkl,extra):
    B(-4,92,-4,h+4,kl(wand),8,3,0); [B(x,x+4,0,h+4,kl(streep_),6.2,1,.6) for x in range(0,92,11)]; B(-4,92,0,5,kl(WIT),5.4,2,.8); extra(); lamp(Q(44,h-14,-14),9,(1,.78,.5),.1); foto(naam,88,h,5)
def lijst(x,z,w,h_,k): B(x,x+w,z,z+h_,kl((150,98,56)),5,2,1); B(x+1.6,x+w-1.6,z+1.6,z+h_-1.6,kl(k),4,1.5,.5)
def gord(x,z,w,h_): B(x,x+w,z,z+h_,kl(WIT),5,2,1); B(x+2,x+w-2,z+2,z+h_-2,kl((40,52,110),.3,licht=.3,bobbel=0),4,1.5,.4); [sl([(q,z+h_,3),(q+(1 if q<x+w/2 else -1),z-3,3)],[3.4,2.6],kl((222,84,70))) for q in(x-1,x+4,x+w-4,x+w+1)]; [bo(x+w*f,z+h_*g,1,kl(c,.3,licht=4,bobbel=0),3,seg=10) for f,g,c in((.4,.7,(255,180,80)),(.6,.5,(120,200,255)))]
kamer('kamer_a0',72,(236,196,120),(228,182,102),0,lambda:(gord(30,30,26,28),lijst(68,34,13,17,(110,180,200))))
kamer('kamer_a1',72,(150,204,186),(136,192,174),0,lambda:([B(6+i*13,17+i*13,40,58,kl((226,120,70)),4,5,1.4) for i in range(4)],B(2,60,18,21,kl((206,160,110)),2,8,1),B(4,58,0,18,kl((240,232,214)),3,6,1.4),[B(8+i*13,17+i*13,2,16,kl((226,120,70)),-1,2,1) for i in range(4)]))
kamer('kamer_a2',64,(176,156,214),(164,142,204),0,lambda:(gord(44,24,24,26),lijst(10,40,18,13,(250,180,120))))
kamer('kamer_a3',64,(124,176,220),(110,162,208),0,lambda:([ster(Q(x,z,3),r*K) for x,z,r in((14,50,4),(30,44,3),(58,52,3.4),(76,42,3))],lijst(40,22,16,14,(240,110,100))))
# ---- inboedel ----
def bank():
    b=kl((236,152,44)); B(6,44,3,11,b,0,14,3); B(4,46,9,21,b,5,6,3); [B(x,x+8,2,15,b,-1,15,3) for x in(0,42)]; bo(16,13,(4,3,4),kl((90,150,210)),-6)
bank(); foto('s_bank',50,21); B(0,28,1.5,9,kl((160,104,60)),0,9,1.5); [B(2+i*13,13+i*13,3,7.5,kl((186,124,74)),-4,2,1) for i in range(2)]; [B(x,x+2,0,2,kl((60,44,40))) for x in(3,23)]; foto('s_tvmeubel',28,9)
B(0,27,2.4,18,kl((40,38,46),.4),0,4,1.4); B(1.6,25.4,4,16.6,kl((90,170,230),.2,licht=1.2,bobbel=0),-1.6,2,.5); B(10,17,0,3,kl((40,38,46))); bo(9,10,2.4,kl((255,220,120),.3,licht=3,bobbel=0),-3,seg=12); foto('s_tv',27,18)
B(0,16,.6,35,kl((226,234,238),.4),0,12,2.4); B(1,15,12.6,13.4,kl((150,160,170)),-5.6,1.5,.2); [B(12,13.4,z,z+7,kl((150,160,170),.3,metaal=.4),-7,2,.5) for z in(4,16)]; [B(3+i*4,5.6+i*4,26-i*3,29-i*3,kl(c),-6.2,1,.4) for i,c in enumerate(((230,70,60),(250,200,60)))]; foto('s_koelkast',16,35)
B(0,46,2,9,kl((160,104,60)),0,18,2); B(1,45,8,15,kl(WIT),0,17,3); B(12,46,8,17,kl((90,140,214)),-1,18,3); bo(6.5,17,(6,7,3.4),kl(WIT),-2); B(0,3,0,27,kl((160,104,60)),0,18,1.4); foto('s_bed',46,27)
draai([(3*K,0),(4.4*K,8*K)],kl((214,104,70)),Q(6,0)); [sl([(6,7),(6+a*.5,16),(6+a,20+b)],[1.4,2.2,.6],kl((60,150,84),.7,bobbel=2)) for a,b in((-5,0),(-3,5),(0,6),(3,4),(5,-1))]; foto('s_plant',12,27)
B(0,34,11,14,kl((190,130,78)),0,12,1); [B(x,x+3,0,12,kl((160,104,60))) for x in(1,30)]; B(20,32,5,11,kl((210,150,96)),-2,9,1); foto('s_bureau',34,14); B(0,12,2,10,kl((40,38,46)),0,3,1); B(1,11,3,9,kl((120,220,170),.2,licht=1.2,bobbel=0),-1.4,1.5,.3); B(4,8,0,2.4,kl((40,38,46))); foto('s_scherm',12,10,9)
B(0,25,0,37,kl((160,104,60)),3,6,1); [B(1.6,23.4,z,z+9.6,kl((120,76,48)),.8,3,.4) for z in(1.6,13.2,24.8)]; [B(x,x+2.6,z,z+random.uniform(6.4,9),kl(random.choice(((220,80,70),(70,140,200),(240,190,70),(90,170,110),(230,226,214)))),-1,5,.4) for z in(1.8,13.4,25) for x in(2.2,5,7.8,10.6,13.4,16.2,19)]; foto('s_boekenkast',25,37)
B(0,15,0,12.6,kl((206,160,104)),0,11,1); B(6,9,0,13,kl((230,204,150)),-1,11.4,.3); foto('s_doos',15,13,9)
B(0,19,.5,24,kl((240,240,244),.4),0,13,2); cil(Q(9.5,11,-5),Q(9.5,11,-8),6.6*K,kl((170,178,190),.3,metaal=.4),.02); cil(Q(9.5,11,-7),Q(9.5,11,-8.6),5*K,kl((70,110,160),.1,bobbel=0),.01); bo(15,21,1.3,kl((226,60,52)),-7,seg=12); foto('s_wasmachine',19,24)
sl([(3,0),(3,20)],.6,kl((70,60,66)),glad=False); draai([(3*K,0),(1.6*K,6*K)],kl((250,210,120),.4,licht=2,bobbel=0),Q(3,19)); cil(Q(3,0),Q(3,1.2),2.6*K,kl((70,60,66))); foto('s_lamp',6,26)
B(3,16,8,11,kl((206,70,64)),0,11,1.4); B(3,6,10,22,kl((206,70,64)),0,11,1.4); [B(x,x+1.6,0,9,kl((60,54,60))) for x in(4,13.4)]; foto('s_stoel',19,22)
for i in range(4): draai([((12.5-2.9*i)*K,0),(2.6*K,12*K)],kl((44,120,76),.8,bobbel=2.5),Q(14,7+i*9))
cil(Q(14,0),Q(14,8),2*K,kl((110,70,50))); [bo(14+(12-i*.38)*math.cos(i*2.4),9+i*1.3,1.15,kl(random.choice(((255,80,70),(255,214,90),(90,190,255))),.3,licht=4,bobbel=0),-(12-i*.38)*abs(math.sin(i*2.4)),seg=12) for i in range(26)]; bo(14,47,2.4,kl((255,220,90),.3,licht=4,bobbel=0)); foto('s_kerstboom',28,50)
# ---- buiten ----
def auto(kle,wd,ruit=(120,170,210)):
    m=kl(kle,.35,bobbel=.5); B(1,67,4,14.5,m,0,20,4); B(14,56,12,24,m,0,18,5); [B(a,b,14,21.6,kl(ruit,.12,bobbel=0),-8.4,2.4,1.6) for a,b in((18,34),(36,52))]; [wiel(x,5.4,5.4,-10) for x in(14,54)]; bo(65.6,10,(1.4,3,1.8),kl((255,244,200),.2,licht=3,bobbel=0),-7); bo(2,10,(1.2,3,1.6),kl((230,50,44),.3,licht=1.5,bobbel=0),-7); sl([(1,6,-10),(67,6,-10)],.8,kl((60,56,64)),glad=False)
auto((236,104,40),68); foto('s_auto_a',68,25); auto((60,120,190),68); foto('s_auto_b',68,25)
draai([(30*K,0),(30*K,2.4*K),(27*K,2.8*K)],kl((60,120,210)),Q(30.5,14),sy=.34); draai([(26*K,2.2*K),(26*K,3*K)],kl((40,40,52)),Q(30.5,14),sy=.34); [sl([(x,0),(x,14)],1,kl((190,196,204),.3,metaal=.5),glad=False) for x in(4,20,41,57)]; foto('s_trampoline',61,20)
bol(Q(10.5,15),(8*K,7*K,7*K),kl((222,60,48),.35)); B(2,19,15,16.6,kl((60,56,64)),0,13,.6); [sl([(10.5,12),(x,0)],.9,kl((90,90,100)),glad=False) for x in(4,17)]; bo(10.5,22.6,1.4,kl((60,56,64)),seg=12); foto('s_bbq',21,27)
draai([(4.6*K,0),(5*K,2*K),(5*K,10*K),(2.4*K,13*K)],kl((226,72,54),.4),Q(5.5,0)); cil(Q(5.5,12.6),Q(5.5,16),1.8*K,kl((190,196,204),.3,metaal=.5)); foto('s_gasfles',11,16)
bol(Q(24,12),(15*K,9*K,7*K),kl((70,160,90))); sl([(12,13,-3),(-1,17,-3)],1.1,kl((190,130,78)),glad=False); wiel(44,4.6,4.6,-3); sl([(36,9),(44,4.6)],1.1,kl((90,90,100)),glad=False); sl([(18,6),(13,0)],1.1,kl((90,90,100)),glad=False); foto('s_kruiwagen',58,19)
bol(Q(17,12),(11*K,3*K,11*K),kl((230,232,236),.35),rot=(0,0,30)); sl([(17,12),(8,14,-10)],.7,kl((150,156,166)),glad=False); bo(8,14,1.8,kl((90,90,100)),-10,seg=12); sl([(17,0),(17,8)],1.4,kl((150,156,166)),glad=False); foto('s_schotel',30,24)
B(3,19,2,19,kl((64,140,84)),0,13,2.4); B(1.6,20.4,18.4,22,kl((50,116,70)),-1,15,1.4); wiel(17,2.8,2.8,-6); foto('s_kliko',22,23)
draai([(12*K,0),(12*K,1.6*K)],kl((238,234,224)),Q(25,14),sy=.6); sl([(25,0),(25,14)],1.4,kl((190,196,204)),glad=False); [ (B(x,x+10,7,9,kl((238,234,224)),0,9,.8),B((x if x<25 else x+8.4),(x if x<25 else x+8.4)+1.8,8,21,kl((238,234,224)),0,9,.8),[sl([(x+q,0),(x+q,8)],.7,kl((190,196,204)),glad=False) for q in(1.5,8.5)]) for x in(1,39)]; foto('s_tuinset',50,23)
cil(Q(11,0),Q(11,88),1.3*K,kl((228,230,234)),.01); draai([(2.4*K,0),(10*K,5.4*K),(10*K,6.8*K),(2.6*K,9*K)],kl((232,234,238)),Q(11,88)); draai([(2*K,0),(9*K,4*K)],kl((255,220,150),.3,licht=8,bobbel=0),Q(11,87.7)); foto('s_lantaarn',22,100)
def boom(x,h,seed,kle=(96,66,66)):
    random.seed(seed); m=kl(kle)
    def tak(p,dd,l,r,n):
        q=p+dd*l*.5+Vector((random.uniform(-.06,.06)*l,0,0)); e=p+dd*l; slang([p,q,e],[r,r*.85,r*.68],m,vz=3)
        if n: [tak(e,(dd+Vector((random.uniform(-.85,.85),random.uniform(-.3,.3),random.uniform(-.05,.45)))).normalized(),l*random.uniform(.62,.8),r*.64,n-1) for _ in range(3)]
    tak(Vector((x*K,0,0)),Vector((0,0,1)),h*.31*K,h*.026*K,4)
boom(46,140,5); foto('s_boom',93,144); random.seed(9)
B(0,60,1,14,kl((178,120,72)),0,13,2); [ [bo(6+i*9.6+4.2*math.cos(a),17+(i%2)*2+2.4*math.sin(a),2,kl(random.choice(((240,90,110),(250,200,70),(250,250,240)))),-3,seg=12) for a in range(0,6)] for i in range(6)]; [bo(6+i*9.6,16+(i%2)*2,1.9,kl((250,210,80)),-5,seg=12) for i in range(6)]; [bo(3+i*7,14,3.4,kl((80,150,80),.8,bobbel=2)) for i in range(9)]; foto('s_bloembak',60,23)
[B(3+i*6.6,9.2+i*6.6,0,40,kl(HO[i%4],.7,bobbel=1.5),0,30,.8) for i in range(10)]; B(22,40,0,33,kl((70,150,120)),-15.4,2,1); bo(37,17,1.1,kl((250,206,70)),-17,seg=12); B(46,60,18,30,kl(WIT),-15.4,2,1); B(47.6,58.4,19.6,28.4,kl((255,214,130),.3,licht=1.6,bobbel=0),-16.4,1.5,.4); B(-1,72,39,44,kl((66,58,68)),0,36,1.6); B(3,68,43,47,kl((78,68,78)),0,30,1.6); foto('s_schuur',71,51)
with ouder(Q(15,0),62,.62):
    zi=kl((206,212,222),.28,metaal=.45,bobbel=.3); zw=kl((34,34,42),.4); bol((0,-.12,.27),(.33,.66,.17),zi); blok((0,.02,.24),(.64,1.05,.24),zi,.11); blok((0,.22,.44),(.44,.42,.10),zw,.04); bol((0,.42,.52),(.20,.09,.20),zw); blok((0,-.02,.52),(.50,.02,.18),kl((150,200,230),.08,alfa=.6,bobbel=0),.01,(-32,0,0))
    slang([(.13*math.cos(a),.10+.05*math.sin(a),.56+.12*math.sin(a)) for a in[i*math.pi/4 for i in range(8)]],.02,zw,gesloten=True); [cil((s*.30,y,.15),(s*.385,y,.15),.15,zw,.03) for s in(-1,1) for y in(-.42,.40)]; [cil((s*.37,y,.15),(s*.395,y,.15),.085,kl((214,218,226),.3,metaal=.5),.01) for s in(-1,1) for y in(-.42,.40)]; [bol((s*.21,-.68,.30),(.075,.06,.045),kl((255,244,200),.2,licht=3,bobbel=0)) for s in(-1,1)]
foto('s_speelauto',30,14,7)
hp=kl((206,142,80))
[sl([(x+s*5,0,s*8),(x,48,0)],1.9,hp,glad=False) for x in(5,75) for s in(-1,1)]; sl([(1,48),(79,48)],2.1,hp,glad=False); [([sl([(x+q,47),(x+q+dx,16)],.4,kl((90,94,104)),glad=False) for q in(-5,5)],B(x-7+dx,x+7+dx,14,16.4,kl(k),0,6,1)) for x,dx,k in((26,-5,(226,60,52)),(54,6,(250,196,60)))]; foto('s_schommel',80,50)
st=kl((200,208,218),.25,metaal=.6,bobbel=0); [sl([(2,30,y),(16,29,y),(36,10,y),(50,4,y),(58,3.4,y)],1.4,st) for y in(-5,5)]; [B(4+i*3.2,7.4+i*3.2,z,z+1.2,st,0,10,.3,(0,rr,0)) for i in range(16) for t in[i/15] for z in[29*(1-(3*t*t-2*t**3))+2.6] for rr in[42*math.sin(math.pi*t)]]; sl([(44,0),(44,7)],1.4,hp,glad=False); foto('s_glijbaan',60,34)
draai([(17*K,0),(1.4*K,13*K)],kl((226,60,52)),Q(17,0),seg=4,rot=(0,0,45)); foto('s_speeldak',34,15)
B(0,34,9,12,kl((150,156,166)),0,9,1); B(0,34,14,20,kl((150,156,166)),3,2,1); [B(x,x+2.4,0,17,kl((110,114,124)),1,7,.6) for x in(4,27)]; foto('s_parkbank',34,20)
def mewagen(W,H_,neus,tekst,kanon):
    bl=kl((40,62,128),.35,bobbel=.5); wi=kl((236,240,246),.35,bobbel=.5); zw=kl((34,34,42),.5)
    B(neus-4,W-2,7,H_,wi,0,30,5); B(neus-4,W-2,14,23,bl,-1,30.4,1); B(3,neus+4,7,H_-(4 if kanon else 6),bl,0,30,6); B(6,neus-2,H_*.52,H_-9,kl((130,180,214),.12,licht=.15,bobbel=0),-15,2,2); vel(Q((neus+W)/2,H_-10,-16.4),(W-neus)*.72*K,(W-neus)*.72*K*.323,plaat(R0+'tex/politie.png')); B(0,6,4,10,zw,0,30,2); bo(3.4,14,(1.6,3.4,3),kl((255,246,210),.2,licht=8,bobbel=0),-10); sl([(3,5,-15),(W-2,5,-15)],1.2,zw,glad=False); [wiel(x,8.4,8.4,-15) for x in((22,W-24) if not kanon else (26,W-52,W-26))]
    [bo(neus-6+q,H_-(2 if kanon else 3),(3,4,2.6),kl((70,140,255),.2,licht=9,bobbel=0)) for q in(-6,4)]; [sl([(-.4+3,4+0,-14+i*4),(1.6,H_*.8,-14+i*4)],.5,kl((90,96,108)),glad=False) for i in range(8)]
mewagen(118,50,38,'',0); foto('s_mebus',118,52,5); mewagen(150,58,46,'',1); cil(Q(66,57),Q(66,63),8*K,kl((40,62,128),.35)); bo(66,66,6.6,kl((90,98,116),.4)); foto('s_waterkanon',150,74,5)
cil(Q(28,6),Q(2,10),2.7*K,kl((90,98,116),.35)); cil(Q(5,9.6),Q(.6,10.2),3.8*K,kl((222,60,50))); foto('s_kanonloop',32,14,7)
[B(x,x+2,0,24,kl((90,96,108)),0,3,.6) for x in(1,31)]; B(0,34,14,22,kl((240,240,244)),-1,2,1); [B(2+i*8,6+i*8,14,22,kl((226,60,52)),-2.2,1,.6) for i in range(4)]; foto('s_hek',34,24)
