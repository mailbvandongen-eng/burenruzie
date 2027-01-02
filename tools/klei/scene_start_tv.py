# Beginscherm voor de tv (1920x1080): dezelfde scène als scene_start.py, met eigen etiketten en zonder het briefje voor online
import sys; B='/root/data/burenruzie-bron/me/'; taal='en' if '--en' in sys.argv else 'nl'; sys.argv.append('--lig')
t=open(B+'scene_start.py').read()
def ruil(a,z):
    global t
    assert t.count(a)==1,(a,t.count(a)); t=t.replace(a,z)
ruil("T=R0+'tex/'","T=R0+'tex_%s/'"%taal)
ruil("    # online: vuurpijl met een briefje eraan","    # de vuurpijl zonder briefje: online kan niet op de tv")
i=t.index("    with ouder((-.40,-.13,2.02),rot=(0,-4,0)): blok("); j=t.index("\n",i); t=t[:i]+t[j+1:]
ruil("(1912,880,110)","(1920,1080,64)"); ruil("c.data.lens=62.5","c.data.lens=54.5")
k=t.index("render('start'"); t=t[:k]+'''
from bpy_extras.object_utils import world_to_camera_view as w2
S.camera=c; S.render.resolution_x,S.render.resolution_y=1920,1080; bpy.context.view_layer.update()
def plek(n,*p): q=w2(S,c,Vector(p)); print('PLEK',n,round(q.x*100,1),round(100-q.y*100,1))
render('start_tv_%s'%('en' if '--en' in sys.argv else 'nl')+('_z' if ZONDER else ''),b,h,sp,c)
'''
exec(compile(t,'scene_start_tv','exec'))
