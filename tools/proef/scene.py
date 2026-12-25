import sys; sys.path.insert(0,'/root/data/burenruzie-bron/proef')
from lib import *; import random,bmesh
from mathutils import noise
random.seed(7); leeg(); S=bpy.context.scene; C=S.collection; PP='/root/data/burenruzie-bron/pp/'
PROEF='--snel' in sys.argv
# ---------- materialen ----------
_m={}
def tex(t,s=1.0,tint=None,ruw=None,bump=1.0,key='',sat=1.0,val=1.0):
    k=(t,s,tint,ruw,bump,sat,val)
    if k in _m: return _m[k]
    m=bpy.data.materials.new(t); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']
    tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(s,s,s); l.new(tc.outputs['Object'],mp.inputs[0])
    def im(f,data):
        i=n.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(f'{P}t/{t}/{f}.jpg',check_existing=True); i.projection='BOX'; i.projection_blend=.15
        if data: i.image.colorspace_settings.name='Non-Color'
        l.new(mp.outputs[0],i.inputs[0]); return i
    c=im('kleur',False).outputs[0]
    h=n.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat; h.inputs['Value'].default_value=val; l.new(c,h.inputs['Color']); c=h.outputs[0]
    if tint:
        x=n.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; x.inputs[7].default_value=(*tint,1); l.new(c,x.inputs[6]); c=x.outputs[2]
    l.new(c,b.inputs['Base Color'])
    if ruw is None and os.path.exists(f'{P}t/{t}/ruw.jpg'): l.new(im('ruw',True).outputs[0],b.inputs['Roughness'])
    else: b.inputs['Roughness'].default_value=ruw or .7
    if os.path.exists(f'{P}t/{t}/hoog.jpg'):
        bu=n.new('ShaderNodeBump'); bu.inputs['Distance'].default_value=.05*bump; bu.inputs['Strength'].default_value=.8; l.new(im('hoog',True).outputs[0],bu.inputs['Height']); l.new(bu.outputs[0],b.inputs['Normal'])
    _m[k]=m; return m
def vlak(naam,kl,ruw=.5,metaal=0,licht=0,alfa=1):
    k=('v',naam)
    if k in _m: return _m[k]
    m=bpy.data.materials.new(naam); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*kl,1); b.inputs['Roughness'].default_value=ruw; b.inputs['Metallic'].default_value=metaal
    if licht: b.inputs['Emission Color'].default_value=(*kl,1); b.inputs['Emission Strength'].default_value=licht
    if alfa<1: b.inputs['Alpha'].default_value=alfa
    _m[k]=m; return m
def doos(x0,x1,y0,y1,z0,z1,m,rand=.012,rot=None,om=None):
    me=bpy.data.meshes.new('d'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=(x1-x0,y1-y0,z1-z0),verts=bm.verts); bmesh.ops.translate(bm,vec=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),verts=bm.verts)
    if rot: bmesh.ops.rotate(bm,cent=om,matrix=Matrix.Rotation(rot,3,'Y'),verts=bm.verts)
    bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('d',me); me.materials.append(m); C.objects.link(o)
    if rand: b=o.modifiers.new('b','BEVEL'); b.width=rand; b.segments=2; b.limit_method='ANGLE'
    return o
def buis(a,b,r,m,vz=20):
    a,b=Vector(a),Vector(b); bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=(b-a).length,location=(a+b)/2,vertices=vz); o=bpy.context.object; o.rotation_mode='QUATERNION'; o.rotation_quaternion=(b-a).to_track_quat('Z','Y'); o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
steen=tex('red_brick_03',.42,val=1.05,sat=1.1); wit=vlak('kozijn',(.86,.85,.8),.35); hout=tex('wood_planks_grey',.7,(1,.72,.48)); beton=tex('concrete_wall_008',.4,(.85,.85,.85)); parket=tex('herringbone_parquet',.5,(1.1,.85,.6),.35)
glas=vlak('glas',(.75,.9,1),.05,0,0,.22); tegel=vlak('tegel',(.9,.93,.92),.2)
def stuc(naam,kl): return tex('beige_wall_001',.35,kl,.9,.4,val=1.45)
# ---------- hoogte van de grond ----------
def H(x):
    if x<-5.6: 
        t=max(0,min(1,(-10.2-x)/2.6)); return -4.3*t*t*(3-2*t)
    if x<5.6: return 0
    t=min(1,(x-5.6)/2); g=1.15*math.exp(-((x-12.5)/4.2)**2)+.1*math.sin(x*1.7); return g*t*t*(3-2*t)
# ---------- grond ----------
def grond():
    xs=[-16+i*.1 for i in range(341)]; me=bpy.data.meshes.new('top'); v=[];f=[]; ys=[-.9,-.75,-.5,-.2,.2,.8,1.6,3,5,8,12,18,30,60,140]
    for x in xs:
        for y in ys: v.append((x,y,H(x)+(.05*noise.noise((x*.9,y*.9,0)) if not -10.3<x<5.7 else 0)-(.10 if y==-.9 else 0)))
    n=len(ys)
    for i in range(len(xs)-1):
        for j in range(n-1): f.append((i*n+j,(i+1)*n+j,(i+1)*n+j+1,i*n+j+1))
    me.from_pydata(v,[],f); o=bpy.data.objects.new('top',me); C.objects.link(o); me.materials.append(tex('leafy_grass',.45,(.95,1.12,.7),val=1.1))
    # voorkant: doorsnede met lagen
    me=bpy.data.meshes.new('voor'); v=[];f=[];d=[]; nz=80
    for x in xs:
        for j in range(nz+1):
            dd=7*(j/nz)**1.25; z=H(x)-dd-.06; y=-.88+.16*noise.fractal((x*.7,z*.9,3),1,2,4)-.1*min(1,dd*2); v.append((x,y,z)); d.append(dd)
    n=nz+1
    for i in range(len(xs)-1):
        for j in range(nz): f.append((i*n+j,i*n+j+1,(i+1)*n+j+1,(i+1)*n+j))
    me.from_pydata(v,[],f); a=me.attributes.new('diep','FLOAT','POINT'); a.data.foreach_set('value',d); o=bpy.data.objects.new('voor',me); C.objects.link(o)
    for p in me.polygons: p.use_smooth=True
    m=tex('brown_mud_rocks_01',.33,None,.95,3).copy(); me.materials.append(m); n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']; bron=b.inputs['Base Color'].links[0].from_socket
    at=n.new('ShaderNodeAttribute'); at.attribute_name='diep'; ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=.8; ns.inputs['Detail'].default_value=5; tc=n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Object'],ns.inputs['Vector'])
    ad=n.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=1.5; l.new(ns.outputs['Fac'],ad.inputs[0]); l.new(at.outputs['Fac'],ad.inputs[2])
    mr=n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.55; mr.inputs['From Max'].default_value=4.1; l.new(ad.outputs[0],mr.inputs[0]); r=n.new('ShaderNodeValToRGB'); l.new(mr.outputs[0],r.inputs[0]); e=r.color_ramp.elements
    e[0].color=(.16,.09,.045,1); e[1].position=1; e[1].color=(.30,.33,.37,1)
    for p,k in ((.10,(.20,.11,.05,1)),(.17,(.82,.50,.24,1)),(.42,(1.0,.70,.36,1)),(.47,(.50,.25,.12,1)),(.68,(.46,.24,.13,1)),(.75,(.27,.31,.36,1))): x=e.new(p); x.color=k
    x=n.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; h=n.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=.35; h.inputs['Value'].default_value=3.2; l.new(bron,h.inputs['Color']); l.new(h.outputs[0],x.inputs[6]); l.new(r.outputs[0],x.inputs[7]); l.new(x.outputs[2],b.inputs['Base Color'])
grond()
def los(i,**k): # losse varianten van een setje, als meshes om te strooien
    n=laad(f'{P}m/{i}/{i}.gltf'); uit=[]
    for o in n:
        if o.type=='MESH' and len(o.data.vertices):
            me=o.data; me.transform(o.matrix_world.to_3x3().to_4x4()); v=[p.co for p in me.vertices]; zl=min(p.z for p in v); zh=max(p.z for p in v); mx=sum(p.x for p in v)/len(v); my=sum(p.y for p in v)/len(v); me.transform(Matrix.Scale(1/max(.001,zh-zl),4)@Matrix.Translation((-mx,-my,-zl))); uit.append(me) # hoogte 1
    for o in n: C.objects.unlink(o) if o.name in C.objects else None
    return uit
def strooi(ms,x,y,z,s): o=bpy.data.objects.new('g',random.choice(ms)); o.location=(x,y,z); o.scale=(s*random.uniform(.8,1.25),)*3; o.rotation_euler=(random.uniform(-.12,.12),random.uniform(-.12,.12),random.uniform(0,6.3)); C.objects.link(o)
gras=los('grass_medium_01'); gras2=los('grass_medium_02')
for me in gras+gras2:
    for m in me.materials:
        if m.get('fris'): continue
        m['fris']=1; nn=m.node_tree.nodes; b=nn.get('Principled BSDF'); k=b.inputs['Base Color'].links[0]; bron=k.from_socket; h=nn.new('ShaderNodeHueSaturation'); h.inputs['Hue'].default_value=.515; h.inputs['Saturation'].default_value=1.25; h.inputs['Value'].default_value=2.3; m.node_tree.links.new(bron,h.inputs['Color']); m.node_tree.links.new(h.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.6
bloem=los('dandelion_01')+los('flower_gazania')+los('celandine_01'); stenen=los('namaqualand_stones_01'); rotsen=los('rock_moss_set_01'); struik=los('shrub_03')+los('shrub_01')
def groen(x): return (x<-10.1 and H(x)>-3.4) or x>5.65
N=9000 if not PROEF else 6000
for i in range(N):
    x=random.uniform(-12.6,17); 
    if groen(x): y=-.95+random.random()**2.2*7; strooi(gras if random.random()<.93 else gras2,x,y,H(x)-.02,random.uniform(.24,.46))
for i in range(1500):
    x=random.uniform(5.7,17); strooi(gras,x,random.uniform(-1.02,-.8),H(x)-.05,random.uniform(.30,.56))
for i in range(130):
    x=random.uniform(6,16.5); strooi(bloem,x,random.uniform(-.9,3),H(x),.26)
for i in range(70): 
    x=random.uniform(-10,16.5); dd=random.uniform(.7,5); strooi(stenen,x,-1.0,H(x)-dd,random.uniform(.12,.32))
for x,dd,s in ((-7.5,2.6,.5),(-1.8,3.0,.75),(2.6,2.3,.42),(9.8,3.0,.8),(13.6,2.1,.5)): strooi(rotsen,x,-.75,H(x)-dd,s)
# leidingen en verborgen spullen in de grond
grijs=vlak('pvc',(.33,.34,.35),.4); buis((-9.6,-1.0,-1.55),(4.2,-1.0,-1.55),.13,grijs); buis((4.2,-1.0,-1.55),(4.2,-1.0,-.25),.13,grijs); buis((4.2,-1.0,-1.7),(4.2,-1.0,-1.38),.17,grijs)
for x in (-6.5,-2.2,1.6): buis((x-.12,-1.0,-1.55),(x+.12,-1.0,-1.55),.165,grijs)
koper=vlak('koper',(.8,.38,.2),.3,1); buis((-4.2,-1.02,-2.2),(3,-1.02,-2.2),.035,koper)
ph('old_tyre',x=7.4,y=-1.0,z=-2.05,h=.75); ph('rusted_wheel_rim_01',x=11.6,y=-1.05,z=-1.6,h=.5); 
r,_=ph('root_cluster_01',x=14.6,y=-.8,z=-1.2,w=3.0)
# ---------- huis ----------
D=3.9; V=-.55 # achter en voor
def gevel(x0,x1,stukken):
    for z0,z1,s in stukken:
        if s=='m': doos(x0,x1,V,D,z0,z1,steen,.008)
        else:
            for a,b in ((z0,z0+.09),(z1-.09,z1)): doos(x0-.04,x1+.04,V-.03,D,a,b,wit)
            doos(x0+.13,x1-.13,V,D,z0+.09,z1-.09,glas,0)
            doos(x0+.05,x1-.05,V-.04,V+.06,z0+.05,z1-.05,wit) if s=='d' else None
doos(-5.55,5.55,V-.25,D+.2,-.75,-.02,beton,.03)
gevel(-5.35,-5,[(0,2.3,'r'),(2.3,4.05,'m'),(4.05,5.5,'r'),(5.5,6.45,'m')]); gevel(5,5.35,[(0,2.3,'r'),(2.3,4.05,'m'),(4.05,5.5,'r'),(5.5,6.45,'m')])
deur=vlak('deur',(.03,.16,.11),.35)
for z,m in ((3.02,parket),(6.2,hout)):
    doos(-5.35,5.35,V-.02,D,z,z+.1,m,.005); doos(-5.35,5.35,V+.02,D,z-.2,z,tex('weathered_planks',.6,(1.0,.75,.5)),.005)
    for i in range(18): x=-4.9+i*.576; doos(x,x+.13,V-.01,V+.2,z-.2,z,tex('wood_planks_grey',.9,(.8,.5,.3)),.01)
doos(-5,5,V-.02,D,-.02,.03,parket,0)
kamers=((-5,-.1,0,2.82,stuc('w',(1.0,.80,.56))),(.1,5,0,2.82,tegel),(-5,-.1,3.12,6.0,stuc('s',(.62,.74,.86))),(.1,5,3.12,6.0,stuc('k',(.80,.90,.72))))
for x0,x1,z0,z1,m in kamers:
    doos(x0,x1,D-.05,D+.2,z0,z1,m,0); doos(x0,x1,D-.09,D-.05,z0,z0+.16,wit); doos(x0,x1,D-.09,D-.05,z1-.08,z1,wit)
# tegelwand keuken
for i in range(16):
    for j in range(5): doos(.12+i*.305,.12+i*.305+.293,D-.07,D-.045,.95+j*.3,.95+j*.3+.288,vlak('tg%d'%((i*3+j*5)%4),((.80,.90,.90),(.72,.86,.88),(.86,.92,.90),(.55,.76,.80))[(i*3+j*5)%4],.12),.006)
# tussenmuur met deuropening (doorsnede)
for z0,z1 in ((2.2,2.82),(5.3,6.0)): doos(-.1,.1,V,D,z0,z1,stuc('t',(.95,.93,.88)),.004); doos(-.14,.14,V-.02,D,z0-.07,z0,wit)
for z in (0,3.12): doos(-.1,.1,2.2,D,z,z+2.2,stuc('t',(.95,.93,.88)),0); doos(-.14,.14,2.12,2.2,z,z+2.2,wit)
# ramen in de achterwand met gordijnen
lucht=vlak('buiten',(.50,.74,1.0),1,0,1.25); 
def raam(x,z,b,h,gord):
    doos(x-b/2,x+b/2,D-.12,D-.06,z,z+h,lucht,0)
    for a in (-b/2,0,b/2): doos(x+a-.045,x+a+.045,D-.2,D-.06,z,z+h,wit)
    for a in (0,h*.68,h): doos(x-b/2-.04,x+b/2+.04,D-.2,D-.06,z+a-.045,z+a+.045,wit)
    doos(x-b/2-.15,x+b/2+.15,D-.32,D-.05,z-.1,z-.04,wit); m=vlak('g%s'%(gord,),gord,.9); buis((x-b/2-.35,D-.25,z+h+.14),(x+b/2+.35,D-.25,z+h+.14),.025,vlak('roe',(.5,.35,.15),.3,1))
    for k in (-1,1):
        for i in range(7): xx=x+k*(b/2+.28-i*.075); buis((xx,D-.24+.03*(i%2),z-.35),(xx,D-.24+.03*(i%2),z+h+.12),.052,m,10)
raam(-3.1,.95,1.5,1.35,(.62,.13,.10)); raam(-2.5,4.0,1.5,1.3,(.16,.26,.55)); raam(2.6,4.0,1.6,1.3,(.75,.52,.14)); raam(3.2,1.12,1.0,1.15,(.85,.82,.72))
# trap naar boven, in de keuken langs de achterwand
for i in range(12): doos(.32+i*.18,.32+i*.18+.3,1.7,2.7,2.80-i*.245,2.87-i*.245,hout,.01)
for y in (1.68,2.72):
    a,b=(.4,2.95),(2.5,0); L=math.hypot(b[0]-a[0],b[1]-a[1]); doos(1.45-L/2,1.45+L/2,y-.03,y+.03,1.36,1.52,hout,.01,rot=math.atan2(a[1]-b[1],b[0]-a[0]),om=(1.45,y,1.52))
# dak: spanten, beschot en echte rijen pannen die je van opzij ziet
nok=(0,10.35); voet=6.12; bx=6.0; hk=math.atan2(nok[1]-voet,bx); Lg=math.hypot(bx,nok[1]-voet)
pan=vlak('pan',(.50,.13,.055),.55); pan2=vlak('pan2',(.60,.19,.08),.6); pan3=vlak('pan3',(.40,.10,.05),.6)
pt=tex('clay_roof_tiles_02',.5,(1.1,.8,.65))
for k in (-1,1):
    cx,cz=k*bx/2,(nok[1]+voet)/2; rot=k*hk
    doos(cx-Lg/2,cx+Lg/2,V-.05,D+.3,cz-.11,cz+.05,tex('weathered_planks',.6,(1,.72,.45)),.01,rot=rot,om=(cx,0,cz))
    doos(cx-Lg/2,cx+Lg/2,V-.22,V-.08,cz-.22,cz+.06,wit,.015,rot=rot,om=(cx,0,cz)) # windveer
    n=21
    for i in range(n):
        t=(i+.5)/n; px=k*bx*(1-t); pz=voet+(nok[1]-voet)*t; nx,nz=k*math.sin(hk),math.cos(hk)
        for r in range(15):
            y=V-.2+r*.31; x0,z0=px+nx*.13,pz+nz*.13; o=doos(x0-.2,x0+.2,y,y+.29,z0-.025,z0+.03,random.choice((pan,pan,pan2,pan3)),.02,rot=rot-k*.09,om=(x0,0,z0))
for r in range(11): buis((0,V-.22+r*.42,nok[1]+.17),(0,V-.22+r*.42+.4,nok[1]+.17),.17-.01*(r%2),pan2,16)
goot=vlak('zink',(.42,.45,.47),.35,1)
for k in (-1,1): buis((k*(bx+.08),V-.3,voet+.02),(k*(bx+.08),D+.3,voet+.02),.12,goot); buis((k*5.55,V-.12,voet-.1),(k*5.55,V-.12,.1),.055,goot); buis((k*(bx+.08),V-.12,voet),(k*5.55,V-.12,voet-.35),.055,goot)
# zoldergevel achter
me=bpy.data.meshes.new('gv'); me.from_pydata([(-5.4,D,6.2),(5.4,D,6.2),(0,D,10.2)],[],[(0,1,2)]); o=bpy.data.objects.new('gv',me); me.materials.append(tex('weathered_planks',.45,(1.15,.85,.58))); C.objects.link(o)
for x in (-3.2,-1.1,1.1,3.2): zz=voet+(nok[1]-voet)*(1-abs(x)/bx)-.2; doos(x-.07,x+.07,D-.25,D-.05,6.3,zz,hout,.01)
doos(-2.4,2.4,V+.3,V+.45,8.55,8.72,hout,.01)
# schoorsteen
doos(2.2,3.0,1.0,1.9,7.7,11.0,steen,.01); doos(2.12,3.08,.92,1.98,10.95,11.1,beton,.02); buis((2.6,1.45,11.1),(2.6,1.45,11.45),.16,vlak('pot',(.55,.2,.1),.7))
r,_=zet(PP+'schotel.glb',x=-3.55,y=.2,z=8.0,h=1.15,rz=-25); 
for i in range(3): # zonnepanelen op het rechterdak, iets opgetild
    t=.18+i*.0; 
# ---------- inrichting ----------
ph('sofa_03',x=-3.0,y=2.7,z=.03,w=2.55); ph('coffee_table_round_01',x=-2.6,y=.9,z=.03,w=1.15); ph('potted_plant_04',x=-2.6,y=.9,z=.53,h=.3); ph('modern_ceiling_lamp_01',x=-2.6,y=1.5,z=1.98,h=.84)
ph('modern_wooden_cabinet',x=-1.0,y=3.2,z=.03,w=1.5); zw=vlak('tv',(.01,.01,.012),.15); doos(-1.65,-.35,3.12,3.18,.62,1.4,zw,.01); doos(-1.60,-.40,3.10,3.12,.66,1.36,vlak('scherm',(.12,.42,.75),.2,0,1.6),0)
ph('potted_plant_01',x=-4.6,y=1.6,z=.03,h=1.35); ph('fancy_picture_frame_01',x=-1.05,y=3.78,z=1.62,h=.75); ph('wall_clock',x=-4.35,y=3.8,z=1.75,h=.4); doos(-4.2,-1.3,.2,2.9,.03,.045,vlak('kleed',(.36,.07,.06),1),.005); doos(-4.05,-1.45,.35,2.75,.045,.05,vlak('kleed2',(.62,.42,.22),1),0)
ph('electric_stove',x=4.5,y=3.25,z=.03,h=.92); ph('painted_wooden_cabinet',x=3.55,y=3.3,z=.03,h=.92); ph('vintage_microwave',x=3.55,y=3.3,z=.95,h=.34); ph('dining_chair_02',x=3.1,y=.9,z=.03,h=1.0,rz=95); ph('round_wooden_table_01',x=4.05,y=.95,z=.03,h=.78); ph('potted_plant_02',x=4.05,y=.95,z=.81,h=.42); ph('hanging_picture_frame_01',x=.9,y=3.78,z=4.6,h=.7)
ph('vintage_day_bed',x=-3.7,y=2.5,z=3.12,w=2.1); ph('ClassicNightstand_01',x=-1.35,y=3.3,z=3.12,h=.7); ph('desk_lamp_arm_01',x=-1.35,y=3.2,z=3.82,h=.6); ph('ornate_mirror_01',x=-1.0,y=3.78,z=4.55,h=.95); ph('fancy_picture_frame_02',x=-4.35,y=3.8,z=4.75,h=.75); doos(-4.3,-1.0,.3,2.2,3.12,3.135,vlak('kleed3',(.10,.16,.30),1),0)
ph('metal_office_desk',x=2.7,y=2.7,z=3.12,w=1.75); ph('classic_laptop',x=2.6,y=2.6,z=3.82,h=.42); ph('modern_arm_chair_01',x=2.5,y=1.2,z=3.12,h=.98,rz=200); ph('potted_plant_02',x=4.45,y=2.4,z=3.12,h=1.0); ph('wooden_bookshelf_worn',x=4.35,y=3.45,z=3.12,h=1.9)
for z in range(5):
    x=3.83
    while x<4.85: b=random.uniform(.03,.07); doos(x,x+b,3.3,3.5,3.2+z*.36,3.2+z*.36+random.uniform(.2,.29),vlak('boek%d'%(len(_m)%9),random.choice(((.5,.08,.06),(.08,.2,.4),(.1,.32,.16),(.7,.5,.12),(.75,.7,.6))),.7),.004); x+=b+.006
for x,z,s,r in ((-1.9,6.3,.62,8),(-1.15,6.3,.55,-12),(-1.55,6.88,.5,20),(-2.7,6.3,.5,30)): ph('cardboard_box_01',x=x,y=1.6,z=z,h=s,rz=r)
ph('vintage_suitcase',x=.8,y=1.5,z=6.3,h=.5); ph('old_tyre',x=2.0,y=2.4,z=6.3,h=.7); ph('wooden_ladder',x=3.4,y=2.6,z=6.3,h=1.0)
# ---------- straat (links) en tuin (rechts) ----------
doos(-10.25,-5.55,-.95,5,-.16,.06,tex('cobblestone_floor_08',.5,(1.1,1.05,1.0),.9,.4,val=2.6),.02); doos(-10.42,-10.2,-1.0,5,-.22,.05,beton,.03)
r,_=zet(PP+'auto.glb',x=-7.75,y=1.6,z=0,w=1.72,rz=0); s=r.scale[0]; bpy.data.objects.remove(r,do_unlink=True) if False else None
r.rotation_euler=(0,0,math.radians(90)); bpy.context.view_layer.update(); a,b=grenzen(_); r.location.x+=-7.9-(a.x+b.x)/2; r.location.y+=1.5-(a.y+b.y)/2; r.location.z+=.0-a.z
ph('street_lamp_01',x=-9.75,y=4.2,z=0,h=5.4); ph('metal_trash_can',x=-5.95,y=.1,z=0,h=.0+.95)
zet(PP+'trampoline.glb',x=11.6,y=2.9,z=H(11.6)-.05,w=3.1); zet(PP+'bbq.glb',x=6.75,y=1.1,z=H(6.75),h=1.25); ph('propane_tank',x=7.45,y=1.25,z=H(7.45),h=.6); ph('planter_box_01',x=6.35,y=3.1,z=H(6.35),w=1.25)
for i in range(16): strooi(bloem+struik,6.35+random.uniform(-.5,.5),3.0+random.uniform(-.15,.15),H(6.35)+.42,.42)
zet(PP+'kruiwagen.glb',x=13.7,y=1.0,z=H(13.7),h=.85,rz=60); ph('football',x=12.6,y=-.3,z=H(12.6),h=.3)
ph('tree_small_02',x=15.6,y=3.2,z=H(15.6)-.1,h=7.0)
# schutting en heg
pl=tex('weathered_planks',.8,(1.05,.78,.52))
for i in range(66):
    x=5.9+i*.17
    if x<17: doos(x,x+.15,6.4,6.45,H(x)-.1,H(x)+1.85+random.uniform(-.02,.02),pl,.006)
for x in (5.9,8,10.1,12.2,14.3,16.4): doos(x-.07,x+.07,6.3,6.4,H(x)-.1,H(x)+2.0,hout)
doos(-70,-10.3,4.9,5.3,-6,-.04,tex('brown_mud_rocks_01',.33,(.75,.6,.45),.95,3),0); doos(-70,70,5,40,-.4,-.03,tex('leafy_grass',.45,(.95,1.12,.7),val=1.1),0); doos(-70,70,10.5,15.5,-.1,.0,tex('concrete_wall_008',.3,(.42,.43,.46)),0); doos(-70,70,15.5,18.9,-.1,.08,tex('cobblestone_floor_08',.5,(1.1,1.0,.95),.9,.4,val=2.2),0)
# ---------- wijk erachter ----------
def rijhuis(x,y,b,m,dak,licht):
    h=5.9; doos(x,x+b,y,y+8,-1,h,m,.02); me=bpy.data.meshes.new('rd'); me.from_pydata([(x-.1,y-.35,h-.15),(x+b+.1,y-.35,h-.15),(x+b+.1,y+4,h+3.6),(x-.1,y+4,h+3.6)],[],[(0,1,2,3)]); o=bpy.data.objects.new('rd',me); me.materials.append(dak); C.objects.link(o)
    doos(x-.1,x+b+.1,y-.5,y-.33,h-.28,h-.1,wit); 
    rk=vlak('licht%d'%licht,((.10,.16,.22),(1.0,.70,.32))[licht],.1,0,(0,.55)[licht])
    for xx,zz,bb,hh in ((x+b*.62,.9,b*.46,1.5),(x+b*.27,3.6,b*.3,1.35),(x+b*.72,3.6,b*.3,1.35)):
        doos(xx-bb/2-.09,xx+bb/2+.09,y-.08,y+.02,zz-.09,zz+hh+.09,wit); doos(xx-bb/2,xx+bb/2,y-.1,y-.02,zz,zz+hh,rk,0); doos(xx-.04,xx+.04,y-.13,y-.05,zz,zz+hh,wit,0)
    doos(x+b*.1,x+b*.1+1.0,y-.08,y,-.2,2.15,vlak('dr%d'%int(x*7%4),((.05,.18,.3),(.35,.05,.04),(.05,.22,.12),(.6,.45,.1))[int(x*7%4)],.4)); doos(x+b*.8,x+b*.8+.7,y+3,y+3.8,h+2,h+4.7,m,.01)
b1=tex('red_brick_03',.42,(.95,.8,.7)); b2=tex('brick_wall_001',.4,(1.05,.9,.75)); d1=tex('clay_roof_tiles_02',.35,(1.05,.8,.65)); d2=tex('grey_roof_tiles',.35,(.75,.8,.9))
x=-31
for i in range(13): 
    if i not in (5,8): rijhuis(x,19+(i%2)*.0,5.2,(b1,b2)[(i//2)%2],(d1,d1,d2)[(i//2)%3],int(i in(1,3,7,8,11)))
    x+=5.35
for x,y,h in ((-16,13,7),(-8.6,15,8.5),(7.2,14.5,7.5),(22.5,14,8.5)): ph('tree_small_02',x=x,y=y,z=-.3,h=h,rz=random.uniform(0,360))
zet(PP+'molen.glb',x=28.5,y=85,z=-2,h=25,rz=14)
# ---------- water ----------
w=vlak('water',(.015,.09,.12),.06); bpy.ops.mesh.primitive_plane_add(size=1,location=(-20,8,-3.35)); o=bpy.context.object; o.scale=(20,18.2,1); o.data.materials.append(w); n=w.node_tree.nodes; ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=60; bu=n.new('ShaderNodeBump'); bu.inputs['Distance'].default_value=.03; w.node_tree.links.new(ns.outputs[0],bu.inputs['Height']); w.node_tree.links.new(bu.outputs[0],n['Principled BSDF'].inputs['Normal'])
doos(-30,-10,-1.15,-1.1,-8,-3.36,vlak('water2',(.02,.12,.16),.08,0,.15),0)
# ---------- gezin ----------
def mens(f,x,y,z,anim,fr,rz,h=1.8,huid=(.80,.50,.34)):
    r,n=zet(P+f'mens/m_{f}.glb',x=x,y=y,z=z,h=h,rz=rz)
    for o in n:
        if o.type=='ARMATURE':
            o.animation_data_create(); 
            for t in list(o.animation_data.nla_tracks): o.animation_data.nla_tracks.remove(t)
            ac=[a for a in bpy.data.actions if a.name.split('.')[0].startswith(anim)]; ac=[a for a in ac if a.name.split('.')[0] in(anim,anim+'_Armature',anim+'_'+o.name.split('.')[0])] or ac; o.animation_data.action=ac[-1]
            e=o.animation_data.action.frame_range; S.frame_set(int(e[0]+(e[1]-e[0])*fr))
            for pb in o.pose.bones: pass
            # houding vastzetten: actie los, pose blijft
            mw={pb.name:pb.matrix_basis.copy() for pb in o.pose.bones}; o.animation_data.action=None
            for pb in o.pose.bones: pb.matrix_basis=mw[pb.name]
        if o.type=='MESH':
            for s in o.material_slots:
                b=s.material.node_tree.nodes.get('Principled BSDF')
                if b:
                    b.inputs['Metallic'].default_value=0; b.inputs['Roughness'].default_value=.65
                    if s.material.name.lower().startswith('skin'): b.inputs['Base Color'].default_value=(*huid,1)
            for p in o.data.polygons: p.use_smooth=True
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); lo=1e9
    for o in n:
        if o.type=='MESH': e=o.evaluated_get(dg); me=e.to_mesh(); lo=min(lo,min((e.matrix_world@v.co).z for v in me.vertices)); e.to_mesh_clear()
    r.location.z+=z-lo; return r,n
print('MAT',[m.name for m in bpy.data.materials if 0])
M=[]
M.append(mens('Casual_Male',8.3,-.35,H(8.3),'Shoot_OneHanded',.35,68,2.15))
M.append(mens('Casual2_Female',10.7,-.3,H(10.7),'Victory',.45,-10,2.05))
M.append(mens('OldClassy_Male',-1.9,-.1,.03,'Idle',.3,30,2.25))
M.append(mens('Casual_Female',1.25,-.1,3.12,'Idle',.6,40,2.0,(.36,.19,.11)))
M[-1][0].location.z-=.50
print('HUID',{s.material.name for r,n in M for o in n if o.type=='MESH' for s in o.material_slots})
# bazooka op de schouder
r,_=zet(PP+'bazooka.glb',w=1.75) if False else (None,None)
n=laad(PP+'bazooka.glb'); r=bpy.data.objects.new('baz',None); C.objects.link(r)
for o in n:
    if o.parent is None: o.parent=r
a,b=grenzen(n); d=b-a; as_=max(range(3),key=lambda i:d[i]); s=2.0/d[as_]; print('BAZ',d,as_)
r.scale=(s,)*3; k=bpy.data.objects.new('bk',None); C.objects.link(k); r.parent=k; mid=(a+b)/2*s; r.location=-mid; k.rotation_mode='XYZ'
k.rotation_euler=(0,-.38,0) if as_==0 else (0,-.38,math.radians(90)); k.location=(8.62,-.98,H(8.3)+1.50)
# ---------- licht ----------
wo=bpy.data.worlds.new('w'); S.world=wo; wo.use_nodes=True; n=wo.node_tree.nodes; l=wo.node_tree.links; e=n.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(P+'kloofendal_48d_partly_cloudy_puresky.hdr'); mp=n.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,0,math.radians(215)); tc=n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Generated'],mp.inputs[0]); l.new(mp.outputs[0],e.inputs[0]); hs=n.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=1.55; l.new(e.outputs[0],hs.inputs['Color']); l.new(hs.outputs[0],n['Background'].inputs[0]); n['Background'].inputs[1].default_value=.9
def zon(kl,st,rot,hoek): d=bpy.data.lights.new('z','SUN'); d.color=kl; d.energy=st; d.angle=hoek; o=bpy.data.objects.new('z',d); o.rotation_euler=[math.radians(v) for v in rot]; C.objects.link(o)
zon((1,.86,.66),4.6,(52,0,-38),.02)
def lamp(x,y,z,st,kl=(1,.72,.42),r=.12): d=bpy.data.lights.new('p','POINT'); d.energy=st; d.color=kl; d.shadow_soft_size=r; o=bpy.data.objects.new('p',d); o.location=(x,y,z); C.objects.link(o)
lamp(-2.6,1.4,1.85,130); lamp(-3.4,.2,2.6,50); lamp(2.6,1.2,2.6,170,(1,.90,.76)); lamp(-1.3,2.4,4.6,70); lamp(-2.9,.8,5.75,110); lamp(2.7,1.0,5.75,150,(1,.86,.66)); lamp(0,.6,9.0,120); lamp(-2.8,1.0,7.6,45); lamp(2.8,1.0,7.6,45); lamp(-9.75,4.1,5,60)
# ---------- camera ----------
c=bpy.data.cameras.new('c'); c.lens=44.5; c.clip_end=600; c.dof.use_dof=True; c.dof.focus_distance=38; c.dof.aperture_fstop=.34; o=bpy.data.objects.new('c',c); o.location=(1.9,-38,5.6); o.rotation_euler=(math.radians(87.6),0,0); C.objects.link(o); S.camera=o
S.render.engine='CYCLES'; S.cycles.samples=24 if PROEF else 90; S.cycles.use_denoising=True; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.max_bounces=6; S.cycles.transparent_max_bounces=16; S.cycles.use_adaptive_sampling=True; S.cycles.adaptive_threshold=.03
S.render.resolution_x=1912; S.render.resolution_y=880; S.render.resolution_percentage=60 if PROEF else 100
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.35
S.render.filepath='/tmp/kies/scene.png'; bpy.ops.wm.save_as_mainfile(filepath=P+'scene.blend',compress=True); bpy.ops.render.render(write_still=True)
