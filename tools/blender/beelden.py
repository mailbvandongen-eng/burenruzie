# Alle beelden voor Burenruzie uit echte modellen: blender -b -P beelden.py -- <groep>  (groepen: huis, wijk, ver, lucht, grond, mens, spul)
# Bronnen in /root/data/burenruzie-bron/proef (tools/proef/haal.py). Uitvoer: /root/data/burenruzie-bron/beelden/*.png, daarna tools/blender/inpakken.py.
import sys; sys.path.insert(0,'/root/data/burenruzie-bron/proef')
G=sys.argv[sys.argv.index('--')+1]; UIT='/root/data/burenruzie-bron/beelden/'
exec(open('/root/data/burenruzie-bron/proef/scene.py').read().split('# ---------- hoogte van de grond')[0])
SPUL='/root/data/burenruzie-bron/pp/'; random.seed(3)
R=S.render; R.engine='CYCLES'; S.cycles.use_denoising=True; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.max_bounces=5; S.cycles.transparent_max_bounces=14; R.film_transparent=True; R.image_settings.color_mode='RGBA'; R.use_persistent_data=False
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.55
wo=bpy.data.worlds.new('w'); S.world=wo; wo.use_nodes=True; bg=wo.node_tree.nodes['Background']; bg.inputs[0].default_value=(.62,.78,1,1); bg.inputs[1].default_value=.75
def zon(kl,st,rot,hoek=.03):
    d=bpy.data.lights.new('z','SUN'); d.color=kl; d.energy=st; d.angle=hoek; o=bpy.data.objects.new('z',d); o.rotation_euler=[math.radians(v) for v in rot]; C.objects.link(o); return o
Z=zon((1,.88,.70),4.2,(50,0,-38))
def lamp(x,y,z,st,kl=(1,.78,.5),r=.15): d=bpy.data.lights.new('p','POINT'); d.energy=st; d.color=kl; d.shadow_soft_size=r; o=bpy.data.objects.new('p',d); o.location=(x,y,z); C.objects.link(o); return o
cam=bpy.data.cameras.new('c'); cam.clip_end=900; co=bpy.data.objects.new('c',cam); C.objects.link(co); S.camera=co
BLIJF={o.name for o in bpy.data.objects}
def schoon():
    for o in list(bpy.data.objects):
        if o.name not in BLIJF: bpy.data.objects.remove(o,do_unlink=True)
def foto(naam,x0,x1,z0,z1,ppm,sp=48,persp=None,y=-60):
    b,h=round((x1-x0)*ppm),round((z1-z0)*ppm); R.resolution_x,R.resolution_y,R.resolution_percentage=b,h,100; S.cycles.samples=sp; cam.sensor_fit='HORIZONTAL'
    if persp: cam.type='PERSP'; cam.sensor_width=36; cam.lens=36*persp/(x1-x0); y=-persp
    else: cam.type='ORTHO'; cam.ortho_scale=x1-x0
    co.location=((x0+x1)/2,y,(z0+z1)/2); co.rotation_euler=(math.pi/2,0,0); R.filepath=UIT+naam+'.png'; bpy.ops.render.render(write_still=True); print('KLAAR',naam,b,h,flush=True)
def los(i):
    n=laad(f'{P}m/{i}/{i}.gltf'); uit=[]
    for o in n:
        if o.type=='MESH' and len(o.data.vertices):
            me=o.data; me.transform(o.matrix_world.to_3x3().to_4x4()); v=[p.co for p in me.vertices]; zl=min(p.z for p in v); zh=max(p.z for p in v); mx=sum(p.x for p in v)/len(v); my=sum(p.y for p in v)/len(v); me.transform(Matrix.Scale(1/max(.001,zh-zl),4)@Matrix.Translation((-mx,-my,-zl))); me.use_fake_user=True; uit.append(me)
    for o in n: bpy.data.objects.remove(o,do_unlink=True)
    return uit
def fris(ms):
    for me in ms:
        for m in me.materials:
            if m.get('fris'): continue
            m['fris']=1; nn=m.node_tree.nodes; b=nn.get('Principled BSDF'); bron=b.inputs['Base Color'].links[0].from_socket; h=nn.new('ShaderNodeHueSaturation'); h.inputs['Hue'].default_value=.515; h.inputs['Saturation'].default_value=1.25; h.inputs['Value'].default_value=2.3; m.node_tree.links.new(bron,h.inputs['Color']); m.node_tree.links.new(h.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.6
    return ms
def strooi(ms,x,y,z,s): o=bpy.data.objects.new('g',random.choice(ms)); o.location=(x,y,z); o.scale=(s*random.uniform(.8,1.25),)*3; o.rotation_euler=(random.uniform(-.12,.12),random.uniform(-.12,.12),random.uniform(0,6.3)); C.objects.link(o)

# elk model één keer laden en daarna hergebruiken: 30 losse bomen kostten 10,8 GB en legden de server plat (25-12)
_mal={}
def zet(pad,x=0,y=0,z=0,h=None,w=None,rz=0,naam=None,schaal=None):
    if pad not in _mal:
        n=laad(pad); bpy.context.view_layer.update(); _mal[pad]=[(o.data,o.matrix_world.copy()) for o in n if o.type=='MESH']
        for me,_ in _mal[pad]: me.use_fake_user=True
        for o in n: bpy.data.objects.remove(o,do_unlink=True)
    r=bpy.data.objects.new('model',None); C.objects.link(r); n=[]
    for me,mw in _mal[pad]: o=bpy.data.objects.new('m',me); C.objects.link(o); o.parent=r; o.matrix_basis=mw; n.append(o)
    r.rotation_euler=(0,0,math.radians(rz)); a,b=grenzen(n); s=schaal or (h/(b.z-a.z) if h else w/(b.x-a.x) if w else 1); r.scale=(s,)*3; a,b=grenzen(n)
    r.location=(x-(a.x+b.x)/2,y-(a.y+b.y)/2,z-a.z); bpy.context.view_layer.update(); return r,n
if G not in('mens','mik'):
    def ph(i,**k): return zet(f'{P}m/{i}/{i}.gltf',**k)
else:
    from lib import zet

# ================= lagen =================
if G=='wijk':
    # wijk: 12 huizen, herhaalt naadloos (rechte camera, buren aan beide kanten)
    pl=tex('weathered_planks',.8,(1.05,.78,.52)); b1=tex('red_brick_03',.42,(.95,.8,.7)); b2=tex('brick_wall_001',.4,(1.05,.9,.75)); d1=tex('clay_roof_tiles_02',.35,(1.05,.8,.65)); d2=tex('grey_roof_tiles',.35,(.75,.8,.9)); wp=tex('beige_wall_001',.35,(1.0,.97,.9),.9,.4,val=1.7)
    BR=5.35; NH=12; T=NH*BR; plan=[(b1,d1,5.9),(b1,d1,5.9),(b1,d1,5.9),(b2,d2,5.9),(b2,d2,5.9),(wp,d1,5.4),(wp,d1,5.4),None,(b1,d2,6.2),(b1,d2,6.2),(b2,d1,5.9),(b2,d1,5.9)]; aan={1,4,6,9}
    def huis(x,m,dak,h,licht,i):
        b=BR-.0; doos(x,x+b,0,8,-1,h,m,.01); me=bpy.data.meshes.new('rd'); me.from_pydata([(x-.02,-.4,h-.15),(x+b+.02,-.4,h-.15),(x+b+.02,4,h+3.5),(x-.02,4,h+3.5)],[],[(0,1,2,3)]); o=bpy.data.objects.new('rd',me); me.materials.append(dak); C.objects.link(o)
        doos(x,x+b,-.55,-.36,h-.30,h-.1,wit,.01)
        for xx,zz,bb,hh,l in ((x+b*.63,.85,b*.46,1.55,licht),(x+b*.25,3.45,b*.28,1.35,i%3==0),(x+b*.70,3.45,b*.32,1.35,licht and i%2)):
            rk=vlak('licht%d'%l,((.10,.17,.24),(1.0,.72,.36))[int(bool(l))],.08,0,(0,.7)[int(bool(l))]); doos(xx-bb/2-.09,xx+bb/2+.09,-.10,.02,zz-.09,zz+hh+.09,wit); doos(xx-bb/2,xx+bb/2,-.12,-.02,zz,zz+hh,rk,0); doos(xx-.04,xx+.04,-.15,-.05,zz,zz+hh,wit,0); doos(xx-bb/2-.15,xx+bb/2+.15,-.22,0,zz-.17,zz-.09,beton)
            for k in (-1,1): doos(xx+k*bb*.42-.12,xx+k*bb*.42+.12,-.13,-.11,zz,zz+hh,vlak('go%d'%(i%4),((.7,.65,.55),(.5,.12,.1),(.2,.3,.5),(.75,.6,.25))[i%4],.9),0)
        kl=((.05,.18,.3),(.35,.05,.04),(.05,.22,.12),(.6,.45,.1))[i%4]; doos(x+b*.10-.08,x+b*.10+1.08,-.10,.02,-.2,2.42,wit); doos(x+b*.10,x+b*.10+1.0,-.13,0,-.2,2.15,vlak('dr%d'%(i%4),kl,.35)); doos(x+b*.1,x+b*.1+1,-.12,0,2.2,2.38,vlak('licht1',(1,.72,.36)),0)
        if i%2: doos(x+b-.45,x+b+.45,3,3.8,h+2,h+4.6,m,.01); doos(x+b-.5,x+b+.5,2.95,3.85,h+4.55,h+4.7,beton)
        if i%4==2: # dakkapel
            doos(x+1.4,x+3.9,.7,3,h+.7,h+2.25,wit); doos(x+1.55,x+3.75,.66,.72,h+.85,h+2.1,vlak('licht0',(.10,.17,.24),.08),0); doos(x+2.6,x+2.7,.63,.7,h+.85,h+2.1,wit); doos(x+1.25,x+4.05,.55,3,h+2.25,h+2.4,beton)
        doos(x+b*.9,x+b*.9+.09,-.12,-.03,-.2,h-.2,vlak('zink',(.42,.45,.47),.35,1))
    for w in (-1,0,1):
        for i,q in enumerate(plan):
            if q and (w==0 or i in(0,1,10,11)): huis(w*T+i*BR,*q,i in aan,i)
    def dubbel(f):
        for w in (-1,0,1): f(w*T)
    dubbel(lambda d: ph('tree_small_02',x=d+7*BR+2.7,y=3,z=-.2,h=9,rz=40)); dubbel(lambda d: ph('tree_small_02',x=d+2.95*BR,y=-4,z=-.2,h=7,rz=120)); dubbel(lambda d: ph('tree_small_02',x=d+10*BR,y=-4,z=-.2,h=6.4,rz=250)); dubbel(lambda d: ph('tree_small_02',x=d+5.05*BR,y=-4,z=-.2,h=5.6,rz=10))
    for k in (1.5,5.9,9.0): dubbel(lambda d: ph('street_lamp_01',x=d+k*BR,y=-5,z=-.1,h=5.2))
    struik=fris(los('fern_02')+los('shrub_03')); doos(-T,2*T,-9,-1,-1.2,-.05,tex('leafy_grass',.45,(.95,1.12,.7),val=1.1),0)
    heg=tex('leafy_grass',.9,(.75,1.0,.55),None,6,val=.95)
    for i,q in enumerate(plan):
        for w in (-1,0,1):
            x=w*T+i*BR
            if i%3!=1: doos(x+1.9,x+BR-.15,-3.0,-2.4,-.3,.95+(i%2)*.2,heg,.12)
            else:
                for j in range(17): doos(x+1.8+j*.2,x+1.93+j*.2,-2.8,-2.75,-.2,.95,wit,.01)
                doos(x+1.75,x+5.2,-2.75,-2.7,.55,.65,wit,.01)
    bg.inputs[1].default_value=.9; foto('wijk',0,T,-.9,12.1,48,40); schoon()
if G=='ver':
    b1=tex('red_brick_03',.42,(.95,.8,.7)); d1=tex('clay_roof_tiles_02',.35,(1.05,.8,.65)); bg.inputs[1].default_value=.9
    def dubbel(f):
        for w in (-1,0,1): f(w*T)
    T=110; doos(-T,2*T,0,2,-4,1.2,tex('leafy_grass',.12,(.95,1.12,.7),val=1.3),0)
    def ver(d):
        zet(SPUL+'molen.glb',x=d+30,y=6,z=.8,h=22,rz=14); zet(SPUL+'molen.glb',x=d+88,y=60,z=.8,h=12,rz=-10)
        for x,h in ((4,9),(9,10),(14,8.5),(52,9),(57,11),(62,9.5),(67,10.5),(72,9),(100,10),(105,8)): ph('tree_small_02',x=d+x,y=5,z=.9,h=h,rz=x*37)
        for x in (76,81): doos(d+x,d+x+7,8,14,0,3.5,b1,.01); me=bpy.data.meshes.new('b'); me.from_pydata([(d+x-.4,7.6,3.3),(d+x+7.4,7.6,3.3),(d+x+7.4,11,8),(d+x-.4,11,8)],[],[(0,1,2,3)]); o=bpy.data.objects.new('b',me); me.materials.append(d1); C.objects.link(o)
    dubbel(ver); foto('ver',0,T,-1,24,24,40); schoon()
if G=='lucht':
    e=wo.node_tree.nodes.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(P+'kloofendal_48d_partly_cloudy_puresky.hdr'); mp=wo.node_tree.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,0,math.radians(215)); tc=wo.node_tree.nodes.new('ShaderNodeTexCoord'); hs=wo.node_tree.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=1.55; l=wo.node_tree.links; l.new(tc.outputs['Generated'],mp.inputs[0]); l.new(mp.outputs[0],e.inputs[0]); l.new(e.outputs[0],hs.inputs['Color']); l.new(hs.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.9
    R.film_transparent=False; cam.type='PERSP'; cam.sensor_width=36; cam.lens=20; co.location=(0,0,0); co.rotation_euler=(math.radians(110),0,0); R.resolution_x,R.resolution_y=2048,1280; S.cycles.samples=8; R.filepath=UIT+'lucht.png'; bpy.ops.render.render(write_still=True); print('KLAAR lucht')

if G=='grond':
    # doorsnede van de bodem: x 0..50 m, diepte 0..11 m, met leidingen en rommel. In het spel gespiegeld voor de rechterhelft
    B=50; me=bpy.data.meshes.new('voor'); v=[];f=[];d=[]; nx,nz=700,150
    for i in range(nx+1):
        for j in range(nz+1): x=-1+i*(B+2)/nx; z=-11.4*j/nz+.2; v.append((x,.22*noise.fractal((x*.7,z*.9,3),1,2,4),z)); d.append(max(0,-z))
    n=nz+1
    for i in range(nx):
        for j in range(nz): f.append((i*n+j,i*n+j+1,(i+1)*n+j+1,(i+1)*n+j))
    me.from_pydata(v,[],f); a=me.attributes.new('diep','FLOAT','POINT'); a.data.foreach_set('value',d); o=bpy.data.objects.new('voor',me); C.objects.link(o)
    for p in me.polygons: p.use_smooth=True
    m=tex('brown_mud_rocks_01',.33,None,.95,3).copy(); me.materials.append(m); n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']; bron=b.inputs['Base Color'].links[0].from_socket
    at=n.new('ShaderNodeAttribute'); at.attribute_name='diep'; ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=.6; ns.inputs['Detail'].default_value=5; tc=n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Object'],ns.inputs['Vector'])
    ad=n.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=2.2; l.new(ns.outputs['Fac'],ad.inputs[0]); l.new(at.outputs['Fac'],ad.inputs[2]); mr=n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.8; mr.inputs['From Max'].default_value=9; l.new(ad.outputs[0],mr.inputs[0]); r=n.new('ShaderNodeValToRGB'); l.new(mr.outputs[0],r.inputs[0]); e=r.color_ramp.elements
    e[0].color=(.17,.095,.05,1); e[1].position=1; e[1].color=(.20,.24,.30,1)
    for p,k in ((.08,(.21,.12,.06,1)),(.13,(.80,.50,.25,1)),(.36,(.95,.64,.32,1)),(.42,(.50,.25,.12,1)),(.60,(.46,.24,.13,1)),(.67,(.27,.31,.36,1))): q=e.new(p); q.color=k
    x=n.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; h=n.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=.35; h.inputs['Value'].default_value=3.4; l.new(bron,h.inputs['Color']); l.new(h.outputs[0],x.inputs[6]); l.new(r.outputs[0],x.inputs[7]); l.new(x.outputs[2],b.inputs['Base Color'])
    st=los('namaqualand_stones_01'); ro=los('rock_moss_set_01')
    for i in range(150): strooi(st,random.uniform(0,B),-.12,-random.uniform(.6,9),random.uniform(.12,.38))
    for x,dd,s in ((3,4,.7),(9,6.5,1.0),(17,5.2,.9),(25,3.4,.6),(29,6,1.2),(35,4.2,.8),(41,7,1.1),(47,3.8,.7)): strooi(ro,x,.05,-dd,s)
    g=vlak('pvc',(.36,.37,.38),.4); y=-.22
    buis((6,y,-2.6),(24.5,y,-2.6),.17,g); buis((14,y,-2.6),(14,y,-1.2),.17,g); buis((21,y,-2.6),(21,y,-1.2),.17,g); buis((24.5,y,-2.6),(24.5,y,-3.3),.2,g)
    for x in (9,12,16.5,19): buis((x-.16,y,-2.6),(x+.16,y,-2.6),.22,g)
    k=vlak('koper',(.8,.38,.2),.3,1); buis((11,y,-3.5),(23,y,-3.5),.05,k); ge=vlak('gas',(.85,.62,.08),.4); buis((7,y,-1.75),(22,y,-1.75),.07,ge)
    ph('old_tyre',x=33,y=-.2,z=-3.1,h=.9); ph('rusted_wheel_rim_01',x=43.5,y=-.2,z=-2.6,h=.6); ph('vintage_suitcase',x=38.6,y=-.15,z=-2.9,h=.7); ph('metal_trash_can',x=28.4,y=-.1,z=-3.0,h=.9)
    for x in (31,45.5): ph('root_cluster_01',x=x,y=0,z=-1.75,w=2.6)
    Z.rotation_euler=(math.radians(42),0,math.radians(-34)); foto('grond',0,B,-10.8,0,60,40); schoon()
    gr=fris(los('grass_medium_01')); g2=fris(los('grass_medium_02')); bl=los('dandelion_01')+los('flower_gazania')+los('celandine_01'); T=16; Z.rotation_euler=(math.radians(50),0,math.radians(-38))
    for i in range(2600):
        x=random.uniform(0,T); y=random.uniform(-.35,.9); s=random.uniform(.30,.62)*(1 if y<.3 else 1.25); z=-.16-random.random()*.1; q=gr if random.random()<.93 else g2; k=random.getstate()
        for w in (-1,0,1):
            if w==0 or (w==-1 and x>T-1) or (w==1 and x<1): random.setstate(k); strooi(q,x+w*T,y,z,s)
    for i in range(26): strooi(bl,random.uniform(.5,T-.5),random.uniform(-.3,.2),-.12,random.uniform(.34,.6))
    foto('gras',0,T,-.35,1.05,100,40)

# ================= huis =================
if G=='huis':
    pan=[vlak('pan%d'%i,k,.55) for i,k in enumerate(((.50,.13,.055),(.60,.19,.08),(.40,.10,.05)))]; pand=[vlak('pand%d'%i,k,.45) for i,k in enumerate(((.055,.06,.07),(.08,.085,.095),(.04,.045,.055)))]
    pk=tex('weathered_planks',.6,(1.0,.75,.5))
    for t,s in (('a',steen),('b',tex('brick_wall_001',.42,(1.0,.80,.62),val=1.15))):
        doos(0,.6,0,1,-1,7.4,s,.03); doos(.6-.09,.6,-.012,1,-1,7.4,tex('beige_wall_001',.35,(1,.97,.9),.9,.4,val=1.5),0); foto('muur_'+t,0,.6,0,6.4,100); schoon()
        doos(0,.7,0,.8,0,2.2,s,.02); doos(-.0,.7,-.03,.8,2.12,2.3,beton,.03); foto('schoorsteen_'+t,0,.7,0,2.3,120); schoon()
    for t,ps in (('a',pan),('b',pand)):
        doos(0,2.38,0,1,0,.2,pk,.01); doos(0,2.38,-.06,0,.02,.3,wit,.015)
        for i in range(8): x=.02+i*.2975; doos(x-.02,x+.335,-.12,1,.34,.40,random.choice(ps),.025,rot=-.16,om=(x+.15,0,.37)); doos(x+.02,x+.30,-.04,1,.2,.36,random.choice(ps),.01)
        foto('dak_'+t,0,2.38,0,.6,120); schoon()
    doos(0,10,0,1,.29,.4,parket,.01); doos(0,10,.05,1,0,.3,pk,.005)
    for i in range(20): doos(.06+i*.5,.24+i*.5,0,.3,.02,.29,tex('wood_planks_grey',.9,(.9,.56,.34)),.015)
    foto('vloer',0,10,0,.4,100); schoon()
    for z0,z1,n in ((0,2.2,'deur'),(0,1.6,'raam')):
        for a,b in ((z0,z0+.08),(z1-.1,z1)): doos(0,.6,0,1,a,b,wit,.015)
        if n=='deur': doos(.14,.46,.02,1,.08,2.1,vlak('deur',(.03,.17,.11),.3),.02); doos(.36,.44,-.05,.03,1.0,1.06,vlak('messing',(.8,.55,.2),.25,1),.01)
        else:
            for x in (0,.5): doos(x+.002,x+.098,.006,.1,z0+.01,z1-.01,wit,.01)
        foto(n,0,.6,z0,z1,130); schoon()
    doos(0,.25,0,1,.27,.35,hout,.01); doos(.02,.25,.04,1,0,.28,tex('wood_planks_grey',.9,(.8,.5,.3)),.01); foto('trap',0,.25,0,.35,200); schoon()
    doos(0,.4,0,1,0,1,tex('beige_wall_001',.35,(1,.97,.9),.9,.4,val=1.6),.01); doos(-.02,.42,-.03,1,0,.09,wit,.01); foto('binnenmuur',0,.4,0,1,160); schoon()
    # kamers: echt kijkdoosje van 4,2 x 3,2 m, de opening is precies het beeld
    B,Hh,D=4.2,3.2,3.0; Z.data.energy=1.2
    def kamer(naam,wand,vloer,ram,gord,extra,lampen,b=B):
        doos(-.3,b+.3,D,D+.2,-.1,Hh+.1,wand,0); doos(-.3,0,0,D,-.1,Hh+.1,wand,0); doos(b,b+.3,0,D,-.1,Hh+.1,wand,0); doos(-.3,b+.3,-.0,D,-.1,.0,vloer,0); doos(-.3,b+.3,0,D,Hh,Hh+.1,tex('beige_wall_001',.35,(1,.98,.94),.9,.4,val=1.6),0)
        doos(0,b,D-.05,D,0,.16,wit); doos(0,b,D-.05,D,Hh-.1,Hh,wit)
        x,z,bb,h=ram; doos(x-bb/2,x+bb/2,D-.06,D-.02,z,z+h,vlak('buiten',(.50,.74,1.0),1,0,1.7),0)
        for a in (-bb/2,0,bb/2): doos(x+a-.045,x+a+.045,D-.165,D-.02,z+.003,z+h-.003,wit)
        for a in (0,h*.68,h): doos(x-bb/2-.04,x+bb/2+.04,D-.16,D-.02,z+a-.045,z+a+.045,wit)
        doos(x-bb/2-.15,x+bb/2+.15,D-.3,D,z-.1,z-.04,wit); m=vlak('g%s'%(gord,),gord,.9); buis((x-bb/2-.35,D-.22,z+h+.14),(x+bb/2+.35,D-.22,z+h+.14),.025,vlak('messing',(.8,.55,.2),.25,1))
        for k in (-1,1):
            for i in range(7): xx=x+k*(bb/2+.28-i*.075); buis((xx,D-.21+.03*(i%2),z-.3),(xx,D-.21+.03*(i%2),z+h+.12),.052,m,10)
        extra(); L=[lamp(*q) for q in lampen]; foto(naam,0,b,0,Hh,150,64,persp=8.5); schoon()
    def kleed(kl,kl2): doos(.7,3.5,.4,2.4,.0,.02,vlak('kl%s'%(kl,),kl,1),0); doos(.85,3.35,.55,2.25,.02,.025,vlak('kl%s'%(kl2,),kl2,1),0)
    def woon(k):
        def f(): kleed(*k); ph('fancy_picture_frame_01',x=.72,y=D-.05,z=1.75,h=.62); ph('wall_clock',x=3.75,y=D-.06,z=2.1,h=.36); ph('modern_ceiling_lamp_01',x=2.1,y=1.4,z=2.45,h=.75); ph('potted_plant_01',x=3.8,y=2.5,z=0,h=1.3)
        return f
    def keuken(kls):
        def f():
            for i in range(15):
                for j in range(5): k=kls[(i*3+j*5)%len(kls)]; doos(i*.283,i*.283+.27,D-.03,D-.01,.95+j*.27,.95+j*.27+.258,vlak('tg%s'%(k,),k,.12),.006)
            ph('painted_wooden_cabinet',x=.75,y=2.6,z=0,h=.95); ph('vintage_microwave',x=.75,y=2.6,z=.96,h=.32); ph('electric_stove',x=1.72,y=2.62,z=0,h=.93); ph('modern_ceiling_lamp_01',x=2.1,y=1.3,z=2.45,h=.75)
        return f
    def slaap(): kleed((.10,.16,.30),(.35,.42,.6)); ph('ornate_mirror_01',x=.6,y=D-.05,z=1.5,h=.95); ph('ClassicNightstand_01',x=3.75,y=2.6,z=0,h=.65); ph('desk_lamp_arm_01',x=3.75,y=2.6,z=.65,h=.55); ph('modern_ceiling_lamp_01',x=2.1,y=1.4,z=2.45,h=.75)
    def werk(): kleed((.30,.20,.08),(.6,.48,.25)); ph('fancy_picture_frame_02',x=.65,y=D-.05,z=1.6,h=.75); ph('hanging_picture_frame_01',x=3.75,y=D-.05,z=1.7,h=.6); ph('modern_ceiling_lamp_01',x=2.1,y=1.4,z=2.45,h=.75)
    st=lambda kl,val=1.5: tex('beige_wall_001',.35,kl,.9,.4,val=val)
    L1=[(2.1,1.35,2.25,110),(1,.5,2.9,30),(3.3,.5,2.9,30)]
    kamer('kamer_a0',st((1.0,.78,.52)),parket,(2.2,1.05,1.5,1.35),(.62,.13,.10),woon(((.36,.07,.06),(.62,.42,.22))),L1); kamer('kamer_a1',st((.95,.95,.9)),parket,(3.0,1.15,1.1,1.2),(.85,.82,.72),keuken(((.80,.90,.90),(.72,.86,.88),(.86,.92,.90),(.55,.76,.80))),L1)
    kamer('kamer_a2',st((.66,.78,.92)),parket,(2.15,1.0,1.5,1.35),(.16,.26,.55),slaap,L1); kamer('kamer_a3',st((.82,.92,.72)),parket,(2.2,1.05,1.5,1.35),(.75,.52,.14),werk,L1)
    kamer('kamer_b0',st((.62,.80,.72)),hout,(2.2,1.05,1.5,1.35),(.80,.50,.12),woon(((.07,.22,.20),(.70,.60,.35))),L1); kamer('kamer_b1',st((1,.93,.80)),hout,(3.0,1.15,1.1,1.2),(.55,.16,.12),keuken(((.95,.92,.85),(.85,.35,.22),(.95,.92,.85),(.92,.80,.55))),L1)
    kamer('kamer_b2',st((.90,.72,.76)),hout,(2.15,1.0,1.5,1.35),(.45,.14,.28),slaap,L1); kamer('kamer_b3',st((.92,.84,.62)),hout,(2.2,1.05,1.5,1.35),(.12,.30,.24),werk,L1)
    doos(-.5,11,D,D+.2,-.2,5,tex('weathered_planks',.45,(1.2,.88,.6),val=1.35),0); doos(-.5,11,0,D,-.1,0,hout,0)
    for x in (1.2,3.2,5.2,7.2,9.2): doos(x-.09,x+.09,D-.2,D,0,4.6,hout,.02)
    doos(-.5,11,D-.35,D-.2,2.4,2.6,hout,.02); ph('wooden_ladder',x=8.1,y=2,z=0,h=1.3); ph('vintage_suitcase',x=2.4,y=1.9,z=0,h=.5); ph('old_tyre',x=7,y=2.3,z=0,h=.7)
    for q in ((5.2,1.2,3.4,160),(2.4,1,1.6,60),(8,1,1.6,60)): lamp(*q)
    foto('kamer_zolder',0,10.4,0,4.5,110,64,persp=14); schoon()

# ================= inboedel en tuin =================
if G=='spul':
    def eerste(n,k=0): # setjes: alleen één variant houden
        ms=[o for o in n if o.type=='MESH']; ms.sort(key=lambda o:grenzen([o])[0].x); g=[]
        for o in ms:
            a,b=grenzen([o])
            if g and a.x<g[-1][1]-.02: g[-1][0].append(o); g[-1][1]=max(g[-1][1],b.x)
            else: g.append([[o],b.x])
        for i,(l,_) in enumerate(g):
            if i!=k:
                for o in l: n.remove(o); bpy.data.objects.remove(o,do_unlink=True)
        return n
    def spul(naam,maak,ppm=110,rand=.02):
        n=maak(); a,b=grenzen(n); foto('s_'+naam,a.x-rand,b.x+rand,a.z,b.z+rand,ppm,56); print('MAAT',naam,round(b.x-a.x,2),round(b.z-a.z,2),flush=True); schoon()
    m=lambda i,**k: (lambda: ph(i,**k)[1]); pp=lambda i,**k: (lambda: zet(SPUL+i+'.glb',**k)[1])
    spul('bank',m('sofa_03',w=2.5)); spul('tvmeubel',m('modern_wooden_cabinet',w=1.45)); spul('koelkast',lambda:[doos(0,.8,0,.7,0,1.75,vlak('koel',(.78,.86,.84),.25),.06),doos(.02,.78,-.02,0,1.18,1.2,vlak('naad',(.1,.1,.1)),0),doos(.68,.72,-.07,-.02,.6,1.1,vlak('chroom',(.8,.8,.8),.15,1),.01),doos(.68,.72,-.07,-.02,1.27,1.6,vlak('chroom',(.8,.8,.8),.15,1),.01)])
    def tv(): return [doos(0,1.35,0,.06,.1,.88,vlak('tv',(.01,.01,.012),.12),.015),doos(.04,1.31,-.01,0,.14,.84,vlak('scherm',(.10,.38,.70),.2,0,1.2),0),doos(.5,.85,-.1,.15,0,.02,vlak('tv',(.01,)*3),.005),doos(.64,.71,0,.05,0,.12,vlak('tv',(.01,)*3),.005)]
    spul('tv',tv); spul('bed',m('vintage_day_bed',w=2.3)); spul('plant',m('potted_plant_01',h=1.35)); spul('bureau',m('metal_office_desk',w=1.7)); spul('scherm',m('classic_laptop',h=.5)); spul('stoel',m('modern_arm_chair_01',h=1.1,rz=-35)); spul('boekenkast',lambda: kast()) if 0 else None
    def kast():
        n=ph('wooden_bookshelf_worn',h=1.85)[1]; a,b=grenzen(n); K=((.5,.08,.06),(.08,.2,.4),(.1,.32,.16),(.7,.5,.12),(.75,.7,.6),(.3,.1,.3))
        for z in range(5):
            x=a.x+.09
            while x<b.x-.14: w=random.uniform(.03,.07); q=random.randrange(6); n.append(doos(x,x+w,a.y+.05,a.y+.25,.09+z*.355,.09+z*.355+random.uniform(.18,.27),vlak('boek%d'%q,K[q],.7),.004)); x+=w+.006
        return n
    spul('boekenkast',kast); spul('doos',m('cardboard_box_01',h=.68)); spul('lamp',m('desk_lamp_arm_01',h=1.3)); 
    def was(): c=vlak('wm',(.85,.87,.88),.25); return [doos(0,.95,0,.7,0,1.2,c,.05),buis((.475,-.04,.56),(.475,.02,.56),.32,vlak('chroom',(.8,)*3,.15,1),40),buis((.475,-.06,.56),(.475,.02,.56),.25,vlak('trommel',(.05,.08,.12),.05),40),doos(.06,.4,-.02,0,1.0,1.12,vlak('la',(.6,.63,.66),.3),.01),buis((.75,-.04,1.06),(.75,.02,1.06),.06,vlak('chroom',(.8,)*3,.15,1))]
    spul('wasmachine',was)
    # tuin en straat
    def auto(): r,n=zet(SPUL+'auto.glb',w=1.72); r.rotation_euler=(0,0,math.radians(90)); bpy.context.view_layer.update(); return n
    spul('auto_a',auto,70)
    def auto2():
        n=auto()
        for o in n:
            if o.type=='MESH':
                for s in o.material_slots:
                    b=s.material.node_tree.nodes.get('Principled BSDF'); c=b.inputs['Base Color'].default_value
                    if c[2]>c[0]*1.5 and c[2]>.2: b.inputs['Base Color'].default_value=(.62,.05,.03,1)
        return n
    spul('auto_b',auto2,70); spul('caravan',pp('caravan',w=5.2),60); spul('trampoline',pp('trampoline',w=3.0),80); spul('bbq',pp('bbq',h=1.35)); spul('gasfles',m('propane_tank',h=.8),140); spul('kruiwagen',pp('kruiwagen',h=.95,rz=70)); spul('schotel',pp('schotel',h=1.2,rz=-35))
    spul('kliko',lambda: eerste(ph('metal_trash_can',schaal=1.25)[1],1)); spul('tuinset',m('outdoor_table_chair_set_01',h=1.15,rz=90)); spul('lantaarn',m('street_lamp_01',h=5.0),60); spul('boom',m('tree_small_02',h=7.2),50)
    bl=los('dandelion_01')+los('flower_gazania'); st=fris(los('shrub_03'))
    def bak():
        n=ph('planter_box_01',w=1.5)[1]
        for i in range(26): strooi(bl if i%3 else st,random.uniform(-.62,.62),random.uniform(-.15,.15),.5,random.uniform(.3,.5))
        return n+[o for o in bpy.data.objects if o.name.startswith('g') and o.type=='MESH' and o not in n]
    spul('bloembak',bak); pl=tex('weathered_planks',.8,(1.05,.78,.52))
    spul('schutting',lambda:[doos(i*.2,i*.2+.18,0,.04,0,1.82+.05*(i%2),pl,.01) for i in range(9)]+[doos(-.02,1.82,-.05,0,z,z+.1,hout,.01) for z in (.35,1.4)]+[doos(-.04,.08,-.06,.06,0,2.0,hout,.01)],110,0)
    def schuur():
        n=[doos(i*.22,i*.22+.205,0,2,0,2.35,pl,.01) for i in range(14)]+[doos(-.2,3.3,-.35,2.3,2.33,2.45,tex('grey_roof_tiles',.6),.02,rot=.05,om=(1.5,0,2.4)),doos(.3,1.35,-.05,.02,0,2.05,vlak('schuurdeur',(.07,.25,.14),.5),.02),doos(1.8,2.7,-.05,.02,1.05,1.75,wit,.01),doos(1.87,2.63,-.06,0,1.12,1.68,vlak('licht0',(.10,.17,.24),.08),0),doos(2.22,2.28,-.08,0,1.12,1.68,wit,0),doos(1.15,1.22,-.1,-.04,1.0,1.08,vlak('messing',(.8,.55,.2),.25,1),.01)]
        for x in (.36,.95): n.append(doos(x,x+.34,-.07,-.04,.2,1.85,vlak('schuurdeur2',(.09,.30,.17),.5),.02))
        return n
    spul('schuur',schuur,80)

if G=='wapens':
    S.view_settings.exposure=.25
    def w(naam,maak,rz=0,px=190):
        n=maak(); a,b=grenzen(n); m=max(b.x-a.x,b.z-a.z); foto('w_'+naam,a.x-m*.03,b.x+m*.03,a.z-m*.03,b.z+m*.03,px/m,48); schoon()
    z=lambda i,**k:(lambda: zet(SPUL+i+'.glb',h=1,**k)[1]); p=lambda i,**k:(lambda: ph(i,h=1,**k)[1])
    w('maaier',z('maaier',rz=90));  w('vuurpijl',z('vuurpijl')); w('mest',p('trashbag')); w('gasfles',p('propane_tank')); w('napalm',p('metal_jerrycan'))
    ro=vlak('rood',(.80,.03,.02),.35); go=vlak('goud',(.95,.62,.10),.25,1); zw=vlak('rubber',(.03,.03,.035),.5); st=vlak('staal',(.55,.57,.60),.25,1); or_=vlak('oranje',(.95,.22,.03),.3)
    def knalmat(): # Chinese rol: twee rijen rode rotjes met gouden randjes
        n=[]
        for i in range(9):
            for k in (-1,1): x=i*.13; c=math.radians(28)*k; q=(x+math.sin(c)*.34,-.02*k,-math.cos(c)*.34); n+=[buis((x,0,0),q,.052,ro,16),buis((x+math.sin(c)*.29,-.02*k,-math.cos(c)*.29),q,.056,go,16)]
        return n+[buis((-.12,0,0),(1.2,0,0),.02,vlak('lont',(.75,.65,.45),.9))]
    def brander(): return [buis((.1,0,0),(1.55,0,0),.035,st),buis((1.5,0,0),(1.85,0,0),.085,st,32),buis((-.35,0,0),(.15,0,0),.075,or_),buis((-.2,0,-.02),(-.26,0,-.3),.05,zw),buis((.05,0,.03),(.05,0,.12),.03,go)]
    def fles(): # brandfles: groen glas, etiket en een brandende lap
        g=vlak('flesglas',(.05,.28,.09),.08); n=[buis((0,0,0),(0,0,.52),.16,g,32),buis((0,0,.70),(0,0,.95),.055,g,24),buis((0,0,.10),(0,0,.38),.164,vlak('etiket',(.80,.72,.50),.8),32),buis((0,0,.93),(.10,0,1.10),.05,vlak('lap',(.85,.80,.70),.95),10)]
        bpy.ops.mesh.primitive_cone_add(radius1=.16,radius2=.055,depth=.18,location=(0,0,.61),vertices=32); k=bpy.context.object; k.data.materials.append(g); n.append(k)
        for x,h,r in ((.10,.34,.085),(.05,.24,.06),(.15,.22,.05)): bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=0,depth=h,location=(x,-.02,1.10+h/2),vertices=14); k=bpy.context.object; k.data.materials.append(vlak('vlam%s'%h,(1.0,.42,.05) if h>.3 else (1.0,.78,.2),.5,0,3)); n.append(k)
        return n
    w('molotov',fles); w('knalmat',knalmat); w('brander',brander)

if G=='muur':
    steenmuur=tex('red_brick_03',.62,val=1.05,sat=1.1); grijs=tex('concrete_wall_008',.9,(.82,.82,.80),val=1.05)
    doos(0,.7,0,.6,0,.65,steenmuur,.02); foto('muurtje_onder',0,.7,0,.65,150); schoon()
    doos(.0,.7,0,.6,0,.55,steenmuur,.02); doos(-.02,.72,-.05,.65,.52,.65,grijs,.03); foto('muurtje_boven',-.02,.72,0,.65,150); schoon()
    # grafsteen: verweerde steen met kruis en wat gras
    b=[doos(.12,.88,0,.2,.1,.72,grijs,.03),buis((.5,-.006,.72),(.5,.194,.72),.38,grijs,48),doos(0,1,-.12,.35,0,.13,grijs,.03)]; dk=vlak('gegrift',(.10,.10,.10),.9); doos(.47,.53,-.02,.03,.62,1.0,dk,.005); doos(.38,.62,-.024,.03,.82,.88,dk,.005)
    g=fris(los('grass_medium_01'))
    for i in range(70): strooi(g,random.uniform(-.1,1.1),random.uniform(-.25,.05),-.02,random.uniform(.16,.32))
    foto('s_grafsteen',-.15,1.15,0,1.14,150,56); schoon()

# ================= gezinnen =================
if G in('mens','mik'):
    import re
    WIE=[('male1','Casual_Male',(.80,.50,.34)),('female1','Casual2_Female',(.86,.58,.42)),('male2','OldClassy_Male',(.84,.56,.42)),('female2','Casual_Female',(.36,.19,.11)),('male3','Worker_Male',(.82,.52,.36)),('female3','Doctor_Female_Young',(.45,.25,.15)),('male4','Casual3_Male',(.40,.22,.13)),('female4','Chef_Female',(.86,.60,.46))]
    bg.inputs[1].default_value=.8; S.view_settings.exposure=0
    def uiterst(ms): # echte punten in de huidige houding
        bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); p=[]
        for o in ms: q=o.evaluated_get(dg); me=q.to_mesh(); p+=[q.matrix_world@v.co for v in me.vertices]; q.to_mesh_clear()
        return p
    for naam,f,huid in WIE:
        r,n=zet(P+f'mens/m_{f}.glb',h=2.0); arm=[o for o in n if o.type=='ARMATURE'][0]; ms=[o for o in n if o.type=='MESH']; arm.animation_data_create()
        for t in list(arm.animation_data.nla_tracks): arm.animation_data.nla_tracks.remove(t)
        for o in ms:
            for sl in o.material_slots:
                b=sl.material.node_tree.nodes.get('Principled BSDF'); m=sl.material.name.lower()
                if not b: continue
                b.inputs['Metallic'].default_value=0; b.inputs['Roughness'].default_value=.6
                if m.startswith('skin'): b.inputs['Base Color'].default_value=tuple(v**1.35 for v in huid)+(1,)
                if m.startswith('face'): b.inputs['Base Color'].default_value=(.018,.012,.01,1); b.inputs['Roughness'].default_value=.2
            for p in o.data.polygons: p.use_smooth=True
        ac={}
        for a in bpy.data.actions: ac.setdefault(a.name.split('.')[0],[]).append(a)
        def houding(an,fr):
            k=[k for k in ac if an in re.split(r'[|]',k) or k==an] or sorted([k for k in ac if an in k],key=len); A=ac[k[0]][-1]; arm.animation_data.action=A; e=A.frame_range; S.frame_set(int(e[0]+(e[1]-e[0])*fr))
        def neer(rz,midden=None):
            r.rotation_euler=(0,0,math.radians(rz)); r.location=(0,0,0); p=uiterst(ms); xs=[q.x for q in p]; r.location=(-((min(xs)+max(xs))/2 if midden=='rand' else sum(xs)/len(xs)),0,-min(q.z for q in p)); bpy.context.view_layer.update()
        houding('Idle',.3); r.scale=[1]*3 if 0 else r.scale; p=uiterst(ms); hg=max(q.z for q in p)-min(q.z for q in p); r.scale=[v*(2.0 if naam!='male2' else 2.25)/hg for v in r.scale] # opa mag zijn hoed bovenop de 2 m
        if G=='mens':
            P20=[('Idle',.3,42)]+[('Walk',i/8,68) for i in range(8)]+[('Jump',.38,60),('Jump',.62,60),('RecieveHit',.45,40),('Shoot_OneHanded',.4,60),('Victory',.3,18),('Victory',.6,18),('Death',.45,50),('Death',.98,55),('SitDown',.45,50),('Idle',.7,25),('Punch',.5,50)]
            for i,(an,fr,rz) in enumerate(P20): houding(an,fr); neer(rz,'rand' if an not in('Shoot_OneHanded','Walk','Punch') else None); foto(f'{naam}_{i:02d}',-1.0213,1.0213,-.01,2.7134,94,28)
        else:
            Q=Vector
            def vat(x): o=bpy.data.objects.new(x,None); C.objects.link(o); return o
            doel={k:vat('hand'+k) for k in 'LR'}; ik={}
            for k in 'LR': c=arm.pose.bones['Fist.'+k].constraints.new('IK'); c.target=doel[k]; c.chain_count=3; c.iterations=200; ik[k]=c
            def wapen(pad,schaal):
                n=laad(pad); k=vat('w'); k.rotation_mode='QUATERNION'
                for o in n:
                    if o.parent is None: o.parent=k
                k.scale=(schaal,)*3; return k,n
            baz,bn=wapen(SPUL+'bazooka.glb',.50); sho,sn=wapen(SPUL+'shotgun.glb',.235); gra,gn=wapen(SPUL+'granaat.glb',1.7)
            def toon(l):
                for q in (bn,sn,gn):
                    for o in q: o.hide_render=q is not l
            def hoofd(a):
                pb=arm.pose.bones['Head']; mw=arm.matrix_world@pb.matrix; t=mw.translation; M=Matrix.Translation(t)@Matrix.Rotation(-a*.45,4,'Y')@Matrix.Translation(-t); pb.matrix=arm.matrix_world.inverted()@M@mw
            houding('Idle',.3); arm.animation_data.action=None; basis={b.name:b.matrix_basis.copy() for b in arm.pose.bones}
            def begin(rz):
                for c in ik.values(): c.influence=0
                for b in arm.pose.bones: b.matrix_basis=basis[b.name]
                neer(rz); return arm.matrix_world@arm.pose.bones['UpperArm.R'].head
            def schiet(naamf,kind,a):
                s0=begin(74); d=Q((math.cos(a),0,math.sin(a))); u=Q((-math.sin(a),0,math.cos(a))); z=Q((0,-1,0)); hoofd(a)
                if kind=='baz': c=s0+u*.13+z*.10+d*.16; baz.location=c; baz.rotation_quaternion=d.to_track_quat('Y','Z'); toon(bn); R_,L_=c+d*.12-u*.07,c+d*.42-u*.06+Q((0,.06,0))
                elif kind=='sho': c=s0-u*.03+z*.06+d*.36; sho.location=c; sho.rotation_quaternion=d.to_track_quat('X','Z'); toon(sn); R_,L_=c-d*.10-u*.05,c+d*.34-u*.02
                else: R_=s0-d*.34+u*.36+z*.10; L_=s0+d*.62+Q((0,.25,0)); gra.location=R_+u*.10; gra.rotation_quaternion=Q((0,0,1)).to_track_quat('Z','Y'); toon(gn)
                doel['R'].location=R_; doel['L'].location=L_
                for c in ik.values(): c.influence=1
                bpy.context.view_layer.update(); foto(naamf,-1.532,1.532,-.01,2.7134,94,28)
            H=[math.radians(-80+i*16.5) for i in range(11)]
            for j,kind in enumerate(('baz','sho','gra')):
                for i,a in enumerate(H): schiet(f'mik_{naam}_{j*11+i:02d}',kind,a)
            toon(None); s0=begin(66); doel['R'].location=s0+Q((.46,-.02,-.16)); doel['L'].location=s0+Q((.46,.14,-.16))
            for c in ik.values(): c.influence=1
            foto(f'mik_{naam}_33',-1.532,1.532,-.01,2.7134,94,28)
            for c in ik.values(): c.influence=0
            houding('SitDown',.62); neer(62); k=arm.matrix_world@arm.pose.bones['Head'].head; doel['R'].location=k+Q((.10,-.30,.22)); doel['L'].location=k+Q((.10,.30,.22))
            for c in ik.values(): c.influence=1
            foto(f'mik_{naam}_34',-1.532,1.532,-.01,2.7134,94,28); arm.animation_data.action=None
        schoon()
        for a in list(bpy.data.actions): bpy.data.actions.remove(a)
print('GROEP KLAAR',G)

if G=='pak': # pakketje uit de lucht (kist of verbandkoffer aan een parachute) en de planken van de brug
    S.view_settings.exposure=.35
    for naam,rz,px in (('kist',18,170),('ehbo',0,170),('parachute',0,300)):
        n=zet(SPUL+naam+'.glb',h=1,rz=rz)[1]; a,b=grenzen(n); m=max(b.x-a.x,b.z-a.z); foto('w_'+naam,a.x-m*.03,b.x+m*.03,a.z-m*.03,b.z+m*.03,px/m,48); schoon()
    hout=tex('weathered_planks',.5,(1.05,.80,.55))
    doos(0,1.1,0,.6,0,.40,hout,.04); foto('brug',0,1.1,0,.40,170); schoon()
