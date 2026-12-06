"""Rebuild the shot scorecard and runtime tables from actual benchmark, capture and decode data."""
import json, statistics as st
from pathlib import Path
D=Path(__file__).resolve().parents[1];out=D/'核验'
def read(n):return json.loads((out/(n+'.json')).read_text())
def save(n,s): (out/(n+'.md')).write_text(s.strip()+'\n')
def table(headers,rows):
    return '\n'.join('|'+'|'.join(str(v) for v in row)+'|' for row in [headers,['---']*len(headers),*rows])
def combine(paras):return '\n\n'.join(paras)
# Half-step visual assessments for architecture, geometry, surfaces, colour, lighting, environment, close-up and runtime delivery.
ratings={
'校名近景':([4,3.5,3.5,3.5,3,2.5,3.5,3.5],'校名中英文可读；细笔画和字槽暗部偏浅。'),
'校门整体':([3.5,3.5,3,3,3,2.5,3,3],'门体、门卫和入口可辨，树冠与前场铺装较空。'),
'元培楼与草坪':([3.5,3.5,3,3,3,2.5,3,3.5],'草底与近草的枯绿区域连续，树荫和裸土面积偏少。'),
'元培楼宿舍侧':([3.5,3.5,3,3,3,2.5,3,3],'楼翼与窗带连续，阳台、玻璃和砂色墙的明暗区分弱。'),
'起孟楼绿色桁架':([4,4,3.5,3.5,3,2.5,3.5,3.5],'弦杆与窗梃前后可辨，门廊纵深仍浅。'),
'餐厅内部':([3,3.5,3.5,3,2.5,2.5,3.5,3],'桌椅侧影改善；实拍可见的顶面设备、窗边日光仍更丰富。'),
'厥文楼外观':([4,3.5,3,3.5,3,2.5,3,3.5],'斜撑和木色顶面辨识度高，建筑周边和阴影偏简单。'),
'一层休闲厅':([2.5,3,3,2,3,2.5,3,3],'首层功能来自用户确认。W089 为外景，家具款式与色彩证据有限。'),
'二层图书馆':([3.5,3.5,3.5,3,3,3,3.5,3.5],'书脊和隔板可见，排列、灯色和阅读区布置仍偏齐整。'),
'三层篮球场':([3.5,3.5,3.5,3,3,3,3,3],'球场木面和窗侧反光有层次，远端篮架及标线对比偏低。'),
'山峰剧场':([3.5,3,2.5,3,2.5,2,2.5,3],'建筑体量可读，实拍有更细的檐口、板缝和建筑周边。'),
'剧场观众厅':([3.5,3.5,3,2,2.5,2.5,3,3],'剖面支持排台与圆形灯面。幕口较暗，墙布及椅面颜色为推定。'),
'朱雀河与码头':([3.5,3.5,3.5,3,3,2.5,3.5,3],'码头、艇架及水面倒影可分，成熟水岸植被的覆盖不足。'),
'主要道路':([3.5,3,3,3,3,2.5,2.5,3],'路线与楼间距离可辨，道旁设施和树荫变化少。'),
'校园鸟瞰':([3.5,3,2.5,2.5,2.5,2,2.5,3],'地块、操场、河道可读，模型外缘和远景贴面明显。'),
'小雨河岸':([3,3.5,3.5,2.5,3,2.5,3,3.5],'岸叶有折面，水色随阴雨转暗。参考照片的岸段及天气有差异。'),
'夜间校园':([3.5,3.5,3.5,2,3,2.5,3,3.5],'窗后有室内外层次；日间实拍不提供夜间实际点灯组合。'),
'伸缩门安装节点':([3,3.5,3,3,3,2.5,3.5,3.5],'轮轴和胶条在斜视角可见，五金尺寸按已有门体比例估计。'),
'餐厅窗边桌椅':([3,4,3.5,3.5,3,2.5,4,3.5],'弧背、圆管、台面封边和脚垫可辨，实际排布依据不足。'),
'起孟楼首层公共厅':([3.5,3.5,3.5,3,3,3,3.5,3],'屋面板、嵌灯与固定凳子关系可读，窗侧地坪反射偏亮。')}
movies={r['name']:r for r in read('移动镜头实测')['recording']};clips={r['name']:r for r in read('连续影像解码')}
assert set(movies)==set(clips)==set(ratings)
assert all(r['lastPts']-r['firstPts']>=30 for r in clips.values())
scores=[];rows=[]
for name,(s,note) in ratings.items():
    m=movies[name];c=clips[name]
    stability=2 if m['p95']>100 else 2.5 if m['p95']>75 or c['maxGapMs']>400 else 3 if m['p95']>50 else 3.5 if m['p95']>25 else 4
    comfort=max(2,stability-.5) if name in ['朱雀河与码头','校园鸟瞰'] else min(4,stability+.5)
    scores.append([f'[{name}](../展示/画质对照.html#{name})',*s,stability,comfort,note.replace('；','，')])
    rows.append([f'[{name}](../录屏/{name}.webm)',f"{m['seconds']:.2f}",f"{c['lastPts']-c['firstPts']:.2f}",c['encodedFrames'],f"{m['p95']:.1f}",round(c['maxGapMs']),f"{c['roiInterpolationErrorP95']:.2f}",m['clipHits'],f'[帧带](移动时序/{name}.jpg)'])
save('逐镜头评分',combine(['# 20 个重点机位的十项评分','每项满分 5 分，按半分记。点击机位看参考、离线、实机修改前后，并在页面下方打开该机位的连续实录。3 分代表主要结构可信、仍可一眼辨出模拟痕迹。4 分代表主要特征可以由证据解释，局部仍有差距。色彩评分同时考虑参照的覆盖程度；只有外景或剖面的室内镜头降分。','表头“真实、几何、材质、色彩、光影、环境、近景、实机、稳定、舒适”顺序对应委托的十项指标。前八项来自现场图与同机位复看。稳定分依据本次记录的浏览器帧时间和编码帧间隙，舒适分仅评价被测路线、固定视高及小幅移动，未做多人主观试验。录制与后台负载影响这两列，[独立性能测试](实际性能.md)单列。',table(['机位','真实','几何','材质','色彩','光影','环境','近景','实机','稳定','舒适','主要得分依据'],scores)]))
route=read('校门至教学区实走');cruise=read('巡游终点与分层平切')['cruise'];clear=read('镜头净空')
total_frames=sum(c['encodedFrames'] for c in clips.values());black=sum(c['blackFrames'] for c in clips.values())
save('穿模与闪烁',combine(['# 穿模、时序与交互复测',
f"20 个重点机位均从运行中的 WebGL 画布连续录制。每段缓慢横移往返，左右最大位移各 0.24 m，平衡档，视口 1280 × 720。共解码 {total_frames:,} 个实际视频帧，最短有效视频时间 {min(c['lastPts']-c['firstPts'] for c in clips.values()):.2f} 秒。浏览器另采得 {sum(m['cameraProbeSamples'] for m in movies.values()):,} 个半径 0.14 m 的相机净空样本，其中 {sum(m['clipHits'] for m in movies.values())} 个触墙。录制期间还在运行离线渲染或其他验收任务。",
'## 检出的原因与复测',
'- 餐椅的斜腿把脚垫的圆形端面一同倾斜，最低点低于摆放面 1.12 mm。将两档椅子的接地圈调为水平，保留原摆放坐标。复读 836 把椅子和 209 张桌子，足底相对摆放面偏差均为 0，1,108 对粗筛候选实面相交数为 0。[修前](餐椅脚垫修前.json) · [修后](餐桌椅实面复核.json)\n- 玻璃、室内地面及水面反射会另行渲染场景。反射时保存和恢复主相机的待更新阴影状态，避免主视图阴影更新被镜像消耗。近草随距离收短，细纹通过 mipmap 或像素足迹降低远距离反差。[玻璃四组角度与光照](幕墙复查/四组光照与角度.jpg)\n- 将靠岸草叶从阻挡步行的墙体筛选中剔除，保留真实驳岸边界、船体余量和码头通路。剧场灯面与顶棚共用剖切状态。\n- 厥文楼另对 255 件家具和 92 个结构网格做实面检查，记录到的家具互穿和家具与结构穿插均为 0。草坪边缘测试投影了 191,620 个叶顶点，检查到的越界草簇为 0。[家具实面](家具与结构实面检查.json) · [草叶边界](草叶边界实面检查.json)',
'## 逐段移动实录',
'运动时间取自真实浏览器时钟。有效视频长度取解码显示时间戳的首尾差。P95 为浏览器动画回调的第 95 百分位间隔，“最长间隔”为真实编码帧的最大间隔。ROI 是中心 80% 区域的时间插值残差，以 0–255 灰阶计，列出逐帧平均残差的 P95。它也会响应正常视差、雨和风。',
table(['机位及原视频','运动 s','有效视频 s','解码帧数','回调 P95 ms','最长间隔 ms','ROI P95','触墙','时序抽帧'],rows),
f'逐帧降采样至 320 × 180，以全帧平均灰阶低于 8 为黑帧。本组记录 {black} 个。反光、水波和细书脊仍有局部时序变化；编码间隔最大的场景不能作流畅度通过证明。净空检测只覆盖具体路径和半径，正常安装搭接、细笔画边缘以及镜头未经过的位置需要继续目视检查。[编码和解码记录](连续影像解码.json) · [浏览器采样](移动镜头实测.json)',
'## 自由行走、楼层与故事',
f"从校门用键盘起步，沿 {route['route']['points']} 个路径点实际播放 {route['route']['metres']:.2f} m 到元培楼，再步行到草院。剧场及主要固定运镜共检查 {len(clear)} 段、{sum(r['steps'] for r in clear):,} 步。厥文楼三层落脚高度分别为 0.18、4.20、8.664 m；七段楼梯测试通过。完整朱雀河巡游运行 {cruise['seconds']:.2f} 秒，{cruise['frames']:,} 个动画回调，测试相机触墙 {cruise['hits']} 次，终点为“{cruise['end']}”。水路另在 2,046 个船体采样位置核对岸侧余量，最小约 4.48 m。[步行](校门至教学区实走.json) · [分层与船体](三层与水岸碰撞.json) · [巡游](巡游终点与分层平切.json) · [运镜](镜头净空.json)",
'桌面回归覆盖六个章节重入、手动接管、字幕和净览、静音恢复、四个旧楼名检索、剧场剖面、图书馆就座、三层篮球场、四季天气、终章自然播放到邀请函及返回。实际验收记录未出现页面错误。窄视口在桌面 Chrome 模拟，手机 GPU 和触摸手感尚待真机验证。[验收事件](阶段连续验收.json) · [交互记录](交互回归.json) · [邀请函实机画面](../展示/验收_邀请函.jpg)']))
benchFile=out/'动态帧时间.json'
if benchFile.is_file() and (out/'长时运行.json').is_file() and read('长时运行')['complete']:
    b=read('动态帧时间');soak=read('长时运行');samples=b['samples'];gpu=b['gpuSamples'];span=lambda values:f'{min(values):.1f}–{max(values):.1f}'
    allbytes=sum(p.stat().st_size for p in (D/'实时').rglob('*') if p.is_file())
    partitions=read('分区压缩字节')
    perfRows=[]
    for scene in ['校名近景','元培楼与草坪','二层图书馆','三层篮球场','水上巡游','纵剖面','校园鸟瞰']:
        group=[next(s for s in samples if s['scenario']==scene and s['quality']==q) for q in ['low','mid','high']]
        perfRows.append([scene,*[f"{s['fps']:.2f} / {s['p95']:.1f}" for s in group],group[1]['draws'],f"{group[1]['triangles']:,}"])
    mid=[s for s in samples if s['quality']=='mid'];hi=next(s for s in samples if s['quality']=='high' and s['scenario']=='水上巡游')
    disks=[r['systemGPUBytes']/2**30 for r in gpu if r.get('systemGPUBytes')];utils=[r['systemDevicePercent'] for r in gpu if r.get('systemDevicePercent') is not None]
    long=soak['samples'];heap=[s['heapMiB'] for s in samples+long];worst=max(long,key=lambda s:s['max'])
    save('实际性能',combine(['# Apple M2 本机实时性能',
    f"测试使用 {b['cpu']}、{b['ramGiB']} GiB 统一内存、Chrome {b['chrome']}，本机回环 HTTP，WebGL 2 经 ANGLE Metal，{b['depth']}。浏览器视口 {b['size'][0]} × {b['size'][1]}，设备像素比固定 1。独立帧时间测试在本轮主批离线渲染和连续录制结束后开始。本次首次导航到 campus-ready 为 {b['loadMs']/1000:.2f} 秒，系本地已有文件的一次新浏览器会话。",
    '## 三档实测', '每格为平均浏览器动画回调频率 FPS / P95 帧间隔毫秒。每项稳定画质配置 0.9 秒后采样约 3 秒，只代表该段。绘制调用与三角形取平衡档主场景最后一次渲染的中位数，辅助反射通道另有成本。',table(['场景','流畅 FPS / ms','平衡 FPS / ms','高质量 FPS / ms','平衡绘制调用','平衡三角形'],perfRows),
    f"平衡档七个短样本为 {min(s['fps'] for s in mid):.2f}–{max(s['fps'] for s in mid):.2f} FPS。高质量水上巡游为 {hi['fps']:.2f} FPS，P95 {hi['p95']:.1f} ms。实际录制时还要编码、读取浏览器画布，部分场景与 Cycles 争用 GPU。对应的实录间隙与压力条件见[动态报告](穿模与闪烁.md)。",
    '## 加载、内存与长时波动',
    f"平衡档循环全景、图书馆、球场与水岸，同时更改时段、四季和天气，实测 {soak['elapsedSeconds']:.2f} 秒。{len(long)} 个窗口的平均频率为 {span([s['fps'] for s in long])} FPS，窗口 P95 间隔为 {span([s['p95'] for s in long])} ms，最大单次间隔 {worst['max']:.1f} ms。长测期间 WebGL 上下文丢失 {sum(s['contextLost'] for s in long)} 次，浏览器错误 {len(soak['errors'])} 项。该次运行长度约两分钟。",
    f"短测与长测 JS 已使用堆为 {min(heap)}–{max(heap)} MiB。短测期间系统 GPU 共 {len(gpu)} 次采样，统一内存使用量 {min(disks):.2f}–{max(disks):.2f} GiB，设备利用率 {min(utils)}–{max(utils)}%。macOS 的 ioreg 读数含其他进程，缺少该网页独占显存计数。三档短测渲染器记录几何 {min(s['geometries'] for s in samples)}–{max(s['geometries'] for s in samples)}，纹理 {min(s['textures'] for s in samples)}–{max(s['textures'] for s in samples)}。",
    f"实时目录合计 {allbytes/2**20:.1f} MiB。按场景载入室内和码头，复用桌椅网格、近草实例以及同类表面。清除几何替换后无人引用的缓冲区，七个重写分区合计从 {sum(v[0] for v in partitions.values())/2**20:.2f} MiB 降至 {sum(v[1] for v in partitions.values())/2**20:.2f} MiB。一次完整交互流程中，每个已请求的 GLB 只加载一次。磁盘文件大小、JS 堆和 GPU 统一内存分别统计。",
    '三档像素比在本机测试视口约为 0.92、1.03、1.45，阴影贴图分别为 1024²、2048²、4096²。平衡与高质量在指定立面使用局部反射，水面与地面按各自更新周期绘制。更高物理分辨率、移动 GPU 及 Windows 桌面的结果尚待真机测量。',
    '[21 组原始帧时间与 GPU 采样](动态帧时间.json) · [长时记录](长时运行.json) · [资源请求回归](阶段连续验收.json) · [分区压缩](分区压缩字节.json)']))
