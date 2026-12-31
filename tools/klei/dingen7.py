# Engelvleugel van klei: aanhechting linksonder, veren naar rechts; het spel spiegelt en klapwiekt
import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
bron=open('/root/data/burenruzie-bron/me/dingen.py').read(); from mens import *
exec(bron[bron.index('WEL='):bron.index('# ---- bouw ----')])
random.seed(4); W1=kl((252,250,244),.7,bobbel=1.2); W2=kl((236,232,238),.7,bobbel=1.2); W3=kl((220,216,230),.7,bobbel=1.2); V=kl((255,253,248),.3,licht=.5,bobbel=0)
def veer(x,z,l,hk,dik,m,y): # langwerpige veer die vanaf (x,z) onder hoek hk wegwijst
    a=math.radians(hk); bol(Q(x+math.cos(a)*l/2,z+math.sin(a)*l/2,y),(l/2*K,1.5*K,dik*K),m,rot=(0,-hk,0))
boog=[(4+i*3.7,14+17*math.sin(min(1,i/7)*1.75)-max(0,i-6)*.6) for i in range(11)] # bovenrand van de vleugel
for i,(x,z) in enumerate(boog): veer(x,z,25-abs(i-7)*1.0,-78+i*8.6,3.0,W3 if i%2 else W2,3)
for i,(x,z) in enumerate(boog): veer(x+.6,z+.6,16-abs(i-6)*.6,-74+i*8.2,2.7,W2 if i%2 else W1,.4)
for i,(x,z) in enumerate(boog[:-1]): veer(x+1,z+1,9,-66+i*8,2.5,W1,-2)
sl([(2,10,-3)]+[(x,z+1.4,-3.4) for x,z in boog],[2.6]+[2.9]*6+[2.4,2.2,2,1.6,1.2],W1)
foto('vleugel',66,58,6,z0=-10)
