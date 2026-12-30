import sys; sys.path.insert(0,'/root/data/burenruzie-bron/me')
from mens import *
wereld((.62,.66,.95),.9); zon((1,.82,.66),3.6,(46,0,-30),.12); zon((.5,.6,1),1.6,(50,0,55),.4); S.render.film_transparent=True; S.view_settings.exposure=.35; S.render.image_settings.color_mode='RGBA'
w=WIE['appie']
with ouder((-.10,0,-.03),rot=(0,0,16)):
    gezicht(0,boos=.9,mond='open',neus=.105,kijk=(.5,.35),wenk=w['wenk'],breed=1.08,lid=.32); haar(w,0)
    a=Vector((-.10,-.30,.30)); 
with ouder((.36,-.36,-.02),rot=(0,38,0),sch=.80):
    slang([(0,0,-.50),(0,0,.1)],.018,klei((206,170,120)),glad=False); cil((0,0,-.02),(0,0,.30),.075,klei((226,56,50))); cil((0,0,.07),(0,0,.13),.079,klei(WIT),.004); cil((0,0,.30),(0,0,.47),.09,klei((250,196,44)),.006,.008); bol((0,0,-.52),.05,klei((255,220,120),.3,licht=9,bobbel=0)); [slang([(.07*math.cos(q),0,-.52+.07*math.sin(q)),(.13*math.cos(q),0,-.52+.13*math.sin(q))],.010,klei((255,170,50),.3,licht=8,bobbel=0),glad=False) for q in[i*.7 for i in range(9)]]
d=bpy.data.cameras.new('c'); d.type='ORTHO'; d.ortho_scale=1.14; o=bpy.data.objects.new('c',d); C.objects.link(o); o.location=(.05,-12,.02); o.rotation_euler=(math.pi/2,0,0); render('icoon',1024,1024,90,o)
