import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
from mens import *
wereld((.62,.66,.95),.85); zon((1,.82,.66),3.4,(46,0,-30),.12); zon((.5,.6,1),1.4,(50,0,55),.4); S.render.film_transparent=True; S.view_settings.exposure=.35; S.render.image_settings.color_mode='RGBA'
ROOD=(226,92,66); w=WIE['appie']
with ouder((0,0,-.10),rot=(0,0,8)):
    gezicht(0,kl=ROOD,boos=1.0,mond=(sys.argv[-1] if sys.argv[-1]!='--' else 'tanden'),neus=.105,kijk=(.25,.45),wenk=(50,30,30),breed=1.08,lid=.32)
with ouder((.02,0,-.115),rot=(0,6,0)):
    # koperen dop met een kort lontje dat bijna op is
    cil((0,-.02,.24),(0,-.02,.335),.105,klei((236,180,60)),.012); cil((0,-.02,.335),(0,-.02,.36),.075,klei((120,84,40)),.006)
    slang([(0,-.03,.34),(.012,-.03,.40),(.06,-.03,.445),(.115,-.03,.46)],.024,klei((104,176,72)),glad=True)
    v=(.135,-.10,.465); bol(v,.05,klei((255,226,130),.3,licht=5,bobbel=0))
    for i in range(10):
        q=i*math.pi/5+.2; r=.155 if i%2 else .125
        slang([(v[0]+.075*math.cos(q),v[1],v[2]+.075*math.sin(q)),(v[0]+r*math.cos(q),v[1],v[2]+r*math.sin(q))],.0125,klei((255,160,30),.3,licht=3.2,bobbel=0),glad=False)
    lamp((v[0],-.35,v[2]+.02),5,(1,.7,.35))
d=bpy.data.cameras.new('c'); d.type='ORTHO'; d.ortho_scale=1.06; o=bpy.data.objects.new('c',d); C.objects.link(o); o.location=(.02,-12,.045); o.rotation_euler=(math.pi/2,0,0); render('icoon2',1024,1024,90,o)
