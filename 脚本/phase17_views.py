"""Save the Phase17 comparison cameras, or render them from the released Blender scene."""
import argparse
import json
import math
import sys
from pathlib import Path
import bpy
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
collection_name = '17 固定实景对照机位'


def install_cameras():
    scene = bpy.context.scene
    collection = bpy.data.collections.get(collection_name)
    if not collection:
        collection = bpy.data.collections.new(collection_name)
        scene.collection.children.link(collection)
    with (root / '核验/Phase17/机位.json').open() as stream:
        shots = json.load(stream)
    for label, (eye, target, vertical_fov) in shots.items():
        name = '17 对照 · ' + label
        ob = collection.objects.get(name)
        if not ob:
            ob = bpy.data.objects.new(name, bpy.data.cameras.new(name))
            collection.objects.link(ob)
        def position(point):
            return Vector((point[0], -point[2], point[1]))
        ob.location = position(eye)
        ob.rotation_euler = (position(target) - ob.location).to_track_quat('-Z', 'Y').to_euler()
        ob.data.lens = 36 / (2 * math.tan(math.radians(vertical_fov / 2)) * 16 / 9)
        ob.data.clip_start = .075
        ob.data.clip_end = 1500
    return collection


def render(destination, samples):
    collection = install_cameras()
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 6
    scene.render.resolution_x, scene.render.resolution_y = 1280, 720
    scene.render.resolution_percentage = 100
    scene.render.use_sequencer = scene.render.use_compositing = False
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.quality = 92
    env = {}
    exec(bpy.data.texts['07 环境预设.py'].as_string(), env)
    env['environment']('春季', 11, '晴天', .16)
    destination.mkdir(parents=True, exist_ok=True)
    for camera in collection.objects:
        scene.camera = camera
        scene.render.filepath = str(destination / ('D-' + camera.name.split(' · ', 1)[1] + '.jpg'))
        bpy.ops.render.render(write_still=True, layer='完整')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('destination', type=Path)
    parser.add_argument('--samples', type=int, default=16)
    args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:])
    render(args.destination, args.samples)
