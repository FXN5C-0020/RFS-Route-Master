# ✈️ RFS 航线大师 V4.0 Premium

面向 **Real Flight Simulator（RFS）玩家**的航线规划辅助工具。项目以单文件网页应用为核心，可构建为 GitHub Pages 网页、独立 HTML、Android APK 和 Windows 客户端。所有航线、性能、燃油、气象和地图结果仅供模拟娱乐与学习参考。

## ⚠️ 重要版本安全与兼容性警告

请务必使用最新版 **v4.0.6**。`v4.0.0` 至 `v4.0.5` 的网页、独立 HTML、Android APK 和 Windows 资源存在重大地图渲染兼容性风险：在部分 Android WebView 或特定网络环境中，Google 卫星瓦片可能被错误处理为黑色或导致地图无法使用。旧版资源不再建议继续使用，也不要将旧版 APK、EXE 或独立 HTML 与最新版混用。

本次 v4.0.6 已将 Google 地图加载恢复为稳定的瓦片加载方式，不再使用会触发 Android WebView 跨域安全限制的 Canvas 像素检测，同时保留新版的 Esri 卫星、Esri 地形、OpenStreetMap 和离线 Canvas 备用模式。请从 [v4.0.6 Release](https://github.com/FXN5C-0020/RFS-Route-Master/releases/tag/v4.0.6) 下载对应平台的最新版资源。

## 当前版本

- 版本：**v4.0.6**
- GitHub Pages：<https://fxn5c-0020.github.io/RFS-Route-Master/>
- 最新 Release：<https://github.com/FXN5C-0020/RFS-Route-Master/releases/tag/v4.0.6>
- 适用平台：现代浏览器、Android、Windows

## 功能介绍

### 航线规划

程序支持通过 ICAO 四字代码、IATA 三字代码或机场名称搜索机场，并支持连续多航段航线。用户可以添加、交换、追加返程、撤销和清空航段，也可以为航段设置独立巡航高度。RFS 单次计划通常参考最多 5 个航段；超过时会提示，但不会阻止模拟规划。

程序使用球面大圆算法估算航段距离和初始航向，可在地图上添加自定义经纬度航路点、从地图选择机场、定位整条航线和切换全屏地图。地图工具栏支持隐藏大型枢纽、隐藏小型机场和高亮预开业机场。

### 地图与机场数据

程序内置机场数据库，并可从外部机场数据源同步全球机场。机场搜索建议、地图弹窗和航段列表会显示机场代码、名称、城市以及国家或地区识别信息。机场数据同步失败时，程序仍保留内置机场数据供离线或弱网环境使用。

地图提供五种模式：

1. **Google 卫星图**：使用公开 Google 卫星瓦片地址，默认优先加载。
2. **Esri World Imagery**：卫星影像备用图层。
3. **Esri World Topo**：地形、道路和地名探索图。
4. **OpenStreetMap**：街道地图备用图层，不是卫星影像。
5. **Canvas 离线矢量图**：不加载在线瓦片，只绘制简化经纬网和机场位置。

Google、Esri 和 OpenStreetMap 在线瓦片都依赖网络。最新版采用稳定的 `tileload` / `tileerror` 瓦片加载检测，不读取 Google 图片的 Canvas 像素；当前图层请求失败时，会按 Google 卫星、Esri 卫星、Esri 地形、OpenStreetMap、Canvas 的顺序自动回退。Leaflet 资源加载失败时也会进入 Canvas 备用模式。

Google 公开瓦片地址不是 Google 官方 Map Tiles API。官方 Map Tiles API 需要使用者自行准备 Google Cloud 项目、计费配置、API Key 和 Session Token，本项目没有代持这些凭证，因此 Google 图层是否可用仍取决于设备网络、网络区域和第三方服务状态。

### 飞机数据库与智能推荐

程序内置多个制造商、系列和机型的模拟参考数据，支持按制造商、系列和具体机型筛选。机型信息包含参考最大航程、巡航速度、小时油耗、燃油容量上限和座位数。程序可以根据航段距离、乘客人数和机型能力给出模拟用途的智能推荐。

这些数据不是 RFS 官方实时参数，也不是经过认证的真实飞机性能数据。

### 模拟飞行计划与燃油估算

用户可以设置航班号、乘客、货物、巡航高度、巡航速度、平均风分量、绕飞系数、油耗修正、额外机动油、备降保底油、指定备降场、爬升率和下降率。

计算结果包括航段距离、初始航向、预计飞行时间、参考燃油、最大单段起飞油量、航程和油箱提示、座位提示，以及 TOC、TOD 和 RVSM 高度层建议。所有计算都是简化模拟估算，不等同于真实签派、导航、训练或飞行性能计算。

### METAR 与高空风

程序可以根据已选出发和到达机场查询 METAR，也可以通过公共接口获取航路附近指定高度层的高空风，并将估算的顺逆风分量写入运行参数。天气和风场数据受公共接口、网络和机场可用性影响，仅供模拟参考。

### 收藏、历史和工程文件

程序支持在本机保存航线收藏和最近航线历史。数据保存在当前浏览器或客户端本地存储中，更换设备、清理浏览器数据或卸载应用后可能丢失。

支持以下文件功能：

- 导出 TXT 模拟放行单。
- 导出和导入 JSON 工程文件，保存航段、航路点、机型和运行参数。
- 导出 RFS KML 航迹，并导入外部 KML 进行航迹预览和粗略距离、燃油估算。
- 导出 PNG 签派卡。
- Windows 客户端通过系统另存为对话框保存文件。
- Android 客户端通过系统分享或保存面板交给用户选择目标应用。

KML 航迹会对首尾机场附近的长航段进行终端区近场裁切，中间经停点保持完整；具体导入效果取决于 RFS 和目标软件。

### 多语言与移动端界面

页面提供简体中文、意大利语、英语（美国）和英语（英国）界面。移动端支持分屏、航线参数和全屏地图三种视图，并针对触控输入、地图拖动、缩放和机场点选进行了适配。

## 三平台资源

每次推送 `v4.*` 标签后，GitHub Actions 会使用同一份 `index.html` 生成三类配套资源：

- `RFS-Route-Master-V4.0-Premium.html`：独立网页文件，可在现代浏览器中直接打开。
- `RFS-Route-Master-V4.0-Premium.apk`：Android debug APK，不是 Google Play 发布签名版本。
- `RFS-Route-Master-V4.0-Premium.exe`：Windows 安装版，当前未进行代码签名，Windows 可能显示未知发布者提示。

v4.0.6 的三平台资源统一包含本次 Google 地图兼容性修复。不要继续使用 v4.0.0 至 v4.0.5 的旧资源。

## v4.0.6 更新说明

1. 融合稳定旧版 Google 地图初始化方式与新版多图层架构。
2. 恢复旧版 Google 卫星瓦片 URL 和普通图片加载方式。
3. 移除会触发部分 Android WebView 跨域限制的 Canvas 像素读取和全黑像素判定。
4. 保留 Esri 卫星、Esri 地形、OpenStreetMap 和 Canvas 离线模式。
5. 保留地图状态提示、瓦片加载错误检测和自动回退逻辑。
6. 统一更新 GitHub Pages、独立 HTML、Android APK 和 Windows 安装版。
7. 明确标记 v4.0.0 至 v4.0.5 存在重大地图兼容性风险，提示用户升级到 v4.0.6。

## 构建方法

需要 Node.js 22 或更新版本：

```bash
npm ci
npm run build:web
```

构建 Windows 安装包：

```bash
npm run build:windows
```

Android 项目由 GitHub Actions 通过 Capacitor 生成和同步，然后构建 debug APK。项目不包含 Google Play release keystore 或 Windows 代码签名证书。

## 已知限制与免责声明

本工具专为 RFS 等飞行模拟游戏和航空爱好者设计，不与 RFS 官方或其开发商存在隶属、授权或合作关系。严禁将本程序及其生成的航线、坐标、性能、燃油、气象、KML、PNG 或放行数据用于真实飞行、真实导航、航空签派、飞行训练或任何现实航空安全决策。

机场数据、地图、气象和机型资料可能不完整、延迟、过时或存在误差。在线地图和公共接口受第三方服务条款、网络状态和区域可用性影响。离线 Canvas 地图不代表真实地形、国界、空域或导航设施。所有飞机性能和航线计算均为未经认证的模拟估算。

首次打开程序需要确认免责声明。确认状态只保存在当前设备本地，不会上传。

## 项目结构

```text
RFS-Route-Master/
├── index.html                  # 核心单文件网页应用
├── package.json                # 构建脚本、版本和依赖
├── capacitor.config.json       # Android 配置
├── electron/                   # Windows Electron 主进程与 preload
├── scripts/build-web.mjs       # 网页构建
├── scripts/native-download.js  # Android 文件分享桥接
├── .github/workflows/build.yml # 三平台构建和 Release 发布
└── README.md                   # 项目说明和版本记录
```

本项目为 RFS 玩家社区制作的非官方模拟工具，仅供模拟娱乐参考。
