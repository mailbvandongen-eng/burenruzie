# Naar de luchtfoto: overkapping tegen het huis, auto's op de parkeerplaats, zonnepanelen, klimtoestel met verdieping
import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
bron=open('/root/data/burenruzie-bron/me/dingen.py').read(); from mens import *
exec(bron[bron.index('WEL='):bron.index('# ---- bouw ----')])
random.seed(6); DK=kl((62,58,70)); HT=kl((196,132,70),.72,bobbel=1.6); HT2=kl((214,152,84),.72,bobbel=1.6); WIW=kl((242,240,232))
# dak van de overkapping: donker dakleer met grind en een witte boeirand; rechts steken de open balken uit
B(-3,60,3,10,DK,0,12,1.4); B(-3,60,.4,3.6,WIW,-1,12,.8); [bo(random.uniform(1,58),10,random.uniform(.8,1.6),kl((150,146,150)),random.uniform(-3,2),seg=12) for _ in range(20)]; foto('over_dak',60,11,6)
B(-3,37,.4,4,HT,2,3,.8); B(-3,37,.4,4,HT,-4,3,.8); [B(3+i*7,6.6+i*7,4,9.6,HT2,-1,14,.8) for i in range(5)]; foto('over_balk',36,11,6)
B(.6,6.4,-3,60,HT,0,6,1.1); foto('over_paal',7,55,6)
B(0,22,0,18,kl((206,148,84),.72,bobbel=1.6),1,8,1); [B(0.4,21.6,z,z+4.6,HT2,-3.4,2,.7) for z in(1,6.8,12.6)]; [B(x,x+2.6,0,18,HT,-4.6,1.4,.5) for x in(1.6,17.8)]; foto('kist',22,18,7)
B(0,17,0,13,kl((232,234,238),.4),0,8,1.6); cil(Q(6.6,6.4,-4),Q(6.6,6.4,-5.4),4.6*K,kl((120,126,138),.4),.02); [sl([(6.6,6.4,-5.8),(6.6+4*math.cos(a),6.4+4*math.sin(a),-5.8)],.45,kl((206,210,216)),glad=False) for a in(0.4,1.97,3.54,5.1)]; [B(12.4,16,z,z+.9,kl((150,156,166)),-4,1,.2) for z in(3,5.4,7.8,10.2)]; foto('airco',17,13,7)
with ouder(Q(14,1),0,1): B(0,28,0,2,kl((180,186,196),.35,metaal=.4),0,8,.5)
sl([(4,1,2),(4,9,3)],1,kl((170,176,186),.35,metaal=.4),glad=False); sl([(25,1,2),(25,4,1)],1,kl((170,176,186),.35,metaal=.4),glad=False); blok(Q(14,8,0),(30*K,10*K,1.6*K),kl((40,62,120),.15,bobbel=0),.4*K,(0,14,0)); foto('s_zonnepaneel',30,14,7)
def auto(naam,kle,W,H,kap,ruiten,ruit=(120,170,210),r=5.4):
    m=kl(kle,.35,bobbel=.5); B(1,W-1,4,H*.6,m,0,20,4); B(kap[0],kap[1],H*.5,H-1,m,0,18,4.6); [B(a,b,H*.58,H-3.6,kl(ruit,.12,bobbel=0),-8.4,2.4,1.6) for a,b in ruiten]; [wiel(x,r,r,-10) for x in(14,W-14)]; bo(W-2.4,H*.4,(1.4,3,1.8),kl((255,244,200),.2,licht=3,bobbel=0),-7); bo(2,H*.4,(1.2,3,1.6),kl((230,50,44),.3,licht=1.5,bobbel=0),-7); sl([(1,6,-10),(W-1,6,-10)],.8,kl((60,56,64)),glad=False); foto(naam,W,H,6)
auto('s_auto_a',(236,104,40),68,25,(14,56),((18,34),(36,52))); auto('s_auto_w',(238,240,244),68,24,(16,60),((20,37),(39,56))); auto('s_busje',(112,52,104),84,37,(4,74),((8,28),(31,50),(53,71)),r=6.2)

cil(Q(2,0),Q(2,54),1*K,kl((200,208,218),.25,metaal=.6)); cil(Q(12,0),Q(12,54),1*K,kl((200,208,218),.25,metaal=.6)); [sl([(2,z),(12,z)],.9,kl((226,60,52)),glad=False) for z in range(6,54,9)]; foto('s_ladder',14,54,6)
# groot speeldak: rood puntdakje van planken
draai([(34*K,0),(34*K,2*K),(3*K,22*K)],kl((226,60,52)),Q(34,0),seg=4,rot=(0,0,45)); bo(34,24,2.4,kl((250,196,60))); foto('s_speeldak',68,27,5)
