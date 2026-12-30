import sys,time; sys.path.insert(0,'/root/data/burenruzie-bron/me')
from mens import *; from dax import dax2
UIT=R0+'uit/fr/'; WIEN=sys.argv[sys.argv.index('--')+1:]
wereld((.62,.66,.95),.8); zon((1,.82,.66),3.4,(52,0,-32),.12); zon((.6,.7,1),1.2,(50,0,50),.4); S.render.film_transparent=True; S.view_settings.exposure=.35
S.render.image_settings.color_mode='RGBA'; S.render.use_persistent_data=False
d=bpy.data.cameras.new('c'); d.type='ORTHO'; cam=bpy.data.objects.new('c',d); C.objects.link(cam); cam.rotation_euler=(math.pi/2,0,0); BLIJF={o.name for o in bpy.data.objects}
def schoon():
    for o in list(bpy.data.objects):
        if o.name not in BLIJF: bpy.data.objects.remove(o)
    for v in (bpy.data.meshes,bpy.data.curves): [v.remove(m) for m in list(v) if not m.users]
def foto(naam,b,h,br,z0,sp=26): d.ortho_scale=br if b>=h else br*h/b; cam.location=(0,-20,z0+br*h/b/2); render('fr/'+naam,b,h,sp,cam); schoon()
F=['rust']+['loop%d'%i for i in range(8)]+['sprong','val','au','wijs','juich0','juich1','omval','lig','duik','denk','vlag']
VOLW=('pot','spuit','kaars','gooi','houd'); KIND=('katapult','waterspuit','gooi','houd'); MEA=('gas','knuppel','gooi','houd'); KIN=('f07','f08','f09','f10','f11')
for w in WIEN:
    t=time.time()
    if w=='dax':
        for i in range(6): dax2('ren',i/6); foto(f'dax_{i}',256,192,2.4,-.12)
        for i in range(4): dax2('zit',i/4); foto(f'dax_{6+i}',256,192,2.4,-.12)
        for i in range(2): dax2('bijt',i/2); foto(f'dax_{10+i}',256,192,2.4,-.12)
        print('KLAAR dax',flush=True); continue
    for i,h in enumerate(F):
        if w=='f09' and h in('rust','juich0','juich1'): h={'rust':'rust','juich0':'dans0','juich1':'dans1'}[h]
        mens(w,h); foto(f'{w}_{i:02d}',256,288,2.4,-.12)
    mens(w,'mik','lijf'); foto(f'{w}_a0',384,256,3.6,-.12)
    for i,a in enumerate(MEA if WIE[w].get('me') else KIND if w in KIN else VOLW): armen(w,a); foto(f'{w}_a{i+1}',384,256,3.6,-.12)
    print('KLAAR',w,round(time.time()-t),flush=True)
