"""Fit camera pose in a facade frame to hand-picked, published 800-pixel reference landmarks."""
import numpy as np,json,math
from pathlib import Path
out=Path(__file__).resolve().parents[1]
db=json.loads((out.parent/'Phase01/数据/campus.json').read_text())
def project(p,xyz,wh):
    x,y,z,yaw,pitch,roll,f=p
    a,b,r=np.radians((yaw,pitch,roll));forward=np.array([np.sin(a)*np.cos(b),np.cos(a)*np.cos(b),np.sin(b)]);right=np.array([np.cos(a),-np.sin(a),0]);up=np.cross(right,forward)
    v=np.array(xyz)-[x,y,z];depth=v@forward
    return np.column_stack((wh[0]/2+f*(v@(right*np.cos(r)+up*np.sin(r)))/depth,wh[1]/2-f*(v@(up*np.cos(r)-right*np.sin(r)))/depth))
def fit(wh,coords,p,mm,reference=None):
    xyz,uv=zip(*coords);p=np.array(p,float)
    def err(p):
        pixels=(project(p,xyz,wh)-uv).ravel()
        penalty=0
        if reference in ('P47','P48'):
            g=db['assets'][0]['footprints_m'][0];u=np.array(g[2])-g[3];u=u/np.linalg.norm(u);v=np.array([-u[1],u[0]]);wx,wy=np.array(g[3])+p[0]*u+p[1]*v;penalty=max(0,-.112*wx-(3.9 if reference=='P47' else 3.)-wy)
        elif reference:
            g=db['assets'][3]['footprints_m'][0];u=np.array(g[3])-g[0];u/=np.linalg.norm(u);v=np.array([-u[1],u[0]])
            wx,wy=np.array(g[0])+p[0]*u+p[1]*v
            penalty=max(0,wy-(1.066*wx-92)) if reference=='P18' else max(0,55.4-wx)
        return np.r_[pixels,penalty*45, (p[2]-1.75)*24, (p[6]-math.hypot(*wh)*mm/43.27)*.85, p[5]*2.8]
    for i in range(150):
        residual=err(p)
        jac=np.column_stack([(err(p+np.eye(7)[k]*.0001)-residual)/.0001 for k in range(7)])
        step=np.linalg.lstsq(jac,-residual,rcond=1e-9)[0]
        for frac in (1,.6,.3,.10,.025,.005):
            q=p+frac*step
            if 0.65<q[2]<5 and 160<q[-1]<1600 and np.linalg.norm(err(q))<np.linalg.norm(residual):p=q;break
        else:break
    return dict(p=p.tolist(),wh=wh,rms_px=float(np.sqrt(np.mean(np.sum((project(p,xyz,wh)-uv)**2,axis=1)))),points=coords)
ret={}
for name,code,idx,num,j in [('P33',6,4,6,5),('P36',5,2,11,9),('P35',5,2,11,9)]:
    asset=db['assets'][code];r=asset['footprints_m'][0];s=math.dist(r[idx],r[idx+1])/num
    l=s*(j+(.31 if name=='P33' else .29));right=s*(j+1)-.03;mid=(l+right)/2;dh=(asset['design_height_m']-.19)/6
    if name=='P33':pts=[((l,.15,.18),(279,627)),((right,.15,.18),(494,627)),((l,-.98,.18+dh),(280,454)),((right,-.98,.18+dh),(432,433)),((right,-.98,.18+2*dh),(410,257)),((right,-.98,.18+3*dh),(395,151)),((right,-.98,.18+4*dh),(383,74))]
    else:
        coords=([(264,434),(380,443),(274,328),(334,327),(384,337),(342,201),(349,84)] if name=='P36' else [(239,453),(299,457),(239,388),(269,389),(298,392),(273,322),(281,259)])
        pts=list(zip([(l,.15,.18),(right,.15,.18),(l,-.76,.18+dh+.14),(mid,-1.075,.18+dh+.14),(right,-.76,.18+dh+.14),(mid,-1.075,.18+2*dh+.14),(mid,-1.075,.18+3*dh+.14)],coords))
    ret[name]=fit([600,800],pts,[mid+3,-9,1.8,-14,18,0,324],14)
    ret[name]['frame']=asset['id']
for name,pts,start in [
 ('P18',[((0,0,.12),(469,453)),((0,0,17.65),(460,94)),((0,41,.12),(131,425)),((0,41,17.65),(149,277)),((74,0,.12),(708,422)),((74,0,17.65),(703,319)),((-.11,5.95,.12),(391,446))],[-14,-13,1.7,40,10,0,450]),
 ('P02',[((0,41,.12),(548,509)),((0,41,17.65),(557,118)),((74,41,.12),(217,412)),((74,41,17.65),(219,261)),((0,35,.12),(638,510))],[-15,54,3,130,6,0,440])]:
    ret[name]=fit([800,600],pts,start,18 if name=='P18' else 32,name);ret[name]['frame']='ZHC-004'
# Evening photographs, scaled to 800 x 600 without changing the crop.
L=math.dist(*db['assets'][0]['footprints_m'][0][2:4]);end=L*.81
ret['P47']=fit([800,600],[((0,0,17.65),(57,104)),((end,0,17.65),(649,137)),((end,0,4.50),(652,302)),((0,0,4.50),(33,284)),((end*.64,2.4,.19),(475,391))],[L*.44,-17,1.8,6,10,0,324],14,'P47')
ret['P47']['frame']='ZHC-001'
# P48 metadata records 33 mm in 35 mm equivalent.
ret['P48']=fit([800,600],[((0,0,17.65),(476,123)),((0,0,4.50),(445,359)),((end,0,17.65),(665,241)),((end,0,4.50),(675,372)),((0,15.86,17.65),(282,177)),((0,15.86,4.50),(286,387))],[-18,-18,1.8,50,9,0,700],33,'P48')
ret['P48']['frame']='ZHC-001'
(out/'考据/相机拟合.json').write_text(json.dumps(ret,ensure_ascii=False,indent=2))
print({k:(round(v['rms_px'],2),v['p']) for k,v in ret.items()})
