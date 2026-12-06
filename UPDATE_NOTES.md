# RFS Route Master v4.1.0.2 Update Notes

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

Versions v4.0.0 through v4.0.5 are legacy resources with known map-rendering compatibility risk in some Android WebView and network environments. Use v4.1.0.1 or later instead of mixing older HTML, APK or Windows resources with this release.

## Scope and limitations

This release remains a simulation-only planning aid. It does not provide certified aircraft performance, real flight dispatch, real navigation or aviation safety information. Online maps and weather services still require network access.
