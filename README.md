✈️ RFS 航线大师 V4.0 Premium
一款面向 Real Flight Simulator（RFS）玩家的航线规划辅助工具，旨在为模拟飞行爱好者提供方便、直观的航线规划体验。
工具以单文件网页应用为核心，支持机场检索、连续航段编辑、机型筛选与推荐、飞行参数估算、地图显示，以及 TXT、JSON、KML 文件导入导出；并可构建为 Android APK、Windows 安装版和独立 HTML。

🌍 主要功能
1. 航线规划与地图
支持通过 ICAO 四字代码、IATA 三字代码或机场名称搜索机场。
支持添加多个连续航段、撤销末段、删除指定航段、清空航线和交换机场，并可为航段设置独立巡航高度。
使用大圆航线算法估算航段距离与初始航向，并在地图上绘制航线；可添加自定义经纬度航路点、从地图选择机场、定位航线和全屏显示。
支持从外部 KML 导入航迹进行地图预览，并粗略估算航程与巡航油量；也可导出 KML 航迹。
地图工具栏提供“大型枢纽隐藏”和“小型机场隐藏”两个独立开关，并可高亮预开业新机场，便于在机场密集或缩小地图时控制标记显示。
机场搜索建议、地图机场弹窗和航段列表会在 ICAO 前显示机场所在国家/地区旗标；台湾使用 🇹🇼，香港和澳门分别使用 🇭🇰/🇲🇴，中国大陆使用 🇨🇳。其余机场优先使用数据库国家码，离线内置机场使用 ICAO 前缀作回退识别。
移动端提供分屏、航线参数和全屏地图视图。RFS 单次计划参考上限为 5 段；超过时会显示提示，但不会强制阻止继续添加或计算。

2. 多种地图模式
目前提供五种地图显示模式：
Google 卫星地图：默认在线卫星影像。
Esri World Imagery：在线卫星影像备用源，可在图层菜单中手动选择。
Esri World Topo：在线地形与道路底图。
OpenStreetMap：独立在线街道地图备用源，提供道路和地名，但不是卫星影像。
Canvas 离线矢量地图：使用 Canvas 绘制简化经纬网和机场位置，不加载在线地图底图。
Leaflet、在线机场数据以及 Google / Esri / OpenStreetMap 在线瓦片需要网络连接。图层健康检测会检查当前图源实际活动瓦片的像素内容，并在连续错误、空白/全黑瓦片或 7 秒内没有足量有效图像时，按 Google 卫星 → Esri 卫星影像 → Esri 地形 → OpenStreetMap → Canvas 顺序自动回退；菜单选择会同步到实际活动图层。Leaflet 资源加载失败时也会使用 Canvas。在线图源是否可用取决于设备网络、网络区域和第三方服务状态。Canvas 离线模式仅提供简化示意图，不包含真实地形、国界、空域或导航设施信息。

说明：当前 Google 卫星图层采用公开瓦片地址作尽力连接，不属于 Google 官方承诺的接入方式。Google 官方 Map Tiles API 需要使用者自己的 Google Cloud 项目、计费配置、API 密钥和会话令牌；本测试版未内置或代持 API 密钥，因此不能保证所有 Android 网络环境均可访问 Google。若 Google 不可用，应用会显示状态并自动切换到 Esri 卫星影像。

3. 飞机数据库
内置适用于 RFS 模拟规划的多制造商机型参考库，可按制造商与系列筛选，并根据航段需求提供基础机型推荐。
提供飞机参考最大航程、参考巡航速度、参考小时油耗、燃油容量上限及参考载客量等参数。
所有机型性能数据均为程序内置参考值，并非实时数据或经认证的飞机性能数据；实际游戏表现可能与估算值不同。

4. 飞行计划计算
支持设置或调整：
航班号 / 呼号
乘客人数与货物重量
巡航高度与巡航速度
平均风分量
航路绕飞系数
油耗修正
额外机动油比例
备降及保底油时间，或指定备降机场
爬升率与下降率
计算后生成简易 OFP（Operational Flight Plan），显示预计航程、初始航向、飞行时间、估算燃油量及超航程、超油箱或超座位等提示。
计划结果包含 TOD（下降顶点）与 TOC（爬升顶点）距离估算，并按航向提示 RVSM 半圆律高度层是否匹配及建议高度。起降机场可查询 METAR；相关风况和性能结果仅供模拟参考。
计算采用简化估算模型，不等同于真实签派、导航或飞行性能计算。

5. 航线收藏与历史
支持收藏当前航线并查看本地历史记录，便于快速调用常用计划。相关数据保存在当前浏览器的本地存储中；清除浏览器数据或更换设备后，记录可能无法保留。

6. 文件导出与导入
支持以下格式：
TXT：导出模拟飞行计划。
JSON：导出或导入航线、机场坐标、机型和参数工程数据。
KML：导出采样的大圆航线，也可导入外部 KML 航迹进行预览和粗略估算。
PNG：生成可视化签派卡图片，下载文件名使用航线首尾机场 ICAO 代码（ICAO-ICAO）。
KML 航迹会对首尾机场附近的长航段进行近场裁切，以便配合 RFS 的离场 / 进场处理；具体导入效果取决于目标软件。导入 KML 后的航程和油量为粗略估算，不代表飞行计划数据。
Windows Electron 客户端通过系统“另存为”对话框保存 PNG、KML、JSON 和 TXT；Android 客户端通过系统分享/保存面板交给用户选择目标应用。网页版和独立 HTML 仍使用浏览器下载。

7. 启动免责声明确认
首次打开程序时必须确认免责声明后方可继续使用。确认状态会保存在本地浏览器存储中，供之后打开时记忆；清除浏览器存储或更换浏览器后可能需要重新确认。
免责声明明确本程序仅用于 RFS 游戏模拟，不表达任何宗教或政治立场；国旗/地区旗只作机场地理识别，不表示对任何地区主权或政治地位的认可、否定或判断，并禁止将本程序及其输出用于真实飞行或现实航空运行决策。

🚀 使用方法
访问 GitHub Pages 在线使用：
https://fxn5c-0020.github.io/RFS-Route-Master/

下载仓库中的 `index.html`，使用现代浏览器打开，也可将仓库部署到 GitHub Pages。机场全库同步、在线地图、METAR 等联网功能需要网络连接。

📦 下载与构建
V4.0 Premium GitHub Release：
https://github.com/FXN5C-0020/RFS-Route-Master/releases/tag/v4.0.4

Release 提供以下三个发布资源：
`RFS-Route-Master-V4.0-Premium.html`：可直接在现代浏览器中打开的独立网页版本。
`RFS-Route-Master-V4.0-Premium.apk`：Android 测试安装包，采用 debug 签名，不是 Google Play 发布签名版本。Android 导出会调起系统分享/保存面板；需要选择文件管理器或其他目标完成保存。
`RFS-Route-Master-V4.0-Premium.exe`：Windows 安装版，当前构建未进行代码签名，Windows 可能显示未知发布者提示。

GitHub Actions 工作流位于 `.github/workflows/build.yml`。推送到 `main` 或手动触发时会构建网页、Android 和 Windows 版本；推送 `v4.*` 标签时会创建对应 GitHub Release。工作流构建产物也可从 GitHub Actions 对应运行记录的 Artifacts 下载。

本地开发需要 Node.js 22 或更新版本。网页构建命令：
```bash
npm ci
npm run build:web
```
Windows 安装包可在 Windows 环境中构建：
```bash
npm run build:windows
```
Android 项目由 Actions 在构建时通过 Capacitor 生成并同步，然后执行 debug 构建。项目未包含面向应用商店发布的 Android release keystore 或 Windows 代码签名证书。

🆕 V4.0 Premium 维护更新说明（v4.0.5）
1. 修复 Android WebView 中 Google 公开卫星瓦片因 `crossorigin` 属性导致的纯黑地图：Google 图层不再强制跨域 Canvas 读像素，同时保留瓦片加载失败时的自动回退。
2. 将底图健康检查超时从 7 秒缩短到 3.5 秒；当 Google 网络不可用时，会更快切换到 Esri 卫星、Esri 地形、OpenStreetMap 或离线 Canvas。
3. 网页、独立 HTML、Android APK 和 Windows 客户端均从同一份 `index.html` 构建，推送新版本标签后会同步生成修复后的配套资源。

🆕 V4.0 Premium 维护更新说明（v4.0.4）
1. 修复 Android 本地客户端黑屏漏判：不再把单纯的 `naturalWidth > 0` 当作图像正常，而是抽样检查当前活动瓦片像素；全黑/空白图块、跨域读取失败、连续请求失败或 7 秒内未得到足量有效瓦片时自动回退。
2. 地图菜单选择与实际活动图层保持同步，并在地图工具栏显示检测、有效瓦片及自动回退状态。
3. 保留五种地图模式：Google 卫星、Esri World Imagery 卫星、Esri World Topo、OpenStreetMap 街道图及离线 Canvas。OSM 和 Canvas 不是卫星影像。
4. 说明 Google 官方 Map Tiles API 需要用户自己的 API 密钥、计费项目和会话令牌；测试版本不包含这些凭证，Google 公开瓦片地址仅作尽力连接，无法承诺在所有 Android 网络上可用。

🆕 V4.0 Premium 维护更新说明（v4.0.2）
1. 修复启动时 ICAO 国家/地区代码映射表初始化顺序错误，避免主脚本中断导致 Android 与 GitHub Pages 停留在“正在初始化…”且机型控件未填充。
2. 修复 Windows/Electron 本地客户端导出：PNG、KML、JSON 和 TXT 使用安全的系统另存为对话框。
3. 修复 Android 本地客户端导出：文件经应用缓存交给系统分享/保存面板，不依赖公共 Documents 目录权限。
4. 在机场搜索、地图弹窗和航段代码前增加国家/地区旗标；读取机场 ISO 国家码，并为旧缓存和内置机场提供 ICAO 前缀回退。
5. 更新中英意免责声明和导出文件说明，明确旗帜仅作地理识别、不表达宗教政治立场或主权判断；本工具严禁用于真实航空运行。

⚠️ 已知限制
航线距离、航向、时间、油量、备降油量、TOD / TOC 与 RVSM 提示均为模拟用途的简化估算，结果可能与 RFS 实际表现或其他数据源不同。
机场数据库、在线地图、天气查询等联网功能受第三方服务可用性、网络连接和数据更新影响；离线 Canvas 地图不呈现真实地理与航空信息。
导入的 KML 只用于航迹预览与粗略计算，不会自动转换为经认证的航路、程序或导航数据。
Android APK 使用 debug 签名，Windows 安装版未签名；安装或运行时可能出现系统安全提示。
Android 分享面板需要用户选择接收或保存目标；若关闭面板且未选择目标，本次文件不会保存，请重新导出。

🛠️ 技术栈
HTML、CSS、JavaScript：单文件网页应用。
Leaflet：在线交互地图；Canvas：备用简化地图。
Capacitor：Android 应用封装。
`@capacitor/filesystem` 与 `@capacitor/share`：Android 缓存文件及原生分享/保存面板。
Electron 与 electron-builder：Windows 桌面应用及安装包构建。
GitHub Actions：自动构建、保存工作流产物及发布 GitHub Release。

📁 项目结构
```text
RFS-Route-Master/
├── index.html                  # 核心网页应用
├── package.json                # 构建脚本与依赖配置
├── capacitor.config.json       # Android 应用配置
├── electron/                   # Electron 主进程、受限 preload 与 Windows 构建配置
│   ├── main.cjs                # 安全 IPC、另存为对话框和窗口生命周期
│   └── preload.cjs             # 仅暴露导出接口
├── scripts/                    # Web 打包及 Android 原生导出桥接
│   ├── build-web.mjs
│   └── native-download.js
├── .github/workflows/build.yml # GitHub Actions 构建与发布流程
└── README.md                   # 项目说明文档
```

⚖️ 免责声明
本程序仅供 Real Flight Simulator（RFS）游戏及娱乐性质的模拟飞行使用，不涉及、表达或代表任何宗教或政治立场，也不与 RFS 官方或其开发商存在隶属、授权或合作关系。国旗/地区旗仅用于机场所在地区的地理识别，不表示对任何地区主权或政治地位的认可、否定或判断。
严禁将本程序及其生成的航线、距离、航向、油量、时间、天气信息、KML 航迹或签派卡用于真实飞行、真实导航、航空签派、飞行训练，或任何现实航空运行与安全决策。
本程序提供的机场、地图、天气及机型信息可能不完整、延迟或存在误差；所有性能与计算结果均为未经认证的模拟估算。使用者应自行遵守第三方数据与服务的适用条款，并对使用本程序产生的后果承担责任。

📌 当前版本
V4.0 Premium（维护版本 v4.0.4）
GitHub Pages：https://fxn5c-0020.github.io/RFS-Route-Master/
GitHub Release：v4.0.4

💬 反馈与贡献
欢迎通过 GitHub Issues 提交问题、建议或改进意见：
https://github.com/FXN5C-0020/RFS-Route-Master/issues

本项目为 RFS 玩家社区制作的非官方模拟工具，祝飞行愉快！
