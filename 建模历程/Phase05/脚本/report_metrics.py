import json
from pathlib import Path
out=Path(__file__).resolve().parents[1];q=out/'核验'
def read(n):return json.loads((q/n).read_text())
bench=read('浏览器测试.json');extra=read('交互实测.json');glb=read('GLB检查.json');ao=read('顶点遮蔽烘焙.json');build=read('工程检查.json')
sz=sum(g['bytes'] for g in glb if g['file']!='theatre.glb');total=sum(g['bytes'] for g in glb)
s=f"""# 离线工程与浏览器性能

## 测试条件

MacBook Air，{bench['cpu']}，{bench['ramGiB']} GiB 统一内存。Blender 4.3.2 的高清输出使用 Cycles、Metal 和降噪；16:9 重点图为 3840×2160，其余图长边 2048，保留实拍校准机位的横竖比例。普通图 14 采样，观众厅、蓝调或部分室内图 24 采样。主文件预留 32 采样供继续编辑。

桌面 Chrome {bench['browser']}，WebGL 2，{bench['gpu']}。资源从本机回环地址提供。正式浏览器测试时本轮离线渲染已结束。默认中画质，1280×720、DPR 1。从新页面时钟起点至六区可用约 {bench['readyMs']/1000:.2f} 秒，包括解析、实例处理和场景反射探针准备。每个机位稳定后采集约五秒 requestAnimationFrame 间隔。

|中画质静态机位|采样帧|平均 FPS|P95 帧间隔 ms|绘制调用|绘制三角形|
|---|---:|---:|---:|---:|---:|
"""
for name,d in bench['tests'].items():s+=f"|{name}|{d['frames']}|{d['fps']:.1f}|{d['p95_frame_ms']:.1f}|{d['draw_calls']:,}|{d['triangles']:,}|\n"
d=bench['walkBenchmark'];s+=f"""
完整播放「主入口至剧场」耗时 {d['seconds']:.1f} 秒，采集 {d['frames']} 帧，平均 {d['fps']:.1f} FPS。八条路线均测试开始、暂停和继续。新增操作另测了鼠标选楼、鼠标平移缩放、W 键步行、进入及退出观众厅，以及全屏按钮。双击命中{extra['doubleClickSelected']}，步行实移 {extra['firstPersonMetres']:.2f} m。浏览器记录的页面错误数为 {len(bench['errors'])+len(extra['errors'])}。本机 Chrome 自动会话对系统级全屏请求的结果为 {extra['fullscreen']}，窗口展示模式可进出；原生全屏获准时使用浏览器接口。

## 三档总览复测

1440×900 逻辑窗口，DPR 1，记录实际绘图缓冲区。高档使用 4096 阴影图，中档使用 2048，低档降低像素比并关闭日照阴影、裁减部分地被。各档分别稳定取样约 3.5 秒。

|档位|绘图区|平均 FPS|绘制调用|绘制三角形|
|---|---:|---:|---:|---:|
"""
for k,d in extra['quality'].items():s+=f"|{dict(high='高',mid='中',low='低')[k]}|{d['width']}×{d['height']}|{d['fps']:.1f}|{d['calls']:,}|{d['triangles']:,}|\n"
s+=f"""
## 资源

校园六区 {sz/2**20:.2f} MiB，另有按需加载的剧场内景；七区合计 {total/2**20:.2f} MiB。所有 GLB 的缓冲、索引和内置图像已作结构检查。下表按最终文件计数。场景中的实例数仅统计网格节点展开；GPU 的逐帧绘制量取决于机位、植被可见性和阴影。

|分区|MiB|展开网格实例|展开三角形|内置纹理|默认六区装入 ms|
|---|---:|---:|---:|---:|---:|
"""
loads={v['group']:v['milliseconds'] for v in bench['loads']}
for g in glb:
 k=g['file'][:-4];ms=f"{loads[k]:.1f}" if k in loads else '室内按需'
 s+=f"|{k}|{g['bytes']/2**20:.2f}|{g['instances']:,}|{g['triangles_expanded']:,}|{g['textures']}|{ms}|\n"
s+=f"""
高精度工程有 {build['scene']['unique_visible_meshes']} 个独立可见网格，按对象实例展开约 {build['scene']['triangles_instances_expanded']:,} 个三角形。浏览器使用低模共享树冠、按区域打包和视锥剔除。低模植物以顶点色合并多种叶材质，静态建筑另烘焙 {sum(v['vertices'] for v in ao.values()):,} 个顶点的短程遮蔽。玻璃与河面使用现场景反射探针，纹理以512像素实时副本传输，原图留在Blender资产目录。

本次测量覆盖一台桌面设备与本地HTTP。弱网首屏、手机持续发热和显存上限仍待目标设备验证。

[原始帧率及路线记录](核验/浏览器测试.json) · [交互及三档画质记录](核验/交互实测.json) · [GLB 校验](核验/GLB检查.json)
"""
(out/'性能测试.md').write_text(s)
