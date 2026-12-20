# RFS Route Master v4.2.0.2 New Year Edition Repair Release Premium

![RFS Route Master V4.2.0 New Year Edition 项目介绍图](README-new-year-v420.png)

RFS Route Master is a local-first route planning assistant for **Real Flight Simulator (RFS)** players. It is delivered as a single-page web application and can also be packaged as a GitHub Pages site, standalone HTML file, Android debug APK, or Windows desktop application. All route, aircraft, fuel, weather and map results are for simulation and learning only.

## 中文摘要

RFS 航线大师是面向 Real Flight Simulator 玩家的本地优先模拟航线规划工具，提供机场检索、多段航线、机型参考、模拟油量、地图、METAR、KML/JSON/TXT/PNG 导出和四语言帮助。它不是真实航空导航、签派、训练或安全决策工具，所有输出均为简化模拟估算。

v4.2.0.2 是 v4.2.0.1 元旦版修复版的补丁版，仍以稳定 v4.1.0.6 HTML 源码为蓝图；内容和元旦功能保持不变，本次只修复本地管理、基础交互、边界计算、文案和发布完整性问题。

## v4.2.0.2 New Year Edition Repair Release

This is the New Year Edition based on the stable v4.1.0.6 HTML source. It adds a **全球新年航线 / Global New Year Route** card that randomly selects a cross-time-zone route from the bundled airport data, fills the planner, sets an `NY2027` callsign and shows the route scenario. The “查看内置数据” action reports the bundled airport count and explains the local-first behavior. This feature is for RFS simulation only and does not change real-world aviation data or decisions.

## v4.2.0.2 修复内容（元旦版修复补丁）

本版本不新增云端、账号、服务器或大型功能，保持 v4.2.0 元旦贺岁版的路线内容和 local-first 定位不变，重点修复以下基础体验：

- 历史记录和收藏改为移动端友好的本地管理弹窗，支持恢复、单条删除、清空和明确的空状态；兼容旧收藏与旧历史数据。
- 增加完整本地备份/恢复，包含当前工程、收藏、历史、语言和机场筛选设置；工程 JSON 仍保持旧格式兼容。
- 航路点支持单点删除；KML 导入明确为“预览”，不会误导为自动转换成可编辑航段。
- 跨国际日期变更线查询高空风时使用球面中点，避免经度平均造成错误中点。
- 机型推荐增加 8% 的保守航程余量：安全推荐、余量不足的极限候选和超过参考航程不可行分级显示；不会封杀仍在参考航程内的超长线，也不重复放大基础航线距离。燃油结果继续按基础飞行油、用户设置的额外余量和保底/备降油分项计算，不使用超级加倍。
- README、帮助文件、版本显示、GitHub Actions 资产名和 Release 描述统一标注本版本为元旦版修复补丁。

X-Plane 11 和 Microsoft Flight Simulator 用户可将 KML 作为路线参考，但本项目不提供原生 `.fms` 或 `.pln` 导出，也不宣称可直接导入两者。

## Version and safety notice

Use the latest release, **v4.2.0.2 New Year Edition Repair Release**. Versions `v4.0.0` through `v4.0.5` are not recommended because they may have serious map-rendering compatibility issues in some Android WebView and network environments, including black Google satellite tiles. Do not mix old HTML, APK, or Windows resources with the current release.

Version v4.2.0.2 is based on the v4.1.0.6 code line and keeps the stable Google tile-loading approach, online-preferred airport database, 49,355-record offline fallback, global multilingual city search, adaptive KML waypoint density and four-language help page. The New Year feature is local-first and intended for simulation testing.

The public version label, Git tag and release assets use **v4.2.0.2**. This is a repair revision of the New Year Edition; the New Year route content is unchanged. The release is based on the v4.1.0.6 code line. The internal `package.json` version remains semver-compatible `4.1.0` because electron-builder rejects four-part package versions; this is the same packaging compromise used by v4.1.0.1 and v4.1.0.2.

## What changed in v4.2.0

This release adds the New Year Edition feature while preserving the route/fuel model and airport database composition from v4.1.0.6.

1. **Empty alternate airport guard.** `resolveAirportCode("")` now returns `null` instead of resolving an empty string to a duplicate airport record such as `CA-1291`. A blank alternate field no longer produces a false alternate distance or reserve fuel.
2. **METAR QNH units.** The aviationweather.gov `altim` value is treated as hPa. Only values below 100 are treated as inHg and converted, preventing a roughly 34× QNH display error.
3. **Draft and JSON restoration.** `applyProjectSnapshot()` now preserves per-leg `cruiseAlt` and `waypoints`, with coordinate validation and a 50-waypoint cap. Saving a draft, reloading it, and exporting/importing JSON no longer discards the cruise altitude or route points.
4. **Default passenger count.** The initial value is now 120 instead of 180, avoiding an immediate seat warning when the default A220-100 (135 seats) is selected.
5. **Narrow-screen header.** Below 440 px the version badge is hidden and the brand is allowed to shrink without collapsing to zero width, so the product name remains visible at 390 px.
6. **Help button localisation.** The button now shows “帮助文档”, “Guida” or “Help” according to the selected language; the help pages no longer tell English readers to click a bilingual label that is not shown.
7. **New Year Edition and version labels.** The local Global New Year Route card generates a cross-time-zone simulation route, sets an `NY2027` callsign and shows bundled airport information. The header badge, page title, Open Graph/JSON-LD metadata, Electron window title, PNG dispatch card, PNG watermark, JSON snapshot and release workflow use v4.2.0.2.
8. **Site metadata.** Added `favicon.svg`, `apple-touch-icon.png`, `manifest.webmanifest`, `robots.txt`, `og-image.png` and Twitter/Open Graph image metadata; refreshed `sitemap.xml`.
9. **Release integrity.** GitHub Actions now publishes `SHA256SUMS.txt` alongside the HTML, APK, EXE and help files.
10. **Android application icon.** Replaced the default Capacitor blue launcher artwork with the RFS Route Master branded icon in the regular, round and adaptive Android launcher resources.
11. **KML export compatibility.** KML export follows the RFS five-leg flight-plan structure, leaves SID/STAR/APP terminal procedures to RFS, uses the community-compatible 25/40/55/70/80 point caps, and preserves valid short routes.
12. **Map preview lifecycle.** KML preview layers and Canvas points are cleared when the route changes or is cleared, so stale orange lines are not mistaken for alternate routes.
13. **Downloads and documentation.** Chrome uses the Save File Picker when supported, with the existing automatic-download fallback for other browsers. README, update notes and the in-app disclaimer continue to describe the simulation-only scope, third-party services, local storage, warranty limits and GPL-3.0 licensing. This README starts with the project introduction image.

### Maintenance boundaries carried forward from v4.1.0.6

These items require a product decision or a larger change and are left for a later release:

- The multi-leg fuel model still uses per-leg reserve fuel and displays the maximum single-leg take-off fuel in the OFP. The PNG dispatch card sums leg block fuels. The correct semantics depend on whether an RFS multi-leg flight refuels at intermediate stops.
- The bundled airport database still contains duplicate records, synthetic `XX-0000` identifiers and five `customNew` planned airports. Deduplication and a reproducible data pipeline are not part of this maintenance release.
- METAR still uses the public aviationweather.gov endpoint, which does not send CORS headers in a browser. A proxy or a CORS-enabled provider is required for browser use.
- The 8.3 MB single-file architecture, startup CSV synchronisation and missing IndexedDB read path are unchanged.

## Important: third-party services, copyright and data handling

This project is local-first, but some optional features use external services. The following third-party services and data sources may be referenced by the application:

- **Google satellite tiles**: used by the Google Satellite map layer through public tile URLs. This is not the official Google Maps Tile API. Google controls the relevant service, content, terms and availability. Users who require the official API must use their own Google Cloud project, billing configuration, API key and session token.
- **Esri World Imagery and Esri World Topo**: used for satellite and topographic map layers. Esri controls the relevant map content, attribution requirements, service terms and availability.
- **OpenStreetMap**: used as an online street-map layer. OpenStreetMap data and tile services are provided under their respective licences and usage policies. The application does not guarantee tile availability or unrestricted use of third-party tile servers.
- **OurAirports**: used as the preferred online airport-data synchronisation source when network access is available. The bundled 49,355-record dataset remains the local fallback. OurAirports controls its own data publication, coverage, update schedule and service availability.
- **GeoNames**: used for available Chinese and Italian alternate city names in the multilingual search index. GeoNames data is used under the Creative Commons Attribution 4.0 licence; GeoNames controls its own database, coverage and update status. Attribution and licence links should be preserved when redistributing derived data.
- **Public METAR and upper-air wind services**: used when the user requests weather or wind information. The relevant provider controls the returned data, rate limits, logs, service terms and availability. Coverage and freshness are not guaranteed.

Third-party names, trademarks, maps, airport records, weather data, icons, fonts and other materials remain the property of their respective owners. RFS Route Master does not claim ownership of third-party content and is not affiliated with, authorised by or endorsed by RFS, its developer, Google, Esri, OpenStreetMap, OurAirports, GeoNames or any weather-data provider. Third-party content is used only within the intended simulation, educational and reference context and remains subject to the relevant provider's licence, attribution requirements and terms of service. If a rights holder identifies a copyright, trademark, licence or attribution concern, please use the repository's public issue or contact channel so the item can be reviewed and, where appropriate, corrected or removed.

The application does not operate a developer-owned cloud user database for the purposes of this project and does not intentionally collect or upload names, passwords, contacts, payment information or other personal information unrelated to the simulation features. Favourites, recent routes, drafts, language preferences and disclaimer acknowledgement status may be stored in local browser storage or application data on the current device. They are not guaranteed to sync to the developer and may be lost when site data is cleared, the application is uninstalled or the device is changed.

When a user chooses an online airport, map, weather or other network feature, the relevant request may be sent to the corresponding third-party service. Those providers may process request information under their own privacy policies, logging rules, network protocols and terms of service. RFS Route Master cannot control the retention period, processing method, jurisdiction or availability of those third-party services. Do not enter passwords, identity-document numbers, payment details, precise home addresses or other unnecessary sensitive personal information into search fields, notes, drafts or exported project content.

## Full disclaimer

### 1. Simulation-only scope

RFS Route Master is an unofficial community tool for the Real Flight Simulator (RFS) game. It is intended only for simulation, entertainment, educational use and route-planning reference. It is not official RFS software and is not affiliated with, authorised by or endorsed by RFS or its developer.

This project does not provide real-world flight navigation, flight dispatch, flight training, airspace assessment, weather advice, aircraft-performance advice, operational control or aviation-safety advice. Never use this software or its generated routes, coordinates, aircraft values, fuel values, weather data, KML, JSON, TXT, PNG or dispatch-card files for real flights, real navigation, aviation dispatch, flight training, official documentation or any real-world safety decision.

### 2. Estimates and no warranty

Airport, route, waypoint, map, weather, aircraft, fuel and geographic information may be incomplete, delayed, outdated, inaccurate, unavailable or unsuitable for a particular simulation scenario. Calculations are simplified simulation estimates and are not certified aircraft-performance, fuel-planning, navigation or dispatch calculations. Exported files are generated for RFS simulation and personal reference only and must not be treated as real aviation documents.

The software and its outputs are provided “as is” and “as available”, without any express or implied warranty, including but not limited to merchantability, fitness for a particular purpose, accuracy, availability or non-infringement. The maintainers do not guarantee that the application will be error-free, uninterrupted, secure or compatible with every browser, device, RFS version or third-party service.

### 3. Third-party services and content

The online services listed above are controlled by their respective providers and may change, restrict access, impose rate limits, require attribution, collect technical request information or become unavailable. The offline Canvas map is a visual fallback only. It does not represent authoritative terrain, borders, airspace, navigation facilities, procedures or current geographic information. Users should independently review information before use and should use the tool only within its stated simulation and educational scope.

Third-party licences and terms are independent of this project's GPL-3.0 licence. Nothing in this repository grants rights to Google, Esri, OpenStreetMap, OurAirports, GeoNames, RFS or any weather provider's content, trademarks or services.

### 4. Privacy and local data

The application does not intentionally collect personal information or operate a developer cloud account system. Favourites, drafts, history, language choice and disclaimer acceptance are stored locally. Online requests may be logged by the selected third-party provider. Users are responsible for the content they enter into search fields, notes, drafts or exported files and should avoid sensitive personal information.

### 5. Licence, source and contact

The application source code is licensed under **GPL-3.0**; see [LICENSE](LICENSE). The source repository is <https://github.com/FXN5C-0020/RFS-Route-Master>. The GPL licence covers this project's code, not third-party data, map tiles, trademarks or services. For bug reports, attribution questions or removal requests, open an issue in the repository.

### 6. Exported files and acceptance

TXT, JSON, KML and PNG files are convenience outputs for simulation and personal reference. They may contain callsigns, route data or other information entered by the user; review them before sharing. By using the application, the user confirms that they understand these limitations and will not use the application or its outputs for real-world aviation operations. This README is a product-use notice, not a guarantee that third-party content is error-free or continuously available, and it is not formal legal advice.

## Current release

- Version: **v4.2.0 New Year Edition**
- GitHub Pages: <https://fxn5c-0020.github.io/RFS-Route-Master/>
- Repository: <https://github.com/FXN5C-0020/RFS-Route-Master>
- Supported environments: modern browsers, Android and Windows
- Interface languages: Simplified Chinese, Italian, English (US) and English (UK)
- Release assets: standalone HTML, Android debug APK, Windows installer/portable EXE, four help TXT files and `SHA256SUMS.txt`

## Features

### Route planning

Search airports by four-letter ICAO code, three-letter IATA code or airport name. Build multi-leg routes, swap airports, add a return leg, undo changes, clear the route, select airports on the map, and add custom latitude/longitude waypoints. The interface is designed around the common RFS limit of five legs; exceeding that reference limit produces a notice without blocking simulation planning.

The planner estimates great-circle distance and initial bearing, supports per-leg cruise altitude, and can show route bounds and map positioning.

### Bundled airport database

The HTML file includes **49,355 global airport records** as an immediate fallback. When a network is available, the application starts with the bundled data and then synchronises the full OurAirports database in the background, switching to the online dataset when it succeeds. With no network, the bundled local dataset remains available for airport search, route planning and map markers.

### Maps

Five map modes are available:

1. **Google Satellite** using public Google satellite tile URLs.
2. **Esri World Imagery** as a satellite alternative.
3. **Esri World Topo** for terrain, roads and place names.
4. **OpenStreetMap** as a street-map fallback.
5. **Offline Canvas** for a simplified vector map without online tiles.

Google, Esri and OpenStreetMap tiles require network access. The current loader uses tile-load and tile-error signals rather than reading Google image pixels through Canvas. If a layer fails, the application can fall back through the available online layers and then to Canvas. The public Google tile URL is not the official Google Maps Tile API; users who need the official API must provide their own Google Cloud project, billing configuration, API key and session token.

### Aircraft database and recommendations

Select a manufacturer, family and aircraft model to view simulated reference range, cruise speed, hourly fuel burn, fuel capacity and seats. The smart recommendation tool compares route distance, passenger count and aircraft capability.

Aircraft figures are simulation estimates and are not official RFS parameters or certified real-aircraft performance data.

### Flight planning and fuel estimates

Configure callsign, passengers, cargo, cruise altitude, cruise speed, wind component, detour factor, fuel-burn correction, extra contingency fuel, alternate reserve, alternate airport, climb rate and descent rate. Results include leg distance, initial bearing, estimated time, reference fuel, maximum single-leg take-off fuel, range and tank notices, seat notices, TOC, TOD and RVSM guidance.

These calculations are simplified simulation estimates, not real dispatch, navigation, training or flight-performance calculations. The OFP's “maximum per-leg take-off fuel” and the PNG dispatch card's per-leg sum are different summaries; see “Known limitations” before comparing them.

### METAR and upper-air wind

The application can query METAR for selected departure and arrival airports and can request upper-air wind data near a route through public services. Results depend on network connectivity, service availability and airport coverage. Browser METAR requests may fail when the public provider does not return CORS headers; this is a known limitation, not a calculation error.

### Favourites, history and files

Favourites, recent route history and drafts are stored locally on the current device or browser profile. They may be lost after clearing browser data, changing devices or uninstalling the application.

Supported file operations include TXT dispatch-card export, JSON project export/import, RFS KML export, KML import and preview, and PNG dispatch-card export. Windows uses the system save dialog; Android hands files to the system share/save panel.

### Help and language switching

The top-right **Help / 帮助文档 / Guida** button opens an independent help page with a return button. The in-app guide covers first launch, airport search, multilingual aliases, route editing, map waypoints, aircraft selection, fuel planning, METAR, upper-air wind, file import/export and troubleshooting. The language selector is labelled **Languages** and supports Simplified Chinese, Italian, English (US) and English (UK). A bundled global city-alias index is also used for airport search. It includes the OurAirports municipality name plus GeoNames Chinese and Italian alternate names where available, so queries such as 洛杉矶, Los Angeles, Los Ángeles, Roma and Londra can resolve to the corresponding airports. Four matching plain-text help files are included under `resources/help/` and are uploaded as direct v4.1.0.6 Release assets with the ASCII names `Help-Chinese.txt`, `Help-Italiano.txt`, `Help-English-US.txt` and `Help-English-UK.txt`.

## Known limitations in v4.1.0.6

These are acknowledged and intentionally outside this maintenance release:

- **Multi-leg fuel semantics.** The OFP labels its fuel figure as “maximum per-leg take-off fuel”, while the PNG dispatch card sums each leg's block fuel. If an RFS flight does not refuel at intermediate stops, the correct total should include trip fuel for all legs plus one final reserve/alternate allowance, not one reserve per leg. This needs a product decision and a single `computePlan()` source before it is changed.
- **Airport data quality.** The 49,355-record fallback includes 42,794 small airports, 38,565 records without IATA codes, 16,806 synthetic `XX-0000` identifiers, four `(Duplicate)` names and five `customNew` planned airports. Deduplication, planned-airport separation and a reproducible data pipeline are deferred.
- **METAR CORS.** The public aviationweather.gov endpoint does not send browser CORS headers, so the METAR buttons may show “Failed to fetch” on GitHub Pages. A small proxy or a CORS-enabled provider is required.
- **Performance.** `index.html` is about 8.3 MB because the airport and city-alias arrays are embedded; every online startup attempts a large CSV synchronisation on the main thread. IndexedDB is written but not read. Data externalisation, IndexedDB reads, a seven-day sync interval and a Web Worker remain future work.
- **Release signing.** The Android artifact is a debug APK and the Windows EXE is unsigned. SHA-256 checksums are published, but they do not replace code signing.

## Platform resources

GitHub Actions builds the same `index.html` into three platform resources when a `v4.*` tag is pushed:

- Standalone HTML for modern browsers.
- Android debug APK, not a Google Play release-signed build.
- Windows installer/portable executable, currently unsigned.

The web entry point remains `index.html`; the generated `www/` directory is a build output and is not the source of truth. The build script copies the favicon, PWA icons, manifest and Open Graph image into `www/` for Electron and Android packaging.

## Release notes

### v4.2.0 New Year Edition

1. Published the New Year Edition as **v4.2.0**, based on the stable v4.1.0.6 code line.
2. Guarded empty alternate input in `resolveAirportCode()`; blank no longer resolves to `CA-1291` or a duplicate airport record.
3. Treated METAR `altim` as hPa and converted only values below 100 from inHg.
4. Preserved per-leg `cruiseAlt` and validated `waypoints` through draft and JSON round-trips.
5. Changed the default passenger count from 180 to 120 to avoid an immediate seat warning on the default A220-100.
6. Hid the version badge below 440 px and allowed the brand to shrink without collapsing; localised the Help button; updated the PNG card and watermark to v4.2.0.
7. Added favicon, apple-touch icon, web manifest, Open Graph/Twitter image metadata, `robots.txt` and a refreshed sitemap.
8. Published `SHA256SUMS.txt` with the release and expanded README/update notes/disclaimer.
9. Kept the multi-leg fuel model, airport database composition, METAR endpoint and single-file architecture unchanged.

### v4.1.0.2 repair release

1. Published the known-issues repair release as **v4.1.0.2**.
2. Fixed KML export names to use the first departure ICAO and final arrival ICAO in the form `<DEP>-<ARR>.kml`.
3. Made KML waypoint density adaptive: short routes use about 15–25 coordinate points, while long routes use about 30–50 points; the first and last route points are preserved.
4. Kept online database synchronisation as the preferred source while preserving the bundled 49,355-airport offline fallback and global multilingual city search.
5. Strengthened the four-language in-app Help page with step-by-step operation, troubleshooting, file-export guidance, copyright and data-handling notes.
6. Added four detailed tutorial TXT files to `resources/help/` and the v4.1.0.2 Release assets: `Help-Chinese.txt`, `Help-Italiano.txt`, `Help-English-US.txt` and `Help-English-UK.txt`.
7. Preserved all v4.1.0.1 features and the removal of the temporary New Year test feature.

### v4.1.0 base release notes

1. Promoted the local full-database build to the main application entry point.
2. Bundled 49,355 global airport records for immediate startup and offline fallback; prefer the online full database when available. Added a global city-alias index covering the online airport identifiers for English, Chinese and Italian search terms.
3. Added the independent four-language help page and a visible Languages label beside the selector.
4. Preserved the stable map loading and fallback behavior from v4.0.6.
5. Preserved route planning, aircraft selection, recommendations, fuel estimation, METAR, upper-air wind, favourites, history and file import/export.
6. Removed the temporary Global New Year test card, random New Year route generator and related help content from the release build.
7. Added four plain-text help resources with language-specific titles under `resources/help/`.
8. Rewrote the project README and release notes in English in preparation for broader international use.
9. Kept the release local-first and did not add custom airport compatibility pop-ups or runway checks; RFS remains responsible for its own aircraft/airport compatibility decisions.

## Build

Requirements: Node.js 22 or newer.

```bash
npm ci
npm run build:web
```

Build the Windows package:

```bash
npm run build:windows
```

Android projects are generated and synchronised by GitHub Actions using Capacitor, then the branded launcher icon is installed into every Android density bucket before debug APK assembly. The repository does not contain a Google Play release keystore or Windows code-signing certificate.

## Verification

The v4.1.0.6 source was checked with:

```bash
npm ci
npm run build:web
node --check electron/main.cjs
```

The GitHub Actions workflow rebuilds the standalone HTML, Android APK and Windows EXE from the tagged commit, uploads the four help files and publishes `SHA256SUMS.txt`. Checksums are generated from the exact files attached to the release; they do not replace code signing.

## Disclaimer quick reference

The complete third-party, copyright, data-handling and use-limit disclaimer appears near the top of this README under **Full disclaimer**. In short, this is an unofficial simulation-only tool; its data and calculations may be inaccurate or unavailable; online services are controlled by their respective providers; and neither the application nor its exported files may be used for real-world aviation purposes. If you do not agree, do not use the application.
