"""Project the shipped exterior geometry into an SVG. Build-time dependencies: NumPy, Shapely and Node."""
from collections import defaultdict
from pathlib import Path
import json
import subprocess

import numpy as np
from shapely.geometry import Polygon
from shapely.ops import unary_union

root = Path(__file__).resolve().parents[1]
plan = json.loads((root/'建模历程/Phase01/数据/campus.json').read_text())
faces = json.loads(subprocess.check_output(['node', str(root/'脚本/drawing_faces.mjs')]))
view = np.array([.50,.55,1.0])
right = np.array([1.35,0,-.68])
down = np.array([.34,-1.68,.76])


def project(point):
    return (round(478+np.dot(point,right),1),round(188+np.dot(point,down),1))


def points(coords):
    return ' '.join(f'{round(x)},{round(y)}' for x,y in coords)


def ground(coords):
    return points(project((x,0,-y)) for x,y in coords)


svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -50 970 460" fill="none" stroke-linejoin="round">']
svg.append(f'<polygon points="{ground(plan["boundary_m"])}" fill="#e8eada" stroke="#8b9e88"/>')
for road in plan['road_axes']:
    coords=road.get('points_m') or road.get('polyline_m')
    if coords:
        svg.append(f'<polyline points="{ground(coords)}" stroke="#faf8ed" stroke-width="4"/>')

# Merge coplanar triangles before drawing so hidden mesh diagonals disappear.
planes=defaultdict(list)
for building,*vertices in faces:
    triangle=np.array(vertices)
    normal=np.cross(triangle[1]-triangle[0],triangle[2]-triangle[0])
    length=np.linalg.norm(normal)
    if length<9:continue
    normal/=length
    if np.dot(normal,view)<.06:continue
    projected=Polygon([project(p) for p in triangle])
    if projected.area<1:continue
    plane=(*np.round(normal,2),round(float(np.dot(normal,triangle[0])),1))
    planes[building,plane].append((projected,np.dot(triangle.mean(axis=0),view)))
layers=[]
for (_,plane),rows in planes.items():
    shape=unary_union([polygon for polygon,_ in rows]).simplify(.38,preserve_topology=True)
    depth=np.average([z for _,z in rows],weights=[polygon.area for polygon,_ in rows])
    fill='#f8f5e9' if plane[1]>.6 else '#d7e0d1' if plane[0]>.3 else '#bdcdbf'
    for poly in getattr(shape,'geoms',[shape]):
        if poly.geom_type!='Polygon' or poly.area<16:continue
        rings=[poly.exterior]+[r for r in poly.interiors if Polygon(r).area>6]
        path=' '.join('M'+points(list(r.coords)[:-1])+'Z' for r in rings)
        layers.append((depth,fill,path))
svg.append('<g fill-rule="evenodd" stroke="#657c6c" stroke-width=".65">')
last_fill=None
for _,fill,path in sorted(layers,key=lambda layer:layer[0]):
    if fill!=last_fill:
        if last_fill:svg.append('</g>')
        svg.append(f'<g fill="{fill}">')
        last_fill=fill
    svg.append(f'<path d="{path}"/>')
svg.append('</g></g>')
(root/'实时/campus-drawing.svg').write_text('\n'.join(svg+['</svg>']))
