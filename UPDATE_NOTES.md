# RFS Route Master v4.2.0.2 Update Notes

## v4.2.0.2 New Year Edition Repair Patch

This patch release continues the v4.2.0 New Year Edition repair line. New Year route content remains unchanged.

- Added an 8% conservative range margin to aircraft recommendation only; the margin is not multiplied into the route distance or fuel calculation a second time.
- Kept the existing single-pass fuel model and displayed basic trip fuel, user-selected extra reserve and reserve/alternate fuel as separate components.
- A321XLR-style edge-of-range routes are now identified as marginal when planned distance exceeds the conservative usable range.
- Updated public version labels, help assets, README and Release assets to v4.2.0.2.

# RFS Route Master v4.2.0.1 Update Notes

## v4.2.0.1 New Year Edition Repair Release

This is the repair revision of the v4.2.0 New Year Edition. The New Year route content, v4.1.0.6 blueprint and local-first scope remain unchanged.

- Replaced the alert-only recent-route view with a mobile-friendly local manager for favourites and history, including restore, single-item delete, clear-all and empty states.
- Added complete local backup/restore for the current project, favourites, history, language and airport filters; legacy project JSON remains compatible.
- Added individual waypoint deletion and clarified KML import as preview-only; it does not convert tracks into editable legs.
- Fixed upper-wind midpoint lookup across the international date line with a spherical midpoint.
- Updated public version labels, README, help assets, workflow filenames and Release text to identify this as the New Year Edition repair release.
- X-Plane 11 and MSFS remain KML-reference users only; no native `.fms` or `.pln` export is provided.

# RFS Route Master v4.2.0 Update Notes

## v4.2.0 New Year Edition

- Based on the v4.1.0.6 HTML source and release process.
- Added the local **全球新年航线 / Global New Year Route** card.
- Added random cross-time-zone New Year route generation using bundled airport records.
- The generated route fills the existing planner, sets an `NY2027` callsign and displays the selected New Year scenario.
- Added local bundled-airport information for the test feature; online maps and weather remain subject to network availability.
- Preserved the v4.1.0.6 map, KML, fuel, airport, multilingual and simulation-only behavior.

# RFS Route Master v4.1.0.6 Update Notes

## v4.1.0.6 KML and map repair

This repair release keeps the v4.1.0.5 release process and adds focused KML and map fixes.

- KML export follows the RFS official five-leg flight-plan structure; SID, STAR and APP terminal procedures remain selected in RFS.
- The 28 NM terminal-area trim is treated as a compatibility convention, not an official RFS coordinate limit.
- Community-compatible KML point caps are 25 / 40 / 55 / 70 / 80 points by total route distance, while short routes remain valid `LineString` files.
- KML preview layers and Canvas points are cleared when routes change or are cleared, preventing stale orange lines from being mistaken for alternate routes.
- Chrome uses the Save File Picker when supported; other browsers retain the existing automatic-download fallback.

## v4.1.0.6 icon refresh

The v4.1.0.6 icon uses the supplied globe, airplane, route and location-pin design. It removes the baked-in black rounded corners and keeps the full-bleed artwork suitable for Android launcher masks across Pixel, Samsung and Xiaomi devices.

## Android launcher icon correction

The v4.1.0.6 Android build replaces the default Capacitor launcher artwork with the RFS Route Master branded icon. The regular, round and adaptive launcher resources are generated for all Android density buckets during GitHub Actions before the APK is built.

The web/PWA icon files remain unchanged: `favicon.svg` is used by browsers, while the PNG resources serve PWA and mobile platforms.

# RFS Route Master v4.1.0.3 Update Notes

## v4.1.0.3 low-risk maintenance release

This maintenance release follows v4.1.0.2 and deliberately avoids changes to the route/fuel model, the airport database composition and the network architecture. It focuses on small correctness fixes, version consistency, release integrity and documentation.

- **Empty alternate airport:** `resolveAirportCode("")` now returns `null`; a blank alternate field no longer resolves to `CA-1291` or another duplicate record and no longer produces a false alternate distance/reserve.
- **METAR QNH:** `altim` is treated as hPa. Values below 100 are treated as inHg and converted; values such as 1024.8 are displayed as 1025 hPa instead of being multiplied by 33.8639.
- **Draft/JSON round-trip:** `applyProjectSnapshot()` now keeps per-leg `cruiseAlt` and validated `waypoints` (maximum 50 per leg). Draft reload and JSON import no longer silently drop these fields.
- **Default passengers:** changed from 180 to 120, so the default A220-100 (135 seats) does not trigger an immediate seat warning on first calculation.
- **Narrow-screen header:** below 440 px the version badge is hidden and the brand can shrink without collapsing to zero width; the product name remains visible at 390 px.
- **Help button:** localised as “帮助文档”, “Guida” or “Help”; help-page instructions now refer to the label that is actually shown.
- **Version labels:** header badge, title, Open Graph/JSON-LD, Electron window title, PNG dispatch card, PNG watermark, JSON snapshot and GitHub Actions release assets now use v4.1.0.3. The internal `package.json` version remains `4.1.0` for electron-builder semver compatibility.
- **Site metadata:** added `favicon.svg`, `apple-touch-icon.png`, `manifest.webmanifest`, `robots.txt`, `og-image.png` and Open Graph/Twitter image metadata; refreshed `sitemap.xml`.
- **Release integrity:** the workflow now publishes `SHA256SUMS.txt` alongside the HTML, APK, EXE and help files.
- **Documentation:** README, update notes and the in-app disclaimer now describe simulation-only scope, third-party services, local storage, warranty limits and GPL-3.0 licensing more explicitly.

### Known limitations intentionally unchanged

- Multi-leg fuel semantics: the OFP shows maximum per-leg take-off fuel while the PNG card sums leg block fuels. A correct total depends on whether RFS multi-leg flights refuel at intermediate stops; this needs a product decision and a single `computePlan()` source.
- Airport database quality: duplicate records, synthetic `XX-0000` identifiers and five `customNew` planned airports remain; deduplication and a reproducible data pipeline are deferred.
- METAR CORS: the public aviationweather.gov endpoint does not return browser CORS headers; a proxy or CORS-enabled provider is still required.
- Performance: the 8.3 MB single-file build, startup CSV synchronisation and unused IndexedDB read path are unchanged.

## v4.1.0.2 KML repair release

This repair release addresses KML export compatibility and naming.

- KML filenames now explicitly use the first departure ICAO and final arrival ICAO: `<DEP>-<ARR>.kml`.
- KML waypoint density is now adaptive: short routes use about 15–25 coordinate points, medium routes about 25–35, and long routes about 30–50, preserving the first and last route points.
- Research against the official RFS Wiki found that RFS documents custom waypoint support and a maximum of five flight-plan legs, but does not publish a fixed KML coordinate limit. The 15-point cap is therefore a conservative compatibility policy, not an official RFS limit.
- KML remains standard XML with `LineString` coordinates in longitude, latitude, altitude order.
- Strengthened the in-app Help page in Simplified Chinese, Italian, English (US) and English (UK) with step-by-step operation, troubleshooting, file handling, copyright and data-handling guidance.
- Added four detailed tutorial text files to the release assets with ASCII filenames: `Help-Chinese.txt`, `Help-Italiano.txt`, `Help-English-US.txt` and `Help-English-UK.txt`.

## v4.1.0.1 repair release

This is the known-issues repair release after v4.1.0.

- Added global multilingual airport-city search using English, Simplified Chinese and Italian city terms where alternate names are available, while retaining the English municipality fallback for every airport record.
- Preserved online-preferred OurAirports synchronisation and the bundled 49,355-airport offline database.
- Synchronized the v4.1.0.1 version label across the web page, Electron wrapper, package metadata, GitHub Actions workflow and release assets.
- Kept the internal Electron package version at semver-compatible `4.1.0`; the public repair release, UI labels and Git tag are `v4.1.0.1` because Electron Builder rejects four-part package versions.
- Verified the online runtime status at 49,365 airports and 73 aircraft types.
- Preserved the four-language Help page and all v4.1.0 functionality.

## Release summary

Version 4.1.0 promotes the local full-database build to the main application while preserving the stable map behavior and core route-planning features from v4.0.6. The temporary Global New Year test experience is intentionally excluded from this release.

## Changes

- Bundled 49,355 global airport records inside `index.html` as the offline fallback, with background online synchronisation when network access is available.
- Made airport search, map markers and route planning start immediately from the bundled data, then prefer the online full database when connectivity is available.
- Preserved Google Satellite loading, Esri Satellite, Esri Topo, OpenStreetMap and offline Canvas fallback modes.
- Added an independent Help page with a return-to-main-page action.
- Added Simplified Chinese, Italian, English (US) and English (UK) help content.
- Added a global city-alias index keyed by airport identifier, using OurAirports municipality names plus GeoNames Chinese and Italian alternate names where available. Examples include 洛杉矶 / Los Angeles / Los Ángeles, 南京 / Nanjing, Roma and Londra.
- Added four language-specific plain-text help files under `resources/help/`.
- Preserved favourites, route history, aircraft selection, smart recommendations, fuel estimates, METAR, upper-air wind and JSON/KML/TXT/PNG file operations.
- Removed the New Year card, random New Year route generator and New Year-specific help paragraphs.
- Rewrote the README and release notes in English.
- No custom airport compatibility warning or runway-check logic was added; compatibility decisions remain with RFS.

## Online database and offline fallback

At startup the application immediately uses the bundled airport records. If the browser has network access, it tries multiple OurAirports mirrors in the background and switches to the merged online database after a successful download. If every source fails, the bundled records remain active.

## Compatibility warning

Versions v4.0.0 through v4.0.5 are legacy resources with known map-rendering compatibility risk in some Android WebView and network environments. Use v4.1.0.3 or later instead of mixing older HTML, APK or Windows resources with this release.

## Scope and limitations

This release remains a simulation-only planning aid. It does not provide certified aircraft performance, real flight dispatch, real navigation or aviation safety information. Online maps and weather services still require network access. The known limitations listed under v4.1.0.3 remain in effect.
