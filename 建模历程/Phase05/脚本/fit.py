"""P02 long-side vanishing lines put the horizon far above a person's eye at pavement level."""
from pathlib import Path
import json,numpy as np,math
out=Path(__file__).resolve().parents[1]
data=json.loads((out.parent/'Phase04/考据/相机拟合.json').read_text())['P02']
def project(p,xyz):
    x,y,z,az,el,roll,f=p;a,b,r=np.radians([az,el,roll])
    fw=np.array([np.sin(a)*np.cos(b),np.cos(a)*np.cos(b),np.sin(b)]);rt=np.array([np.cos(a),-np.sin(a),0]);up=np.cross(rt,fw);v=xyz-[x,y,z]
    return np.column_stack((400+f*(v@(rt*np.cos(r)+up*np.sin(r)))/(v@fw),300-f*(v@(up*np.cos(r)-rt*np.sin(r)))/(v@fw)))
xyz,uv=map(np.array,zip(*data['points']))
ring=np.array(json.loads((out.parent/'Phase01/数据/campus.json').read_text())['assets'][3]['footprints_m'][0])
u=ring[3]-ring[0];u/=np.linalg.norm(u);v=np.array([-u[1],u[0]])
def solve(indices):
    p=np.array(data['p'])
    def residual(p):return np.r_[(project(p,xyz[indices])-uv[indices]).ravel(),(p[6]-math.hypot(800,600)*32/43.27)*.12,p[5]*1.2, max(0,56.0-(ring[0]+p[0]*u+p[1]*v)[0])*300]
    for i in range(100):
        a=residual(p);jac=np.column_stack([(residual(p+v*.0001)-a)/.0001 for v in np.eye(7)]);step=np.linalg.lstsq(jac,-a,rcond=None)[0]
        for f in [1,.5,.25,.1,.03,.01]:
            q=p+f*step
            if q[-1]>0 and np.linalg.norm(residual(q))<np.linalg.norm(a):p=q;break
        else:break
    return p
p=solve(np.arange(5));loo=[]
for i in range(5):
    test=solve(np.arange(5)!=i);loo.append(float(np.linalg.norm(project(test,xyz)[i]-uv[i])))
data.update(p=p.tolist(),previous_rms=data['rms_px'],rms_px=float(np.mean(np.sum((project(p,xyz)-uv)**2,axis=1))**.5),leave_one_out_px=loo)
(out/'考据/P02复算.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
print(data['p'],data['rms_px'],loo)
