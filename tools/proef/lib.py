import bpy,math,os
from mathutils import Vector,Matrix
P='/root/data/burenruzie-bron/proef/'
def leeg():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def laad(pad):
    voor=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=pad); n=[o for o in bpy.data.objects if o not in voor]
    for o in list(n):
        if o.type in('CAMERA','LIGHT'): n.remove(o); bpy.data.objects.remove(o)
    return n
def grenzen(objs):
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); a=Vector((1e9,)*3); b=Vector((-1e9,)*3)
    for o in objs:
        if o.type!='MESH': continue
        e=o.evaluated_get(dg)
        for c in e.bound_box:
            w=e.matrix_world@Vector(c)
            for i in range(3): a[i]=min(a[i],w[i]); b[i]=max(b[i],w[i])
    return a,b
def zet(pad,x=0,y=0,z=0,h=None,w=None,rz=0,naam=None,schaal=None):
    """onderkant-midden op (x,y,z); h of w in meters; rz in graden"""
    n=laad(pad); r=bpy.data.objects.new(naam or os.path.basename(pad),None); bpy.context.scene.collection.objects.link(r)
    for o in n:
        if o.parent is None: o.parent=r
    r.rotation_euler=(0,0,math.radians(rz)); a,b=grenzen(n)
    s=schaal or (h/(b.z-a.z) if h else w/(b.x-a.x) if w else 1); r.scale=(s,)*3; a,b=grenzen(n)
    r.location=(x-(a.x+b.x)/2,y-(a.y+b.y)/2,z-a.z); bpy.context.view_layer.update(); return r,n
def ph(i,**k): return zet(f'{P}m/{i}/{i}.gltf',naam=i,**k)
