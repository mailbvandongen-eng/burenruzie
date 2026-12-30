# De speeltuin: grote toestellen, sommige bewegen (losse standen _0, _1, ...)
import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
WEL=[]; bron=open('/root/data/burenruzie-bron/me/dingen.py').read(); from mens import *
exec(bron[bron.index('K=1/26.3'):bron.index('# ---- bouw ----')])
hp=kl((206,142,80)); hp2=kl((226,168,96)); st=kl((200,208,218),.25,metaal=.6,bobbel=0); ro=kl((226,60,52)); ge=kl((250,196,60)); bl=kl((60,130,214)); gr=kl((84,170,92)); ket=kl((92,96,108),.4)
def schommel(f): # 140 x 92, twee zitjes die tegen elkaar in zwaaien
    a=math.sin(f*2*math.pi)*.42
    for x in(8,132): [sl([(x+s*9,0,s*13),(x,86,0)],3.0,hp,glad=False) for s in(-1,1)]; sl([(x-6.4,24,-9.2),(x+6.4,24,9.2)],1.6,hp2,glad=False)
    sl([(0,87),(140,87)],3.4,hp,glad=False); [bo(x,87,4.2,ro) for x in(1,139)]
    for x,k,q in((44,ro,a),(96,ge,math.sin(f*2*math.pi+.9)*.36)):
        L=62; dx=math.sin(q)*L; dz=math.cos(q)*L; [sl([(x+u,86),(x+u+dx,86-dz)],.7,ket,glad=False) for u in(-8,8)]; B(x-11+dx,x+11+dx,84-dz,88-dz,k,0,10,1.6,(0,math.degrees(-q),0))
for i in range(12): schommel(i/12); foto(f's_schommel_{i}',140,92,4.4,24)
def draaimolen(f): # 112 x 74: schijf met stoeltjes, punthoed en lampjes
    draai([(50*K,0),(53*K,2*K),(53*K,6*K),(50*K,8*K)],ro,Q(56,3),sy=.42); draai([(51*K,0),(51*K,1.2*K)],hp2,Q(56,10.6),sy=.42); cil(Q(56,10),Q(56,58),3.4*K,ge)
    draai([(54*K,0),(55*K,3*K),(34*K,12*K),(10*K,17*K),(2*K,20*K)],bl,Q(56,51),sy=.42); bo(56,72,3.6,kl((255,220,90),.3,licht=2,bobbel=0))
    for i in range(12): a=(i/12+f/2)*2*math.pi; x=56+50*math.cos(a); y=-21*math.sin(a); bo(x,53,3.2,kl((250,240,220) if i%2 else (240,90,70)),y); 
    for i in range(16): a=i/16*2*math.pi; bo(56+54*math.cos(a),51.6,1.2,kl((255,226,120),.3,licht=4,bobbel=0),-23*math.sin(a),seg=10)
    kls=(ge,gr,ro,kl((240,120,170)),kl((250,250,244)),kl((150,96,200)))
    for i in range(6):
        a=(i/6+f/2)*2*math.pi; x=56+38*math.cos(a); y=-16*math.sin(a); z=20+3*math.sin(a*2); sl([(x,11,y),(x,52,y)],.9,st,glad=False); d=1 if math.sin(a)>0 else -1 # paardjes
        m=kls[i%3]; bol(Q(x,z,y),(8*K,4*K,4.6*K),m); sl([(x+6*d,z+2,y),(x+9*d,z+9,y)],[3,2.4],m); bol(Q(x+11*d,z+10,y),(4*K,2.3*K,2.4*K),m); [sl([(x+u*d,z-3,y),(x+(u+1.6*e)*d,z-9,y)],[1.6,1.1],m) for u,e in((5,1),(-5,-1))]; sl([(x-7*d,z+1,y),(x-11*d,z-3,y)],[1.6,.5],kl((90,60,50))); bol(Q(x,z+4,y),(3.4*K,3.4*K,1.6*K),kl((60,44,60)))
for i in range(12): draaimolen(i/12); foto(f's_draaimolen_{i}',112,76,4.4,24)
sl([(4,54,-7),(14,54,-7),(40,24,-7),(62,7,-7),(82,5,-7)],2,st); sl([(4,54,7),(14,54,7),(40,24,7),(62,7,7),(82,5,7)],2,st)
for i in range(22):
    t=i/21; z=51-46*(3*t*t-2*t**3); B(5+i*3.5,9.2+i*3.5,z,z+1.6,st,0,14,.4,(0,46*math.sin(math.pi*t),0))
sl([(62,0),(62,8)],2,hp,glad=False); foto('s_glijbaan',86,60,5)
draai([(38*K,0),(38*K,2*K),(3*K,24*K)],ro,Q(38,0),seg=4,rot=(0,0,45)); bo(38,26,2.6,ge); foto('s_speeldak',76,29,5)
B(0,10,-4,64,hp,0,8,2); foto('speel_paal',10,62,5.4); [B(i*21.2,20.8+i*21.2,0,10,kl(HO[i%4]),0,10,1.8) for i in range(4)]; foto('speel_plank',85,10,5.4)
# wipkip op een veer
sl([(20+4*math.sin(i*1.05),i*1.15,4*math.cos(i*1.05)) for i in range(13)],1.3,st); bol(Q(20,25),(15*K,8*K,10*K),ge); bol(Q(32,37),(7.4*K,6*K,7.4*K),ge); sl([(38,37),(43,35.6)],[2.6,.6],kl((246,120,40))); [bo(30+i*3,45+(i==1)*1.6,2.4,ro) for i in range(3)]; bo(34.6,39.4,(1.9,1.2,2.4),kl(WIT,.3),-5.4); bo(35.2,39.4,1.1,kl(ZW),-6.6,seg=12); sl([(7,28),(1,34),(3,40)],[5,3,.8],ge); bol(Q(18,27,-7),(8*K,2.4*K,5*K),kl((250,160,40))); sl([(26,33,-7),(26,33,7)],1.2,ro); foto('s_wipkip',46,50,5)
# klimrek (halve boog)
for a in range(0,181,20): r=38; x=42+r*math.cos(math.radians(a)); z=max(0,r*1.25*math.sin(math.radians(a))); [bo(x,z+1,1.8,(ro,bl,ge)[(a//20)%3],y,seg=14) for y in(-10,10)]; sl([(x,z+1,-10),(x,z+1,10)],1.3,(ro,bl,ge)[(a//20)%3],glad=False)
for y in(-10,10): sl([(42+38*math.cos(math.radians(a)),max(0,47.5*math.sin(math.radians(a)))+1,y) for a in range(0,181,15)],1.7,bl if y>0 else ro)
sl([(42,1,-10),(42,48,-10)],1.2,ge,glad=False); sl([(12,30,-10),(72,30,-10)],1.2,ge,glad=False); foto('s_klimrek',84,54,5)
B(0,64,0,7,hp,0,26,2.4); B(3,61,5,8.4,kl((240,214,150),.9,bobbel=3),0,22,2); draai([(5*K,0),(3.6*K,8*K)],ro,Q(18,8)); sl([(30,9,-6),(38,17,-6)],1,bl); bo(29,9,(3,1.4,2),bl,-6); draai([(6*K,0),(4*K,6*K),(1*K,11*K)],kl((240,214,150),.9,bobbel=3),Q(48,7)); foto('s_zandbak',64,20,5)
