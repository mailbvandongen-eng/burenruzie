# Bouwdoos kleistijl: alles van hetzelfde materiaal, ronde vormen, geen zwarte randen
import bpy,bmesh,math,random,sys,os
from mathutils import Vector,Matrix,Euler
R0='/root/data/burenruzie-bron/me/'
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; C=S.collection; random.seed(11)
G=[None] # huidige ouder
def zet(o,m=None,glad=True):
    if o.name not in C.objects: C.objects.link(o)
    if m: o.data.materials.append(m)
    if glad and hasattr(o.data,'polygons'):
        for p in o.data.polygons: p.use_smooth=True
    if G[0]: o.parent=G[0]
    return o
_m={}
def klei(kl,ruw=.62,licht=0,bobbel=1,alfa=1,metaal=0,sss=.12):
    if kl[0]>225 and 150<kl[1]<205 and 110<kl[2]<180: bobbel*=.8
    k=(kl,ruw,licht,bobbel,alfa,metaal)
    if k in _m: return _m[k]
    m=bpy.data.materials.new('k'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']; rgb=tuple(((c/255)/12.92 if c/255<=.04045 else ((c/255+.055)/1.055)**2.4) for c in kl)
    b.inputs['Base Color'].default_value=(*rgb,1); b.inputs['Roughness'].default_value=ruw; b.inputs['Metallic'].default_value=metaal
    if licht: b.inputs['Emission Color'].default_value=(*rgb,1); b.inputs['Emission Strength'].default_value=licht
    if alfa<1: b.inputs['Alpha'].default_value=alfa
    if not licht and alfa==1 and not metaal: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.05,.03,.02)
    if bobbel:
        tc=n.new('ShaderNodeTexCoord'); a=n.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value=11; a.inputs['Detail'].default_value=3; l.new(tc.outputs['Object'],a.inputs['Vector'])
        d=n.new('ShaderNodeBump'); d.inputs['Strength'].default_value=min(1,.55*bobbel); d.inputs['Distance'].default_value=.035; l.new(a.outputs['Fac'],d.inputs['Height']); l.new(d.outputs[0],b.inputs['Normal'])
        hs=n.new('ShaderNodeHueSaturation'); hs.inputs['Color'].default_value=(*rgb,1); mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.86; mr.inputs['To Max'].default_value=1.14; l.new(a.outputs['Fac'],mr.inputs[0]); l.new(mr.outputs[0],hs.inputs['Value']); l.new(hs.outputs[0],b.inputs['Base Color'])
    _m[k]=m; return m
def streep(a,b,schaal=9,ax='X'):
    k=('s',a,b,schaal,ax)
    if k in _m: return _m[k]
    m=klei(a).copy(); n=m.node_tree.nodes; l=m.node_tree.links; p=n['Principled BSDF']; tc=n.new('ShaderNodeTexCoord'); w=n.new('ShaderNodeTexWave'); w.bands_direction=ax; w.inputs['Scale'].default_value=schaal; w.inputs['Distortion'].default_value=.6; l.new(tc.outputs['Object'],w.inputs['Vector'])
    r=n.new('ShaderNodeValToRGB'); r.color_ramp.interpolation='CONSTANT'; f=lambda c:(*[((v/255+.055)/1.055)**2.4 for v in c],1); r.color_ramp.elements[0].color=f(a); r.color_ramp.elements[1].color=f(b); r.color_ramp.elements[1].position=.55; l.new(w.outputs['Fac'],r.inputs[0]); l.new(r.outputs[0],p.inputs['Base Color']); _m[k]=m; return m
def plaat(pad,ruw=.6,licht=0,alfa=True):
    k=('p',pad,licht)
    if k in _m: return _m[k]
    m=bpy.data.materials.new('p'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']; i=n.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(pad); l.new(i.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=ruw
    if alfa: l.new(i.outputs[1],b.inputs['Alpha'])
    if licht: l.new(i.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=licht
    _m[k]=m; return m
def bol(p,s,m,rot=(0,0,0),seg=40,knip=None):
    if isinstance(s,(int,float)): s=(s,)*3
    me=bpy.data.meshes.new('b'); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=1)
    if knip is not None: bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,knip),plane_no=(0,0,-1),clear_outer=True)
    bmesh.ops.scale(bm,vec=s,verts=bm.verts) # maat in het model zelf: duimafdrukken overal even groot
    bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('b',me); o.location=p; o.rotation_euler=[math.radians(a) for a in rot]; return zet(o,m)
def slang(ps,r,m,gesloten=False,glad=True,vz=6):
    c=bpy.data.curves.new('s','CURVE'); c.dimensions='3D'; c.bevel_depth=1; c.bevel_resolution=vz; c.use_fill_caps=True; c.resolution_u=10; rs=r if isinstance(r,(list,tuple)) else [r]*len(ps)
    sp=c.splines.new('BEZIER' if glad and len(ps)>2 else 'POLY'); pp=sp.bezier_points if sp.type=='BEZIER' else sp.points; pp.add(len(ps)-1)
    for q,p,rr in zip(pp,ps,rs):
        if sp.type=='BEZIER': q.co=p; q.handle_left_type=q.handle_right_type='AUTO'
        else: q.co=(*p,1)
        q.radius=rr
    sp.use_cyclic_u=gesloten; o=bpy.data.objects.new('s',c); zet(o,m,False)
    if not gesloten:
        for p,rr in ((ps[0],rs[0]),(ps[-1],rs[-1])):
            if rr>.012: bol(p,rr*.995,m,seg=20)
    return o
def draai(prof,m,p=(0,0,0),sy=1,rot=(0,0,0),seg=48,sx=1): # profiel (r,z) rond de as
    me=bpy.data.meshes.new('d'); v=[];f=[]
    for r,z in prof:
        for i in range(seg): a=i/seg*2*math.pi; v.append((r*math.cos(a)*sx,r*math.sin(a)*sy,z))
    for j in range(len(prof)-1):
        for i in range(seg): f.append((j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i))
    f.append(tuple(range(seg))[::-1]); f.append(tuple((len(prof)-1)*seg+i for i in range(seg))); me.from_pydata(v,[],f); o=bpy.data.objects.new('d',me); o.location=p; o.rotation_euler=[math.radians(a) for a in rot]; zet(o,m); b=o.modifiers.new('b','BEVEL'); b.width=.012; b.segments=3; b.limit_method='ANGLE'; b.angle_limit=.9; return o
def blok(p,s,m,rand=.04,rot=(0,0,0),seg=4):
    me=bpy.data.meshes.new('k'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=s,verts=bm.verts); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('k',me); o.location=p; o.rotation_euler=[math.radians(a) for a in rot]; zet(o,m)
    if rand: b=o.modifiers.new('b','BEVEL'); b.width=min(rand,min(s)*.49); b.segments=seg; w=o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
def cil(a,b,r,m,rand=.012,r2=None):
    a,b=Vector(a),Vector(b); L=(b-a).length; r2=r if r2 is None else r2; o=draai([(r-rand,0),(r,rand),(r2,L-rand),(r2-rand,L)],m,a,seg=32); o.rotation_mode='QUATERNION'; o.rotation_quaternion=(b-a).to_track_quat('Z','Y'); return o
def vel(p,b,h,m,rot=(90,0,0)): # vlak met plaatje
    me=bpy.data.meshes.new('v'); me.from_pydata([(-b/2,-h/2,0),(b/2,-h/2,0),(b/2,h/2,0),(-b/2,h/2,0)],[],[(0,1,2,3)]); u=me.uv_layers.new(); [setattr(u.data[i],'uv',q) for i,q in enumerate(((0,0),(1,0),(1,1),(0,1)))]; o=bpy.data.objects.new('v',me); o.location=p; o.rotation_euler=[math.radians(a) for a in rot]; return zet(o,m,False)
class ouder:
    def __init__(s,p=(0,0,0),rz=0,sch=1,rot=None): e=bpy.data.objects.new('o',None); C.objects.link(e); e.location=p; e.rotation_euler=[math.radians(a) for a in (rot or (0,0,rz))]; e.scale=(sch,)*3; s.e=e
    def __enter__(s): s.oud=G[0]; s.e.parent=G[0]; G[0]=s.e; return s.e
    def __exit__(s,*a): G[0]=s.oud
HUID=(238,178,146); WIT=(245,240,228); ZW=(28,26,34)
def hand(p,kl=HUID,r=.075): bol(p,(r,r*.9,r),klei(kl)); return p
def arm(sch,elb,ha,m,r=.085,kl=HUID,mouw=.8):
    s,e,h=map(Vector,(sch,elb,ha)); q=e.lerp(h,mouw); slang([s,e,q],[r*1.15,r,r*1.12],m); slang([q,h],[r*.62,r*.6],klei(kl)); hand(h,kl,r*.98)
    d=(h-e).normalized()
    for i in(-1,0,1): bol(h+d*.05+Vector((i*.035,0,-.03)),r*.42,klei(kl),seg=16)
def gezicht(z,kl=HUID,kijk=(0,0),boos=.0,mond='open',neus=.085,ogen=.088,breed=1,wenk=(60,40,35),lid=.35,hx=0):
    h=klei(kl); bol((hx,0,z),(.285*breed,.27,.30),h); bol((hx,-.01,z-.13),(.27*breed,.25,.2),h)
    for s in(-1,1): bol((hx+s*.28*breed,.03,z-.02),(.05,.07,.085),h)
    bol((hx,-.31,z-.03),(neus*1.05,neus,neus*.95),klei(tuple(min(255,int(c*f)) for c,f in zip(kl,(1.04,.86,.84)))))
    for s in(-1,1):
        o=(hx+s*.088,-.225,z+.085); bol(o,ogen,klei(WIT,.25,bobbel=0)); k=Vector((kijk[0]*.5,-1,kijk[1]*.5)).normalized(); bol(Vector(o)+k*ogen*.74,ogen*.42,klei(ZW,.15,bobbel=0),seg=20)
        bol(o,ogen*1.13,h,rot=(-18,s*boos*28,0),knip=lid)
        slang([(hx+s*.02,-.315,z+.19-boos*.035),(hx+s*.09,-.325,z+.215+(1-abs(boos))*.02),(hx+s*.175,-.27,z+.19+boos*.045)],[.024,.03,.018],klei(wenk))
    if mond=='open':
        bol((hx,-.235,z-.165),(.125,.06,.075),klei((92,22,28),.5,bobbel=0)); bol((hx,-.262,z-.195),(.07,.04,.03),klei((226,98,98))); blok((hx,-.275,z-.118),(.17,.035,.04),klei(WIT,.3,bobbel=0),.015)
    if mond=='grijns':
        blok((hx,-.262,z-.16),(.2,.05,.06),klei(WIT,.3,bobbel=0),.024); slang([(hx-.13,-.24,z-.12),(hx-.08,-.285,z-.19),(hx+.08,-.285,z-.19),(hx+.13,-.24,z-.12)],.016,klei((196,120,100)))
        for i in(-.05,0,.05): blok((hx+i,-.291,z-.16),(.006,.01,.055),klei((180,170,160)),0)
    if mond=='bang': slang([(hx-.09,-.265,z-.17),(hx-.045,-.28,z-.145),(hx,-.285,z-.175),(hx+.045,-.28,z-.145),(hx+.09,-.265,z-.17)],.017,klei((120,40,40)))
def been(x,kl,voet,vk,z=.42,wijd=.0,y=0): slang([(x*.8,0,z),(x+wijd*.5,y*.5,z*.55),(x+wijd,y,.09)],[.085,.07,.06],klei(kl)); bol((x+wijd,y-.08,.065),(.09,.165,.075),klei(vk))
def render(naam,b,h,sp,cam):
    r=S.render; r.engine='CYCLES'; S.cycles.samples=sp; S.cycles.use_denoising=True; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.max_bounces=6; S.cycles.transparent_max_bounces=16; S.cycles.caustics_reflective=S.cycles.caustics_refractive=False
    r.resolution_x,r.resolution_y,r.resolution_percentage=b,h,100; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Punchy'; S.camera=cam; r.filepath=R0+'uit/'+naam+'.png'; bpy.ops.render.render(write_still=True)
def camera(p,naar,lens):
    d=bpy.data.cameras.new('c'); d.lens=lens; d.clip_end=500; o=bpy.data.objects.new('c',d); C.objects.link(o); o.location=p; o.rotation_euler=(Vector(naar)-Vector(p)).to_track_quat('-Z','Y').to_euler(); return o
def zon(kl,st,rot,hoek=.05): d=bpy.data.lights.new('z','SUN'); d.color=kl; d.energy=st; d.angle=hoek; o=bpy.data.objects.new('z',d); o.rotation_euler=[math.radians(v) for v in rot]; C.objects.link(o); return o
def lamp(p,st,kl=(1,.75,.45),r=.2): d=bpy.data.lights.new('p','POINT'); d.energy=st; d.color=kl; d.shadow_soft_size=r; o=bpy.data.objects.new('p',d); o.location=p; C.objects.link(o); return o
def wereld(kl,st): w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(*kl,1); b.inputs[1].default_value=st
