"""Create a watertight recessed bilingual sign face from a licensed font and the photographed emblem silhouette."""
from pathlib import Path
import sys,json
import numpy as np
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
from fontTools import subset
from shapely import constrained_delaunay_triangles
from shapely.geometry import Polygon,box
from shapely.ops import unary_union
from shapely import affinity
from shapely.geometry.polygon import orient
out=Path(__file__).resolve().parents[1];fontfile=Path(sys.argv[1])
font=TTFont(fontfile);glyphs=font.getGlyphSet();cmap=font.getBestCmap()
class Paths(BasePen):
 def __init__(self):super().__init__(glyphs);self.paths=[]
 def _moveTo(self,p):self.current=[p];self.paths.append(self.current)
 def _lineTo(self,p):self.current.append(p)
 def _closePath(self):pass
 def _endPath(self):pass
 def _curveToOne(self,a,b,c):
  p=np.array(self.current[-1]);a,b,c=map(np.array,(a,b,c))
  for t in np.linspace(0,1,8)[1:]:self.current.append(tuple(p*(1-t)**3+3*a*(1-t)**2*t+3*b*(1-t)*t*t+c*t**3))
 def _qCurveToOne(self,a,b):
  p=np.array(self.current[-1]);a,b=map(np.array,(a,b))
  for t in np.linspace(0,1,7)[1:]:self.current.append(tuple(p*(1-t)**2+2*a*(1-t)*t+b*t*t))
def make_text(text,left,z,width,height,tracking):
 parts=[];start=0
 for ch in text:
  g=glyphs[cmap[ord(ch)]];pen=Paths();g.draw(pen);shape=Polygon()
  for loop in pen.paths:
   if len(loop)>=3:shape=shape.symmetric_difference(Polygon(loop).buffer(0))
  if not shape.is_empty:parts.append(affinity.translate(shape,xoff=start))
  start+=g.width+tracking
 shape=unary_union(parts);x0,y0,x1,y1=shape.bounds
 return affinity.translate(affinity.scale(affinity.translate(shape,-x0,-y0),width/(x1-x0),height/(y1-y0),origin=(0,0)),left,z)
ch='上海中华职业技术学院';en='SHANGHAI ZHONGHUA COLLEGE'
letters=unary_union([make_text(ch,-3.79,1.57,5.55,.48,82),make_text(en,-3.79,1.095,5.55,.255,46)])
# Normalized corners follow the two separate red areas in the real inset mark.
logo=[Polygon([(-5.13,2.05),(-4.15,2.05),(-4.15,1.70),(-4.64,1.83),(-4.64,1.92),(-5.13,1.67)]),
      Polygon([(-5.13,1.57),(-4.64,1.81),(-4.64,1.68),(-4.15,1.55),(-4.15,1.08),(-5.13,1.08)])]
holes=unary_union([letters,*logo]);domain=box(-7,.13,7,3.02);outmesh={}
def plane(name,geom,depth):
 parts=[]
 for tri in constrained_delaunay_triangles(geom).geoms:
  r=list(orient(tri,1).exterior.coords)[:3];parts.append([[round(x,6),depth,round(z,6)] for x,z in r])
 outmesh.setdefault(name,[]).extend(parts)
def rims(name,shape,a,b,reverse=False):
 parts=[]
 for geo in getattr(shape,'geoms',[shape]):
  poly=orient(geo,1)
  for ring in [poly.exterior,*poly.interiors]:
   for (x,y),(X,Y) in zip(ring.coords,list(ring.coords)[1:]):
    face=[[x,a,y],[X,a,Y],[X,b,Y],[x,b,y]];parts.append(face[::-1] if reverse else face)
 outmesh.setdefault(name,[]).extend(parts)
plane('墙面',domain.difference(holes),0);rims('外缘',domain,0,-.44,True)
plane('背面',domain,-.44);outmesh['背面']=[x[::-1] for x in outmesh['背面']]
plane('字槽底',letters,-.024);rims('字槽侧壁',letters,0,-.024)
for g in logo:plane('标志红色嵌面',g,-.012);rims('标志凹口',g,0,-.012)
(out/'资产/校名墙轮廓.json').write_text(json.dumps(outmesh,ensure_ascii=False,separators=(',',':')))
sub=subset.Subsetter();sub.populate(text=ch+en);sub.subset(font);font.save(out/'资产/NotoSansCJKsc-Light-campus.otf')
