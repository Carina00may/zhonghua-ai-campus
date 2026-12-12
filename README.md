# 上海中华职业技术学院 · AI 数字校园

**[直接进入 3D 校园](https://carina00may.github.io/zhonghua-ai-campus/campus.html#free)**　·　[手机轻量导览](https://carina00may.github.io/zhonghua-ai-campus/lite.html)

从校园全景出发，点地图上的楼名可以飞到建筑前。沿草坪走到元培楼，进入厥文楼二层图书馆和三层篮球场，也可以去山峰剧场或朱雀河码头。在「故事导览」中，校园向导小知用七章中文配音带你走一遍校园。

![第十八阶段 · 炎培楼中庭，Blender Cycles](图集/Phase18/C-炎培中庭.jpg)

第十八阶段重建元培楼宿舍来向的连桥带窗、两个入口、柱廊和阶梯教室，以及炎培楼教学街入口、贯通数层的中庭、楼板开口、圆柱和木饰面折梯。两栋建筑可独立编辑，也可在同一校园中连续步行。

[第十八阶段验收记录](交付/第十八阶段验收.md) · [两楼差异库](reference/phase18-differences.json) · [13 组同机位画面及两段录像](图集/Phase18/) · [第十七阶段验收](交付/第十七阶段验收.md)

## 下载与运行

用 Blender 4.3 打开[第十八阶段主工程](Zhonghua_Campus_Phase18.blend)。两栋建筑各有一组以 Validation 命名的对照相机，也可分别打开[元培楼](资产/Yuanpei_Phase18.blend)和[炎培楼](资产/Yanpei_Phase18.blend)。[第十七阶段主工程](Zhonghua_Campus_Phase17.blend)可供复查。

下载后的网页已经构建好。在仓库根目录运行以下命令，然后用浏览器打开 `http://127.0.0.1:8000/campus.html#free`。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

电脑可拖动环绕、滚轮缩放，在「步行」模式中用方向键或 WASD 移动。触屏可单指环绕、双指缩放。轻量导览提供校园各处的实机画面、讲解全文和配音。

## 工程目录

| 路径 | 内容 |
|---|---|
| [脚本](脚本/) | Three.js 前端、步行与碰撞、场景分区加载、天气光照、Blender 建模及校验程序 |
| [建模历程](建模历程/) | 早期阶段的程序化建模、材质生成及初始场地数据，部分历史对照脚本需要本机参考资料 |
| [实时](实时/) | 42 个 GLB，包括开场总览、分区校园与实例化围墙、室内与路网数据、模型纹理、镜头、知识库、中文音轨和网页 |
| [docs](docs/) | GitHub Pages 正在使用的独立静态站点 |
| [server](server/) | 参访预约、私有存储、飞书同步和通知服务 |
| [deploy](deploy/) 和 [tests](tests/) | 静态导出、服务器打包、部署配置与集成测试 |

打开 3D 链接后可以先拖动、缩放校园总览。基础场景就绪时会沿用当前观察角度。更新建筑模型后，可在脚本目录运行 `node build-overview.mjs` 重新提取鸟瞰模型。

重新生成围墙时，先备份自己的建模修改。下面的 Blender 命令依据已配准的总平地块、校门控制点和道路数据更新第十五阶段主工程、独立围墙源资产、实时围墙及碰撞线。

```sh
blender -b Zhonghua_Campus_Phase14.blend --python 脚本/perimeter15.py
(cd 脚本 && node build-overview.mjs)
```

修改导览后，在仓库根目录重建。构建前端需要 Node.js 22 或更高版本，静态导出使用 Python 3.9 或更高版本。下例的 `dist` 须为新目录。

```sh
(cd 脚本 && npm ci && npm run build)
python3 deploy/static_site.py dist
```

GitHub Pages 从 `main` 分支的 `/docs` 目录发布。更新时，用新生成的静态目录替换 `docs`。若自行部署后端，请参阅[部署与维护](交付/部署与维护.md)及[飞书私密表格与通知](交付/飞书私密表格与通知.md)。

[实机漫游录屏](录屏/完整交互实录.webm) · [十个 Blender 渲染机位](展示/Blender14/) · [浏览器与设备测试记录](交付/测试与设备报告.md)

## 身份、数据和许可

这是独立制作的数字校园。部分建筑尺寸、室内陈设及功能分区属于展示性复原。公开站可免登录浏览，参访资料收集处于关闭状态。原始实拍、原始图纸、私人预约数据及服务凭据保存在公开发行范围之外。

原创程序使用 MIT 许可证。项目原创模型、可编辑工程、材质、配音、文案及场景渲染图使用 CC BY 4.0，署名 **Zhonghua AI Campus contributors**，修改时请标注。校名和标识的商标权归相应权利人，字体及软件依赖遵循各自的许可证。[许可证](LICENSE)
