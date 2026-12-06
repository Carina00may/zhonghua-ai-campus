"""Set the principal campus overview to the requested 45-degree elevation."""
import bpy,math
from mathutils import Vector
def set_angle():
    ob=bpy.data.objects['04 01_校园东南鸟瞰'];v=ob.matrix_world.to_quaternion()@Vector((0,0,-1))
    center=ob.location+v*(-ob.location.z/v.z);axis=Vector((v.x,v.y,0)).normalized()
    direction=axis*math.cos(math.pi/4)+Vector((0,0,-math.sin(math.pi/4)))
    ob.location=center-direction*max(400.,(ob.location-center).length)
    ob.rotation_euler=direction.to_track_quat('-Z','Y').to_euler();ob['elevation_degrees']=45.
if __name__=='__main__':
    set_angle();bpy.context.scene.frame_set(1);bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
