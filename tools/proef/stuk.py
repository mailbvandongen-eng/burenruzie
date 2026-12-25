import bpy,math
from mathutils import Vector
S=bpy.context.scene; k=bpy.data.objects['bk']; k.rotation_mode='QUATERNION'; k.rotation_quaternion=Vector((math.cos(.42),0,math.sin(.42))).to_track_quat('Y','Z'); k.location.z+=.12; k.location.x+=.1
R=S.render; R.use_border=True; R.use_crop_to_border=False; R.film_transparent=False; R.image_settings.color_mode='RGBA'
R.border_min_x,R.border_max_x=1290/1912,1500/1912; R.border_min_y,R.border_max_y=1-650/880,1-470/880; R.filepath='/tmp/kies/stuk.png'; bpy.ops.render.render(write_still=True); bpy.ops.wm.save_mainfile(compress=True)
