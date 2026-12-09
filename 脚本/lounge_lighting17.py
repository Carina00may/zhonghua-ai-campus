"""Install downward LED strips at their modeled positions in the lounge ceiling."""
import bpy
from mathutils import Matrix

def install():
    name = '17 休闲厅灯槽配光'
    collection = bpy.data.collections.get(name)
    if not collection:
        collection = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(collection)
    basis = bpy.data.objects['L3_球场木地板'].matrix_world
    for row, y in enumerate((6.65,14.30,23.28,32.16)):
        for bay in range(6):
            label = f'17 灯带 {row+1}-{bay+1}'
            ob = collection.objects.get(label)
            if not ob:
                lamp = bpy.data.lights.new(label, 'AREA')
                ob = bpy.data.objects.new(label, lamp)
                collection.objects.link(ob)
            lamp = ob.data
            lamp.shape = 'RECTANGLE'
            lamp.size, lamp.size_y = 9.72, .09
            lamp.color = (1, .947, .864)
            lamp.energy = 155
            ob.matrix_world = basis @ Matrix.Translation((17.12 + 9.86 * bay, y, 3.55))
