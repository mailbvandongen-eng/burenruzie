# Alle figuren met houdingen. mens(naam, houding, delen): delen 'alles' | 'lijf' (zonder armen) | 'armen' (armen met wapen, gericht langs -Y)
from figuren import *
BR=(92,58,38); DB=(196,156,92); BL_=(238,206,120); KAST=(140,70,40)
WIE=dict(
 f01=dict(mond='open',sch=1.0,dik=1.22,kop='glad',haar=(186,92,36),top='badjas',been=HUID,schoen=(150,70,46),boos=.8,wenk=(176,140,118),neus=.105),
 f02=dict(sch=1.0,dik=.84,kop='lang',haar=BR,top='sport',kl=(30,170,160),broek=(48,46,66),schoen=(250,120,60),boos=.35,wenk=(80,50,34),neus=.066,rimpel=1,band=(250,120,60)),
 f03=dict(mond='open',sch=1.13,dik=1.08,kop='pet',haar=(96,66,44),pet=(206,44,40),top='trui',kl=(70,96,72),broek=(58,72,110),schoen=(240,240,236),boos=.6,wenk=(84,58,40),neus=.088),
 f04=dict(sch=1.02,dik=.84,kop='stekels',haar=(244,212,112),top='jas',kl=(46,44,52),kl2=(236,232,224),broek=(64,84,130),schoen=(60,50,46),boos=.6,wenk=(196,156,80),neus=.082),
 f05=dict(sch=.98,dik=.80,kop='hoog',haar=(104,62,40),top='jurkje',kl=(122,74,170),broek=(40,38,52),schoen=(40,38,52),boos=.45,wenk=(90,56,38),neus=.062,oor=(250,200,60)),
 f06=dict(sch=.98,dik=.80,kop='krullen',haar=(190,148,88),top='roze',been=HUID,schoen=(255,250,250),boos=.45,wenk=(150,112,64),neus=.062,oor=(250,200,60)),
 f07=dict(sch=1.0,dik=.92,kop='f01',haar=(184,142,84),top='jas',kl=(84,124,180),kl2=(250,214,90),broek=(44,48,66),schoen=(250,250,250),boos=.4,wenk=(140,104,60),neus=.062),
 f08=dict(sch=.82,dik=1.0,kop='heks',haar=(150,98,58),top='tover',kl=(112,58,170),broek=(80,40,130),schoen=(60,34,92),boos=.4,wenk=(120,78,48),neus=.066),
 f09=dict(sch=1.0,dik=.80,kop='vlechten',haar=KAST,top='jurkje',kl=(250,190,50),broek=(230,90,110),schoen=(255,255,255),boos=-.35,wenk=(110,54,32),neus=.062,blij=1,bloem=(240,90,130)),
 f10=dict(sch=.80,dik=.94,kop='staart',haar=BL_,top='voetbal',kl=(240,120,40),broek=(40,50,90),schoen=(40,200,120),boos=.6,wenk=(196,160,86),neus=.066),
 f11=dict(sch=.71,dik=.92,kop='kuif',haar=(206,150,80),top='nerd',kl=(70,130,190),broek=(120,96,70),schoen=(90,60,44),boos=.15,wenk=(160,112,60),neus=.066),
 truus=dict(sch=.86,dik=.98,kop='knot',haar=(214,214,220),top='oma',been=(214,180,150),schoen=(110,72,54),boos=.5,mond='grijns',wenk=(200,200,206),neus=.08,rol=1),
 greet=dict(sch=.98,dik=1.12,kop='krul',haar=(200,62,40),top='roze',kl=(92,196,170),been=HUID,schoen=(255,250,250),boos=.6,mond='grijns',wenk=(120,40,40),neus=.074,oor=(250,200,60)),
 appie=dict(sch=1.0,dik=1.32,kop='kaal',haar=(60,48,44),top='hemd',kl=(246,242,230),broek=(48,92,170),schoen=(246,200,70),boos=.8,mond='open',wenk=(50,40,38),neus=.10),
 sjonnie=dict(sch=1.04,dik=.94,kop='matje',haar=(222,184,96),top='sport',kl=(210,44,60),broek=(210,44,60),schoen=(250,250,250),boos=.7,mond='open',wenk=(170,130,60),neus=.084,snor=1,ketting=1),
 me1=dict(sch=1.02,me=1,boos=.9), me2=dict(sch=.98,me=1,boos=-.7,bang=1), me3=dict(sch=1.0,me=1,boos=.7,snor2=(80,50,30),dik=1.15), me4=dict(sch=1.0,me=1,boos=.5,vlecht=(214,170,90),dik=.92,neus=.066))
ME=('me1','me2','me3','me4')
def haar(w,z): # hoofd op hoogte z
    k=w.get('kop'); hk=klei(w.get('haar',BR),.75,bobbel=2.2)
    if k=='kaal': [bol((s*.27,.09,z+.02),(.05,.13,.12),hk) for s in(-1,1)]; bol((0,.24,z-.02),(.22,.06,.11),hk)
    if k in('lang','half'):
        L=.62 if k=='lang' else .26; bol((0,.05,z+.11),(.315,.29,.25),hk); bol((0,.17,z-.05-L*.35),(.30,.15,.24+L*.52),hk)
        for s in(-1,1): slang([(s*.10,-.19,z+.28),(s*.25,-.17,z+.17),(s*.315,.0,z-.05),(s*.31,.07,z-.12-L*.72)],[.05,.075,.075,.045],hk)
        slang([(.03,-.17,z+.33),(-.10,-.235,z+.24),(-.21,-.20,z+.15)],[.05,.05,.02],hk)
    if k=='hoog': # hoge lange paardenstaart
        bol((0,.05,z+.10),(.305,.29,.25),hk); el=klei((250,200,60)); bol((0,.20,z+.36),.06,el); slang([(0,.20,z+.37),(0,.36,z+.50),(0,.50,z+.30),(0,.50,z-.10),(0,.43,z-.52)],[.075,.115,.125,.10,.02],hk); slang([(.03,-.17,z+.33),(-.10,-.235,z+.25),(-.22,-.18,z+.16)],[.045,.045,.018],hk); [slang([(s*.25,-.14,z+.18),(s*.30,-.10,z+.0),(s*.29,-.09,z-.16)],[.045,.034,.010],hk) for s in(-1,1)]
    if k=='krullen': # grote losse krullen
        bol((0,.06,z+.12),(.31,.28,.24),hk)
        for i in range(54):
            a=i*2.4; t=i/54; zz=z+.36-t*.98; b=.27+.10*math.sin(t*3.1); y=.10+b*math.sin(a)*.72; x=b*math.cos(a)*1.02
            if y<-.10 and zz<z+.20: continue
            bol((x,y,zz),.098-.02*t,hk,seg=18)
        [bol((x,-.20,z+.29+q),.068,hk,seg=18) for x,q in((-.17,-.05),(-.06,.02),(.06,.03),(.17,-.03))]
    if k=='f01': # half lang, recht afgeknipt, met pony
        bol((0,.05,z+.11),(.325,.30,.25),hk); draai([(.315,-.34),(.345,-.30),(.335,-.05),(.31,.12)],hk,(0,.085,z),sy=.80); bol((0,-.045,z-.01),(.268,.232,.29),klei(HUID)); [slang([(x,-.10,z+.33),(x*1.12,-.245,z+.27),(x*1.18,-.262,z+.165)],[.06,.055,.03],hk) for x in(-.18,-.09,0,.09,.18)]; [slang([(s*.29,-.10,z+.16),(s*.335,-.06,z-.08),(s*.30,-.10,z-.31)],[.06,.07,.035],hk) for s in(-1,1)]
    if k=='vlechten': # twee lange vlechten met strikken
        bol((0,.05,z+.11),(.31,.29,.25),hk); slang([(0,-.18,z+.33),(0,.05,z+.365),(0,.28,z+.22)],.013,klei((104,48,26))); [slang([(s*.02,-.18,z+.33),(s*.15,-.225,z+.24),(s*.26,-.13,z+.10)],[.05,.06,.04],hk) for s in(-1,1)]
        for s in(-1,1):
            for i in range(8): q=i/7; bol((s*(.32+.05*math.sin(q*3)),-.02+.02*(i%2),z-.10-q*.66),(.078-.018*q,.07-.015*q,.062),hk,rot=(0,s*(24 if i%2 else -24),0),seg=20)
            st=klei(w.get('bloem',(240,90,130))); y=z-.82; bol((s*.33,-.02,y),.04,st); [bol((s*.33+q*.06,-.03,y+.005),(.055,.03,.045),st,rot=(0,q*25,0)) for q in(-1,1)]; slang([(s*.33,-.01,y-.02),(s*.335,0,y-.13)],[.05,.012],hk)
    if k=='pet':
        bol((0,.10,z+.03),(.30,.24,.24),hk); p=klei(w['pet']); bol((0,.02,z+.13),(.325,.31,.25),p,knip=.0); slang([(-.2,-.24,z+.15),(-.1,-.42,z+.13),(.1,-.42,z+.13),(.2,-.24,z+.15)],[.05,.04,.04,.05],p); bol((0,-.33,z+.145),(.17,.13,.022),p); bol((0,.02,z+.385),.03,p); bol((0,-.25,z+.23),(.09,.05,.07),klei(WIT))
    if k=='stekels':
        bol((0,.08,z+.09),(.295,.265,.225),hk)
        for i in range(24): a=i*2.4; r=.05+.21*(i/24)**.6; x,y=r*math.cos(a),.05+r*math.sin(a); zz=z+.32-r*.42; slang([(x,y,zz-.03),(x*1.35,y*1.25-.02,zz+.13)],[.05,.008],hk,glad=False,vz=4)
    if k=='kuif':
        bol((0,.07,z+.08),(.30,.275,.235),hk); slang([(-.03,-.17,z+.27),(-.01,-.24,z+.38),(.05,-.20,z+.47),(.09,-.12,z+.43)],[.085,.075,.05,.015],hk); slang([(.06,-.17,z+.27),(.06,-.22,z+.35),(.11,-.18,z+.40)],[.06,.045,.012],hk)
    if k=='staart':
        bol((0,.07,z+.14),(.245,.28,.20),hk); st=klei(tuple(int(c*.86) for c in w['haar'])); [bol((s*.235,.05,z+.05),(.055,.18,.13),st) for s in(-1,1)]; bol((0,.33,z+.17),.055,klei((230,60,60))); slang([(0,.33,z+.17),(0,.46,z+.14),(0,.50,z-.05)],[.06,.075,.02],hk)
        for i in range(5): slang([(-.12+i*.06,-.17,z+.27),(-.11+i*.055,.05,z+.345),(-.05+i*.025,.27,z+.23)],.016,st)
    if k=='heks':
        bol((0,.05,z+.05),(.31,.28,.24),hk); [slang([(s*.24,-.10,z+.10),(s*.32,.02,z-.10),(s*.30,.0,z-.36)],[.07,.075,.02],hk) for s in(-1,1)]
        h=klei(w['kl']); draai([(.50,0),(.51,.02),(.33,.05),(.27,.12),(.17,.42),(.09,.66)],h,(0,.03,z+.15),rot=(-7,0,0)); slang([(0,.0,z+.78),(0,.05,z+.90),(0,.17,z+.94)],[.095,.065,.02],h); slang([(.31*math.cos(a),.02+.30*math.sin(a),z+.235+.035*math.sin(a)) for a in[i*math.pi/6 for i in range(12)]],.035,klei((250,200,60)),gesloten=True)
        for x,zz in((-.13,.42),(.10,.50),(0,.64)): ster((x,-.20+(zz-.42)*.32,z+zz-.04),.05)
    if k=='knot':
        g=klei(w['haar'],.8,bobbel=2); bol((0,.07,z+.12),(.30,.27,.24),g); bol((0,.14,z+.40),.13,g); slang([(-.16,.1,z+.48),(.16,.16,z+.36)],.012,klei((222,60,50)))
        for s in(-1,1): slang([(s*.088+.118*math.cos(a),-.345,z+.085+.112*math.sin(a)) for a in[i*math.pi/4 for i in range(8)]],.011,klei((60,50,90),.3),gesloten=True)
        slang([(-.03,-.35,z+.09),(.03,-.35,z+.09)],.011,klei((60,50,90),.3))
    if k=='krul':
        bol((0,.05,z+.12),(.31,.29,.25),hk)
        for zz,y,n,b_ in((.26,-.17,3,.20),(.37,-.02,3,.17),(.28,.17,3,.2)):
            for i in range(n): x=(i-1)*b_; q=z+zz-abs(i-1)*.07; cil((x-.075,y,q),(x+.075,y,q),.066,klei((250,196,70)),.012); [cil((x+u,y,q),(x+u+.012,y,q),.071,klei((236,110,150)),.004) for u in(-.05,0,.04)]
    if k=='matje':
        bol((0,.06,z+.11),(.305,.28,.24),hk); [slang([(x,.20,z+.05),(x*1.05,.29,z-.12),(x*1.15,.25,z-.36)],[.09,.085,.03],hk) for x in(-.17,-.06,.06,.17)]; [slang([(x,-.10,z+.30),(x*1.1,-.21,z+.32),(x*1.15,-.25,z+.23)],[.05,.045,.012],hk) for x in(-.15,-.05,.05,.15)]
    if w.get('ketting'): slang([(-.17,-.20,z-.32),(-.09,-.29,z-.42),(0,-.315,z-.46),(.09,-.29,z-.42),(.17,-.20,z-.32)],.022,klei((250,200,60),.25,metaal=.5))
    if w.get('band'): slang([(.30*math.cos(a),.02+.29*math.sin(a),z+.20-.03*math.sin(a)) for a in[i*math.pi/6 for i in range(12)]],.034,klei(w['band']),gesloten=True)
    if w.get('oor'): [bol((s*.30,-.03,z-.13),.033,klei(w['oor'],.3)) for s in(-1,1)]
    if w.get('bloem'): [bol((.23+.055*math.cos(a),-.16,z+.25+.055*math.sin(a)),.036,klei(w['bloem'])) for a in[i*1.257 for i in range(5)]]; bol((.23,-.19,z+.25),.03,klei((255,220,90)))
    if w.get('snor'): [slang([(s*.015,-.335,z-.115),(s*.10,-.33,z-.12),(s*.19,-.27,z-.09),(s*.225,-.22,z-.03)],[.05,.05,.034,.012],hk) for s in(-1,1)]
def ster(p,r):
    q=[]; 
    for i in range(10): a=i*math.pi/5; rr=r if i%2==0 else r*.45; q.append((p[0]+rr*math.sin(a),p[1],p[2]+rr*math.cos(a)))
    me=bpy.data.meshes.new('st'); me.from_pydata(q+[(p[0],p[1]-.02,p[2])],[],[(i,(i+1)%10,10) for i in range(10)]); zet(bpy.data.objects.new('st',me),klei((255,214,70),.4),False)
def kleren(w):
    t=w.get('top'); d=w.get('dik',1); k=lambda c:klei(c)
    if w.get('me'):
        pak=k(BL); zw=klei((34,34,42),.45); draai([(.26*d,.42),(.33*d,.48),(.36*d,.72),(.38*d,.98),(.30,1.16),(.14,1.24)],pak,sy=.82); blok((0,-.05,.90),(.60*d,.50,.46),zw,.10); vel((0,-.318,.98),.34,.11,plaat(R0+'tex/politie_m.png')); slang([(-.34*d,0,.58),(0,-.33,.56),(.34*d,0,.58)],.045,zw); [blok((x,-.31,.56),(.12,.09,.13),zw,.03) for x in(-.18,.02,.2)]; return pak
    if t=='badjas':
        pak=streep((44,88,150),(232,226,210),7.5); draai([(.30,.40),(.40,.44),(.42,.62),(.40,.85),(.33,1.08),(.22,1.22),(.10,1.27)],pak,sy=.86); bol((0,-.22,.86),(.24,.20,.30),k(WIT)); bol((0,-.17,1.10),(.17,.16,.12),k(HUID)); slang([(-.36,-.12,.72),(-.2,-.37,.70),(.05,-.41,.70),(.3,-.26,.72),(.4,.02,.73)],.032,k((230,64,52))); slang([(.08,-.42,.69),(.12,-.45,.55),(.10,-.43,.46)],.026,k((230,64,52))); return pak
    if t=='roze':
        jas=k(w.get('kl',(236,110,150))); bont=klei((250,232,238),.8,bobbel=2); draai([(.27,.40),(.36,.43),(.33,.60),(.24,.84),(.28,1.02),(.23,1.16),(.11,1.24)],jas,sy=.86); [bol((.35*math.cos(a),.30*math.sin(a),.43),.062,bont,seg=16) for a in[i/16*6.283 for i in range(16)]]; [bol((x,-.235,z),.052,bont,seg=16) for x,z in((-.10,1.17),(-.05,1.08),(0,.98),(.10,1.17),(.05,1.08))]; slang([(-.25,-.05,.82),(0,-.235,.81),(.25,-.05,.82)],.028,bont); return jas
    if t=='oma':
        draai([(.27,.28),(.33,.32),(.32,.60),(.29,.90),(.24,1.10),(.12,1.20)],k((122,86,160)),sy=.9); v=klei((98,166,150),.8,bobbel=2); draai([(.335,.70),(.37,.74),(.34,.94),(.28,1.12),(.14,1.22)],v,sy=.92,p=(0,.02,0)); return v
    if t=='tover':
        h=k(w['kl']); draai([(.36,.10),(.43,.13),(.38,.40),(.30,.80),(.28,1.02),(.13,1.16)],h,sy=.88); [ster((x,-.37+(z-.3)*.13,z),.06) for x,z in((-.14,.34),(.12,.52),(-.05,.72))]; slang([(-.28,-.05,.74),(0,-.28,.73),(.28,-.05,.74)],.03,k((250,200,60))); return h
    kl=k(w['kl']); br=k(w['broek']); bol((0,0,.50),(.245*d,.215*d,.16),br)
    if t=='jurkje': draai([(.25*d,.44),(.37*d,.46),(.31*d,.62),(.25*d,.84),(.30*d,1.02),(.22,1.15),(.11,1.22)],kl,sy=.84)
    else: draai([(.24*d,.52),(.29*d,.56),(.31*d,.74),(.335*d,.98),(.26,1.15),(.12,1.23)],kl,sy=.82)
    if t=='hemd': bol((0,-.16,.80),(.30,.24,.27),kl); bol((0,-.11,1.12),(.19,.18,.10),k(HUID)); [slang([(s*.13,-.20,1.20),(s*.17,-.24,1.08)],.035,kl) for s in(-1,1)]; [slang([(x,-.29,1.08+abs(x)*.3),(x*1.2,-.31,1.05)],.006,k(w['haar'])) for x in(-.07,-.03,.01,.05,.08)]
    if t=='jas': bol((0,-.13*d,.88),(.15*d,.175*d,.30),k(w['kl2'])); [slang([(s*.05,-.25*d,1.19),(s*.13*d,-.285*d,1.0),(s*.15*d,-.27*d,.62)],[.03,.028,.022],kl) for s in(-1,1)]
    if t=='trui': slang([(-.10,-.24,1.16),(0,-.29,1.05),(.10,-.24,1.16)],.026,k(WIT)); blok((0,-.255*d,.74),(.26,.07,.15),kl,.05)
    if t=='sport': [slang([(s*.27*d,-.10,1.05),(s*.30*d,-.06,.62)],.02,k(WIT)) for s in(-1,1)]
    if t=='voetbal': [bol((x,-.262*d,z),(.03,.02,.05),k(WIT),seg=12) for x,z in((-.05,.96),(-.05,.88),(-.05,.80),(.05,.96),(.05,.88),(.05,.80))]
    if t=='nerd': bol((0,-.09,1.05),(.19,.17,.13),k(WIT)); [bol((s*.055,-.27,1.12),(.05,.03,.042),k((220,50,50))) for s in(-1,1)]; bol((0,-.285,1.12),.022,k((180,36,36))); blok((.13,-.262,.86),(.09,.03,.11),k((60,64,80)),.01); [cil((.11+i*.03,-.27,.90),(.11+i*.03,-.27,.99),.008,k(c),.002) for i,c in enumerate(((220,60,50),(60,160,90)))]
    return kl
def helm(w,z,bang):
    zw=klei((34,34,42),.45); bol((0,.035,z+.07),(.36,.35,.36),klei(HEL,.3),knip=.16,rot=(-9,0,0)); bol((0,.10,z+.03),(.355,.31,.34),klei(HEL,.3)); slang([(-.36,.02,z+.13),(-.25,-.27,z+.185),(0,-.345,z+.205),(.25,-.27,z+.185),(.36,.02,z+.13)],.022,klei((44,100,200),.4))
    bol((0,-.03,z+(.23 if bang else .05)),(.385,.385,.30),klei((190,220,240),.06,alfa=.16,bobbel=0),rot=(64 if bang else 0,0,0)); [slang([(s*.29,-.12,z-.11),(s*.2,-.2,z-.27)],.016,zw) for s in(-1,1)]; [bol((s*.355,-.02,z+.09),(.03,.06,.06),klei((44,100,200),.4)) for s in(-1,1)]
    if w.get('vlecht'): slang([(.20,.18,z-.15),(.26,.20,z-.32),(.24,.17,z-.55)],[.07,.06,.02],klei(w['vlecht'],.7,bobbel=2))
    if w.get('snor2'): [slang([(s*.01,-.33,z-.105),(s*.09,-.325,z-.12),(s*.16,-.27,z-.14)],[.04,.036,.012],klei(w['snor2'])) for s in(-1,1)]
def hou(n): # houding: voeten [(x,y,z)L,R], knie naar voren, heup, helling (graden), hoofd (graden), armen {-1:(elleboog,hand),1:...}, gezicht
    H=dict(rz=55,voet=((-.17,.02,0),(.17,-.06,0)),z=0,hel=0,kop=0,arm={-1:((-.40,-.04,.84),(-.36,-.12,.60)),1:((.40,-.04,.84),(.36,-.12,.60))},g={},kies=0)
    if n.startswith('loop'):
        i=int(n[4:]); f=i/8*2*math.pi; s,c=math.sin(f),math.cos(f); H.update(rz=68,hel=6,z=.03*abs(c),voet=((-.12,-.30*s,max(0,c)*.16),(.12,.30*s,max(0,-c)*.16)),arm={-1:((-.36,.16*s,.86),(-.30,.30*s-.14,.72+.06*s)),1:((.36,-.16*s,.86),(.30,-.30*s-.14,.72-.06*s))})
    if n=='sprong': H.update(rz=62,hel=-6,z=.10,voet=((-.14,-.10,.20),(.14,.22,.10)),arm={-1:((-.42,-.20,1.12),(-.40,-.32,1.42)),1:((.42,-.16,1.12),(.42,-.28,1.40))},g=dict(mond='open'))
    if n=='val': H.update(rz=58,hel=8,z=.06,voet=((-.22,-.12,.10),(.22,.14,.16)),arm={-1:((-.50,0,1.10),(-.66,-.04,1.34)),1:((.50,0,1.10),(.66,-.04,1.34))},g=dict(mond='bang',boos=-.8))
    if n=='au': H.update(rz=40,hel=-20,kop=-14,voet=((-.20,-.20,.06),(.18,.08,0)),arm={-1:((-.52,-.10,1.12),(-.70,-.24,1.30)),1:((.52,-.10,1.10),(.72,-.20,1.20))},g=dict(mond='open',boos=-.9,groot=1.22))
    if n=='juich0': H.update(rz=18,arm={-1:((-.46,-.04,1.18),(-.40,-.10,1.52)),1:((.46,-.04,1.18),(.40,-.10,1.52))},voet=((-.18,0,0),(.18,-.04,0)),g=dict(mond='grijns',boos=-.3))
    if n=='juich1': H.update(rz=18,z=.14,hel=-4,arm={-1:((-.44,-.02,1.24),(-.50,-.06,1.62)),1:((.44,-.02,1.24),(.50,-.06,1.62))},voet=((-.24,.02,.10),(.24,-.04,.16)),g=dict(mond='open',boos=-.3))
    if n=='dans0': H.update(rz=25,hel=-3,rol=7,z=.03,voet=((-.20,0,0),(.24,-.12,.10)),arm={-1:((-.42,-.08,1.00),(-.22,-.30,1.20)),1:((.48,-.02,1.16),(.60,-.06,1.46))},g=dict(mond='open',boos=-.35))
    if n=='dans1': H.update(rz=40,hel=3,rol=-7,z=.03,voet=((-.24,-.12,.10),(.20,0,0)),arm={-1:((-.48,-.02,1.16),(-.60,-.06,1.46)),1:((.42,-.08,1.00),(.22,-.30,1.20))},g=dict(mond='grijns',boos=-.35))
    if n=='omval': H.update(rz=55,hel=-55,kop=-10,z=-.12,voet=((-.18,-.42,.10),(.18,-.30,.02)),arm={-1:((-.50,.02,1.08),(-.62,-.2,1.24)),1:((.50,.02,1.08),(.62,-.2,1.24))},g=dict(mond='open',boos=-.9))
    if n=='lig': H.update(rz=62,hel=-90,z=-.32,ligt=1,arm={-1:((-.50,.02,1.0),(-.66,.02,1.26)),1:((.50,.02,1.0),(.66,.02,.80))},g=dict(mond='bang',boos=-.6,sterren=1))
    if n=='duik': H.update(rz=50,hel=16,kop=8,z=-.26,voet=((-.22,-.12,0),(.20,.08,0)),arm={-1:((-.42,-.14,1.16),(-.24,-.18,1.52)),1:((.42,-.14,1.16),(.24,-.18,1.52))},g=dict(mond='bang',boos=-.7))
    if n=='denk': H.update(rz=48,arm={-1:((-.40,-.10,.84),(-.05,-.34,.90)),1:((.36,-.16,.92),(.10,-.34,1.20))},g=dict(mond='dicht',boos=.2,kijk=(.3,.7)))
    if n=='vlag': H.update(rz=68,hel=10,voet=((-.12,-.28,0),(.12,.26,.12)),arm={-1:((-.40,-.10,.96),(-.34,-.34,1.18)),1:((.40,-.10,1.12),(.36,-.18,1.48))},vlag=1,g=dict(mond='open',boos=-.9))
    if n=='wijs': H.update(rz=58,arm={-1:((-.36,-.24,1.02),(-.26,-.62,1.10)),1:((.42,-.02,.84),(.30,-.14,.70))},g=dict(mond='open',boos=.9))
    if n=='mik': H.update(rz=60,hel=-3,voet=((-.16,.12,0),(.18,-.20,0)))
    return H
def mens(naam,houding='rust',delen='alles',wapen=None):
    w=WIE[naam]; H=hou(houding); d=w.get('dik',1); me=w.get('me'); hu=klei(HUID); g=dict(mond=w.get('mond') or ('bang' if w.get('bang') else 'grijns' if not me else 'open' if w['boos']>.7 else 'dicht'),boos=w.get('boos',.5),kijk=(.12,.12)); g.update(H['g'])
    with ouder((0,0,0),H['rz'],w['sch']):
        with ouder((0,0,H['z']),rot=(H['hel']*0,H.get('rol',0),0)) as R_:
            hz=.50
            if w.get('rol') and delen=='alles' and (houding in('rust','denk','wijs') or houding.startswith('loop')): rollator(); H['arm']={-1:((-.38,-.14,.94),(-.27,-.36,1.02)),1:((.38,-.14,.94),(.27,-.36,1.02))}
            ligt=H.get('ligt')
            with ouder((0,(.55 if ligt else 0),(.62 if ligt else 0)),rot=((-90 if ligt else 0),0,0)):
                if delen!='armen' and w.get('top')!='tover' or ligt and w.get('top')!='tover':
                    bk=BL if me else w.get('been',w.get('broek')); sk=(30,30,36) if me else w['schoen']
                    for s,(x,y,z) in zip((-1,1),H['voet']):
                        z-=0 if ligt else H['z']; heup=Vector((s*.13*min(1.1,d),0,hz)); vt=Vector((x,y,z+.09)); kn=(heup+vt)/2+Vector((0,-.10,.02)); blote=w.get('top') in('voetbal','nerd'); slang([heup,kn,vt],[.095*max(.8,min(d,1.1)),.078,.062],klei(bk))
                        if blote: slang([kn.lerp(vt,.25),vt],[.070,.06],hu); slang([vt+Vector((0,0,.07)),vt],.066,klei(WIT))
                        bol(vt+Vector((0,-.075,-.025)),(.088,.16,.073),klei(sk)); 
                        if me: blok(kn.lerp(vt,.5)+Vector((0,-.075,0)),(.13,.07,.23),klei((34,34,42),.45),.05)
                elif delen!='armen': [bol((x*.8,y-.06,.06),(.09,.15,.07),klei(w['schoen'])) for x,y,z in H['voet']]
                with ouder((0,0,hz if not ligt else 0),rot=(-H['hel'] if not ligt else 0,0,0)):
                    with ouder((0,0,-hz if not ligt else 0)):
                        ka=kleren(w) if delen!='armen' else (klei(BL) if me else streep((44,88,150),(232,226,210),7.5) if w['top']=='badjas' else klei((236,110,150)) if w['top']=='roze' and 'kl' not in w else klei((98,166,150),.8,bobbel=2) if w['top']=='oma' else klei(HUID) if w['top']=='hemd' else klei(w['kl']))
                        if w.get('top')=='hemd': ka=klei(HUID)
                        z=1.48
                        if delen!='armen':
                            with ouder((0,0,1.22),rot=(-H['kop'],0,0)):
                                with ouder((0,0,-1.22)):
                                    k=1.12 if w['sch']<.85 else 1; 
                                    with ouder((0,0,z*(1-k)+.10*(k-1)),sch=k):
                                        gezicht(z,boos=g['boos'],mond='x' if g['mond']=='dicht' else g['mond'],neus=w.get('neus',.085),kijk=g['kijk'],wenk=w.get('wenk',(70,46,34)),lid=.35 if g['boos']>0 else .75,breed=1.05 if d>1.1 else .96 if d<.9 else 1,ogen=.088*g.get('groot',1)*(1.1 if w['sch']<.85 else 1))
                                        if g['mond']=='dicht': slang([(-.08,-.275,z-.155),(0,-.30,z-.165-.02*(g['boos']<0)),(.085,-.27,z-.145)],.015,klei((150,70,60)))
                                        if w.get('rimpel'): [slang([(s*.20,-.215,z-.02),(s*.235,-.18,z-.05)],.006,klei((206,146,120))) for s in(-1,1)]
                                        helm(w,z,w.get('bang') or g['mond']=='bang') if me else haar(w,z)
                                        if g.get('sterren'): [ster((.42*math.cos(a),-.1+.25*math.sin(a),z+.40),.07) for a in(0.3,2.4,4.5)]
                        if delen!='lijf':
                            for s,(e,h) in H['arm'].items():
                                sc=(s*.33*max(.82,min(d,1.1)),0,1.08); hk=(40,40,48) if me else HUID; kort=w.get('top') in('voetbal','sport'); arm(sc,e,h,ka,(.095 if me else .075+.012*(d>1)),hk,.18 if kort else .8)
                                if s==1 and H.get('vlag'): cil(h,(h[0],h[1],h[2]+.75),.018,klei((190,140,90)),.004); b=vel((h[0]+.0,h[1]+.30,h[2]+.55),.58,.40,klei(WIT,.8,bobbel=3),rot=(90,0,90))
ARM=dict( # armen en wapen, richting -Y door de schouder (z=1.08)
 pot=((.38,.02,.92),(.18,-.18,1.0),(-.34,-.30,.96),(.02,-.62,1.02)), spuit=((.40,.02,.92),(.24,-.02,.94),(-.36,-.36,.92),(.05,-.74,1.0)),
 kaars1=((.36,-.10,.94),(.09,-.30,1.03),(-.32,-.26,.94),(.02,-.52,1.04)), kaars=((.36,-.12,.94),(.12,-.36,1.04),(-.32,-.26,.94),(.02,-.56,1.05)), katapult=((.38,.06,1.0),(.12,-.16,1.10),(-.30,-.34,1.0),(0,-.68,1.10)),
 gooi=((.44,.20,1.24),(.36,.36,1.56),(-.34,-.28,1.04),(-.20,-.60,1.12)), houd=((.38,-.16,.88),(.16,-.44,.96),(-.38,-.16,.88),(-.16,-.44,.96)),
 gas=((.44,-.10,.90),(.18,-.30,1.0),(-.36,-.34,.92),(.06,-.62,1.04)), knuppel=((.44,.14,1.20),(.36,.26,1.46),(-.40,-.20,.92),(-.10,-.44,.96)), waterspuit=((.40,-.02,.90),(.20,-.12,.98),(-.34,-.34,.94),(.04,-.64,1.02)))
def rollator():
    b_=klei((190,196,204),.3,metaal=.6,bobbel=0)
    for s in(-1,1):
        slang([(s*.27,-.34,.98),(s*.27,-.48,.92),(s*.27,-.68,.10)],.022,b_); slang([(s*.27,-.51,.70),(s*.27,-.28,.10)],.022,b_)
        for y in(-.68,-.28): cil((s*.27-.03,y,.09),(s*.27+.03,y,.09),.09,klei((44,42,50)),.02); cil((s*.27-.035,y,.09),(s*.27+.035,y,.09),.035,klei((230,190,60)),.01)
    blok((0,-.56,.56),(.52,.34,.24),klei((206,52,46)),.05); vel((0,-.74,.56),.44,.2,plaat(R0+'tex/krat.png'))
    for x,kl,kh in((-.17,(250,190,40),(222,52,44)),(-.02,(222,52,44),WIT),(.14,(52,140,90),(250,190,40))): d=Vector((0,-.45,.89)).normalized(); a=Vector((x,-.48,.68)); slang([a,a+d*.5],.012,klei((206,170,120))); cil(a+d*.24,a+d*.52,.052,klei(kl),.01); cil(a+d*.52,a+d*.66,.06,klei(kh),.006,.008)
def armen(naam,soort):
    w=WIE[naam]; a=ARM[soort]
    with ouder((0,0,0),60,w['sch']):
        d=w.get('dik',1); me=w.get('me'); ka=klei(BL) if me else streep((44,88,150),(232,226,210),7.5) if w['top']=='badjas' else klei((236,110,150)) if w['top']=='roze' and 'kl' not in w else klei((98,166,150),.8,bobbel=2) if w['top']=='oma' else klei(HUID) if w['top']=='hemd' else klei(w['kl']); hk=(40,40,48) if me else HUID; kort=w.get('top') in('voetbal','sport')
        for s,(e,h) in((1,a[0:2]),(-1,a[2:4])): arm((s*.33*max(.82,min(d,1.1)),0,1.08),e,h,ka,.095 if me else .075+.012*(d>1),hk,.18 if kort else .8)
        if soort=='pot': pot((.10,.34,1.10),(.10,-.66,1.10),.125,(216,44,38)); [cil((.10,y,1.10),(.10,y-.06,1.10),.13,klei((250,196,44)),.006) for y in(-.05,-.35)]; slang([(.10,.34,1.10),(.14,.42,1.16),(.08,.48,1.20)],.012,klei((60,130,70)))
        if soort=='spuit':
            with ouder((.14,-.16,1.10)): vuurspuit()
        if soort=='kaars1':
            cil((.06,-.16,1.10),(.06,-1.06,1.10),.058,klei((226,60,56)),.008); [cil((.06,-.16-q,1.10),(.06,-.22-q,1.10),.062,klei(WIT),.006) for q in(.12,.34,.56,.78)]; cil((.06,-1.04,1.10),(.06,-1.065,1.10),.045,klei((40,30,30)),.003)
        if soort=='kaars': [slang([(-.075,y,1.06),(.06,y,1.18),(.195,y,1.06),(.06,y,1.03)],.022,klei(TAPE,.35),gesloten=True) for y in(-.40,-.46,-.76,-.82)]
        if soort=='kaars':
            for x,z,kl in((.06,1.09,(66,170,90)),(.13,1.12,(226,60,56)),(-.01,1.12,(250,196,40))): cil((x,-.22,z),(x,-1.02,z),.045,klei(kl),.008); [cil((x,-.22-q,z),(x,-.27-q,z),.048,klei(WIT),.006) for q in(.2,.4,.6)]
        if soort=='katapult':
            ho=klei((150,98,56)); slang([(0,-.70,.98),(0,-.70,1.16)],.034,ho); [slang([(0,-.70,1.15),(s*.11,-.70,1.22),(s*.12,-.70,1.38)],.028,ho) for s in(-1,1)]; [slang([(s*.12,-.70,1.36),(.12,-.17,1.12)],.012,klei((220,60,50)),glad=False) for s in(-1,1)]; bol((.12,-.19,1.12),.055,klei((250,220,90)))
        if soort=='gas':
            cil((.10,.16,1.08),(.10,-.78,1.08),.06,klei((60,64,74),.4)); cil((.10,-.74,1.08),(.10,-.86,1.08),.085,klei((40,42,50),.4)); blok((.10,.24,1.02),(.09,.32,.15),klei((60,64,74)),.03); cil((.10,-.24,.92),(.10,-.24,1.06),.12,klei((86,92,104),.4))
        if soort=='knuppel': slang([(.36,.26,1.46),(.36,-.12,1.80)],[.034,.04],klei((30,30,36),.35)); schild(-.05,-.50,.86,h=1.18,b=.66,tekst='me_m')
        if soort=='waterspuit': blok((.12,-.30,1.06),(.13,.62,.15),klei((40,190,90),.3),.05); bol((.12,-.12,1.22),(.11,.17,.12),klei((60,170,240),.1,bobbel=0)); cil((.12,-.60,1.08),(.12,-.80,1.08),.035,klei((250,140,40)),.006); blok((.12,.02,.94),(.09,.11,.20),klei((250,140,40)),.03)
