"""Create a 36 s fixed-station camera-pan study from Cycles beauty plates.
python make_film.py --ffmpeg /path/to/ffmpeg --font /path/to/chinese/font
Perspective warps implement pure yaw/pitch about each camera centre. Each shot uses a
narrower lens angle than its source. That leaves actual rendered pixels around the frame.
"""
import argparse,json,math,subprocess
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageFont, ImageDraw

parser=argparse.ArgumentParser()
parser.add_argument('--ffmpeg',default='ffmpeg');parser.add_argument('--font',default='/System/Library/Fonts/STHeiti Light.ttc')
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
views=json.loads((root/'数据/验收机位.json').read_text())
shots=[('19','上海中华职业技术学院','崇明校区'),('05','元培楼','临草坪教学翼'),('06','思危楼','架空厅与连桥'),('07','起孟楼','餐厅与外廊'),('17','厥文楼','斜柱与幕墙'),('12','山峰剧场','广场侧前厅')]
W,H=1920,1080
def projection(w,h,f):
    return np.array([[f,0,(w-1)/2],[0,f,(h-1)/2],[0,0,1.]],dtype=np.float64)
def rotation(yaw,pitch):
    y,p=math.radians(yaw),math.radians(pitch)
    return np.array([[math.cos(y),0,math.sin(y)],[0,1,0],[-math.sin(y),0,math.cos(y)]]) @ np.array([[1,0,0],[0,math.cos(p),-math.sin(p)],[0,math.sin(p),math.cos(p)]])
def caption(line1,line2):
    layer=Image.new('RGBA',(700,134))
    d=ImageDraw.Draw(layer)
    for xy,txt,size in [((0,0),line1,43),((1,65),line2,23)]:
        d.text(xy,txt,font=ImageFont.truetype(args.font,size),fill=(255,255,249,248),stroke_width=1,stroke_fill=(45,47,47,155))
    a=np.asarray(layer)
    return np.ascontiguousarray(a[:,:,:3][:,:,::-1]),a[:,:,3:4].astype(np.float32)/255
def smooth(t):return t*t*(3-2*t)
dst=root/'校园建筑展示_36秒.mp4'
cmd=[args.ffmpeg,'-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',str(dst)]
proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
previous=None;frames=144
for idx,(code,title,detail) in enumerate(shots):
    file=next((root/'渲染').glob(code+'_*.png'));im=cv2.imread(str(file));h,w=im.shape[:2]
    src_f=views[file.stem]['lens']*w/36;K=projection(w,h,src_f)
    dst_K=projection(W,H,src_f*W/(w*.78));dst_inverse=np.linalg.inv(dst_K)
    text,alpha=caption(title,detail)
    for j in range(frames):
        t=smooth(j/(frames-1));k=t-.5
        yaw=(3.8 if idx%2==0 else -3.8)*k;pitch=(1.1 if idx%2==0 else -.8)*k
        M=K@rotation(yaw,pitch)@dst_inverse
        corners=cv2.perspectiveTransform(np.array([[[0.,0.],[W-1.,0.],[W-1.,H-1.],[0.,H-1.]]]),M)[0]
        assert np.all(corners>=1) and np.all(corners[:,0]<w-1) and np.all(corners[:,1]<h-1)
        frame=cv2.warpPerspective(im,M,(W,H),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP)
        fade=min(1,max(0,(j-10)/12),max(0,(110-j)/12))
        if fade:
            region=frame[H-178:H-44,82:782];a=alpha*fade
            region[:]=(region*(1-a)+text*a).astype(np.uint8)
        if previous is not None and j<11:
            v=smooth((j+1)/12)
            frame=cv2.addWeighted(previous,1-v,frame,v,0)
        proc.stdin.write(frame.tobytes())
    previous=frame
proc.stdin.close()
if proc.wait():raise RuntimeError('FFmpeg encoding failed')
