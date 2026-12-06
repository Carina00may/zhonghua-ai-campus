"""Digitized observation polygons registered to the user's aerial, in the 850 x 515 study view."""
from pathlib import Path
import numpy as np,json,math
from shapely.geometry import Polygon, LineString
from shapely.ops import unary_union
out=Path(__file__).resolve().parents[1];db=json.loads((out.parent/'Phase01/数据/campus.json').read_text());assets=db['assets']
xy=[[24.779,106.999],[81.094,101.649],[-61.383,-133.185],[14.642,-198.792],[136.05,-10.99],[-127.554,29.565]]
uv=[[432,108],[501,113],[319,368],[436,453],[583,226],[242,178]]
m=np.linalg.lstsq(np.column_stack((xy,np.ones(len(xy)))),uv,rcond=None)[0]
def coord(u,v):return tuple((np.array([u,v])-m[2])@np.linalg.inv(m[:2]))
def poly(pts):return Polygon([coord(*p) for p in pts]).buffer(0)
pads=[Polygon(v['outer'],v['holes']).buffer(.09) for group in db['paving_surfaces'].values() for v in group]
mass=[Polygon(r).buffer(1.25) for a in assets[:9]+[assets[14]] for r in a['footprints_m']]
exclude=unary_union(pads+mass)
zones=[
('中心草地西北缘',[(198,137),(201,104),(223,88),(322,93),(426,102),(425,119),(407,133),(397,178),(373,197),(310,182),(260,167)]),
('教学楼东侧绿带',[(504,124),(528,127),(522,159),(511,200),(500,230),(483,255),(469,261),(475,225),(491,181)]),
('剧场文体间草坪',[(420,320),(443,304),(499,351),(488,387),(455,357),(421,341)]),
('田径场南弧绿地',[(545,307),(617,298),(640,314),(630,326),(550,342),(521,342)]),
('宿舍外围植带',[(65,126),(103,143),(146,186),(197,221),(223,248),(215,260),(164,218),(108,174)]),
('宿舍与餐厅边带',[(213,245),(233,250),(269,273),(263,288),(238,279),(216,263)]),
('餐厅西南路侧植带',[(252,306),(267,305),(347,369),(334,375),(293,345)]),
('体育场东侧绿地',[(655,174),(662,174),(653,286),(638,322),(625,325),(632,295)]),
('东侧外缘绿带',[(747,125),(762,126),(791,339),(775,340)]),
('北界滨河低草',[(58,63),(186,71),(422,92),(426,103),(233,90),(181,84),(143,105),(71,106)]),
('沿河西北绿缘',[(15,69),(47,69),(70,127),(54,125),(13,97)])]
shapes=[]
def add(name,geom,kind):
 for g in getattr(geom,'geoms',[geom]):
    if g.geom_type=='Polygon' and g.area>.7:shapes.append(dict(name=name,kind=kind,outer=list(g.exterior.coords)[:-1],holes=[list(h.coords)[:-1] for h in g.interiors]))
for k,pts in zones:add(k,poly(pts).difference(exclude),'grass')
for code,k,div,j in [(5,2,11,9),(6,4,6,5)]:
    ring=assets[code]['footprints_m'][0];a,b=ring[k:k+2];a,b=(np.array(a),np.array(b)) if Polygon(ring).exterior.is_ccw else (np.array(b),np.array(a))
    axis=b-a;L=np.linalg.norm(axis);axis/=L;n=np.array([-axis[1],axis[0]])
    def F(u,v):return a+axis*u+n*v
    start=L/div*(j+.30);stop=L/div*(j+1)
    for l,r in [(1.4,start-.20),(stop+.2,L-.2)]:
        if r>l:add('公寓门前分段绿带',Polygon([F(l,-.36),F(r,-.36),F(r,-3.4),F(l,-3.4)]),'grass')
# Real material transitions are cut against the inherited footpaths and footplates.
(out/'考据/地表边界.json').write_text(json.dumps({'affine':m.tolist(),'control_xy':xy,'control_uv':uv,'rms_px':float(np.sqrt(np.mean(np.sum((np.column_stack((xy,np.ones(len(xy))))@m-uv)**2,axis=1)))),'zones':shapes},ensure_ascii=False))
