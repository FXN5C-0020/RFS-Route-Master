# RFS Route Master v4.1.0.2 Premium

RFS Route Master is a local-first route planning assistant for **Real Flight Simulator (RFS)** players. It is delivered as a single-page web application and can also be packaged as a GitHub Pages site, standalone HTML file, Android debug APK, or Windows desktop application. All route, aircraft, fuel, weather and map results are for simulation and learning only.

## Version and safety notice

Use the latest repair release, **v4.1.0.2**. Versions `v4.0.0` through `v4.0.5` are not recommended because they may have serious map-rendering compatibility issues in some Android WebView and network environments, including black Google satellite tiles. Do not mix old HTML, APK, or Windows resources with the current release.

Version v4.1.0.2 is the repair release after v4.1.0.1. It keeps the stable Google tile-loading approach introduced in v4.0.6, retains Esri Satellite, Esri Topo, OpenStreetMap and the offline Canvas fallback, and fixes KML export naming and waypoint density while preserving the online-preferred airport database, global multilingual city search and synchronized release version labels. It includes an immediate bundled fallback of 49,355 records and an independent four-language help page. It does not include the temporary New Year test feature.

## Current release

- Version: **v4.1.0.2**
- GitHub Pages: <https://fxn5c-0020.github.io/RFS-Route-Master/>
- Repository: <https://github.com/FXN5C-0020/RFS-Route-Master>
- Supported environments: modern browsers, Android and Windows
- Interface languages: Simplified Chinese, Italian, English (US) and English (UK)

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

These calculations are simplified simulation estimates, not real dispatch, navigation, training or flight-performance calculations.

### METAR and upper-air wind

The application can query METAR for selected departure and arrival airports and can request upper-air wind data near a route through public services. Results depend on network connectivity, service availability and airport coverage.

### Favourites, history and files

Favourites, recent route history and drafts are stored locally on the current device or browser profile. They may be lost after clearing browser data, changing devices or uninstalling the application.

Supported file operations include TXT dispatch-card export, JSON project export/import, RFS KML export, KML import and preview, and PNG dispatch-card export. Windows uses the system save dialog; Android hands files to the system share/save panel.

### Help and language switching

The top-right **Help / 帮助文档** button opens an independent help page with a return button. The language selector is labelled **Languages** and supports Simplified Chinese, Italian, English (US) and English (UK). A bundled global city-alias index is also used for airport search. It includes the OurAirports municipality name plus GeoNames Chinese and Italian alternate names where available, so queries such as 洛杉矶, Los Angeles, Los Ángeles, Roma and Londra can resolve to the corresponding airports. Four matching plain-text help files are included under `resources/help/`.

## Platform resources

GitHub Actions can build the same `index.html` into three platform resources when a `v4.*` tag is pushed:

- Standalone HTML for modern browsers.
- Android debug APK, not a Google Play release-signed build.
- Windows installer/portable executable, currently unsigned.

The web entry point remains `index.html`; the generated `www/` directory is a build output and is not the source of truth.

## v4.1.0.2 repair notes

1. Published the known-issues repair release as **v4.1.0.2**.
2. Fixed KML export names to use the first departure ICAO and final arrival ICAO in the form `<DEP>-<ARR>.kml`.
3. Made KML waypoint density adaptive: short routes keep their generated points, while longer routes are uniformly reduced to at most 15 coordinate points with the first and last points preserved.
4. Kept online database synchronisation as the preferred source while preserving the bundled 49,355-airport offline fallback and global multilingual city search.
5. Preserved all v4.1.0.1 features and the removal of the temporary New Year test feature.

## v4.1.0 base release notes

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

Android projects are generated and synchronised by GitHub Actions using Capacitor, then built as debug APKs. The repository does not contain a Google Play release keystore or Windows code-signing certificate.

## Disclaimer

This is an unofficial community tool for RFS and flight-simulation enthusiasts. It is not affiliated with, authorised by or endorsed by RFS or its developer. Never use this software or its generated routes, coordinates, aircraft values, fuel values, weather data, KML, PNG or dispatch information for real flights, real navigation, aviation dispatch, flight training or any real-world safety decision.

Airport, map, weather and aircraft data may be incomplete, delayed, outdated or inaccurate. Online services are subject to third-party availability, network conditions and service terms. The offline Canvas map does not represent real terrain, borders, airspace or navigation facilities.
