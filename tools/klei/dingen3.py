import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
WEL=[]; bron=open('/root/data/burenruzie-bron/me/dingen.py').read(); from mens import *
exec(bron[bron.index('K=1/26.3'):bron.index('# ---- bouw ----')])
def E(k,l): return kl(k,.6,licht=l,bobbel=1.6)
for v in range(3): # klap van klei: rood buiten, geel binnen
    random.seed(20+v)
    for n,R,r0,k,l,y in((13,22,9,(214,60,40),.5,0),(12,15,9,(250,130,40),.9,-7),(9,8,8,(255,206,70),1.5,-14)):
        for i in range(n): a=i/n*6.283+random.uniform(-.15,.15); q=R*random.uniform(.85,1.12); bo(40+q*math.cos(a),40+q*math.sin(a),r0*random.uniform(.8,1.2),E(k,l),y,seg=22)
    bo(40,40,8,E((255,248,214),2.4),-18,seg=22)
    for i in range(9): a=i*.7+random.random(); sl([(40+27*math.cos(a),40+27*math.sin(a),-4),(40+37*math.cos(a),40+37*math.sin(a),-4)],[2.6,.5],E((255,170,50),1.2))
    foto(f'boem_{v}',80,80,4,30)
for v in range(2):
    random.seed(40+v); 
    for i in range(12): a=i/12*6.283; q=11*random.uniform(.8,1.15); bo(25+q*math.cos(a),25+q*math.sin(a),7.4*random.uniform(.85,1.2),kl((236,230,234),.8,bobbel=1.8),random.uniform(-3,3),seg=22)
    bo(25,25,11,kl((246,242,244),.8,bobbel=1.8),-5); foto(f'wolk_{v}',50,50,4,26)
for v in range(3): # vlammetje, drie standen
    dv=(-2,0,2)[v]
    for s,k,l,y in((1,(226,64,36),.8,0),(.72,(255,146,40),1.3,-5),(.42,(255,226,110),2.2,-9)): sl([(10,3,y),(10-dv*.4*s,8*s+1,y),(10+dv*s,17*s+1,y),(10+dv*1.8*s,25*s+1,y)],[4.4*s,6*s,3.4*s,.4],E(k,l))
    foto(f'vlam_{v}',20,29,6,26)
