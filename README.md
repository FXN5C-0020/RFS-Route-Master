# RFS 航线大师 V4.0 Premium

面向 Real Flight Simulator（RFS）玩家的航线规划辅助工具。项目核心仍是单文件网页 `index.html`，可直接在现代浏览器打开；GitHub Actions 也会将同一页面封装为 Android APK、Windows EXE，并发布独立 HTML 构建产物。

## 主要功能

- ICAO、IATA 或机场名称检索；支持多段航线编辑、地图选点和大圆航线显示。
- 机型筛选与推荐，以及航程、飞行时间、油量等模拟估算。
- TOD/TOC、RVSM 高度层提示、航线收藏与历史等 V4 功能（具体以应用内当前实现为准）。
- TXT、JSON、KML 导入导出，并可生成签派卡 PNG；图片按航线首尾机场 ICAO 命名。
- 启动时显示强制免责声明确认；确认状态保存在本地浏览器存储中。
- 地图缩小时可分别控制大型枢纽和小型机场的显示，便于避免密集机场标记遮蔽枢纽。

机场库与在线底图等功能需要网络。Canvas 离线地图为简化示意图，不代表真实地形、空域或导航设施。机型和性能数据均为模拟参考值。

## 使用方式

- **网页：** 下载仓库中的 `index.html`，使用现代浏览器打开。
- **HTML 构建产物：** GitHub Actions 成功后，在对应 workflow run 的 Artifacts 下载 `rfs-route-master-html`。
- **Android：** 下载 `rfs-route-master-android-apk` artifact 中的 `app-debug.apk`，用于测试安装。该 APK 由 Android Gradle debug 配置签名，**不是 Google Play 发布签名版本**。
- **Windows：** 下载 `rfs-route-master-windows-exe` artifact，内含 NSIS 安装程序及 portable 便携版 EXE。当前为未签名构建，Windows 可能显示来自未知发布者的提示。

## GitHub Actions

工作流位于 `.github/workflows/build.yml`，在推送到 `main` 或手动触发时分别执行网页、Android 和 Windows 构建，并将结果作为 workflow artifacts 保存。仓库不包含签名密钥；如需面向应用商店或公开发布，应配置自己的 Android release keystore 与 Windows 代码签名证书，并在 GitHub Secrets 中妥善保存。

## 本地开发与构建

需要 Node.js 22 或更新版本；Android 构建还需要 Java 21、Android SDK 和 Gradle 所需组件。

```bash
npm ci
npm run build:web
```

生成的 `www/index.html` 是 Capacitor/Electron 使用的网页副本。Windows EXE 可在 Windows 环境构建：

```bash
npm run build:windows
```

Android 项目由 Actions 在构建时通过 Capacitor 生成并同步，然后运行 `assembleDebug`。

## 免责声明

本程序仅用于 RFS（Real Flight Simulator）游戏及娱乐性质的模拟飞行，不涉及、表达或代表任何宗教或政治立场，也不与 RFS 官方及其开发商存在隶属或合作关系。禁止将本程序及其生成的航线、距离、油量、时间、天气或签派卡用于真实飞行、真实导航、航空签派或任何现实航空运行决策。所有性能与计算数据均为非认证的模拟估算，使用者须遵守机场数据、地图服务及其他第三方资源的适用条款。
