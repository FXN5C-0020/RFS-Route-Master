# RFS Route Master v4.1.0.2 Premium

RFS Route Master is a local-first route planning assistant for **Real Flight Simulator (RFS)** players. It is delivered as a single-page web application and can also be packaged as a GitHub Pages site, standalone HTML file, Android debug APK, or Windows desktop application. All route, aircraft, fuel, weather and map results are for simulation and learning only.

## Version and safety notice

Use the latest repair release, **v4.1.0.2**. Versions `v4.0.0` through `v4.0.5` are not recommended because they may have serious map-rendering compatibility issues in some Android WebView and network environments, including black Google satellite tiles. Do not mix old HTML, APK, or Windows resources with the current release.

Version v4.1.0.2 is the repair release after v4.1.0.1. It keeps the stable Google tile-loading approach introduced in v4.0.6, retains Esri Satellite, Esri Topo, OpenStreetMap and the offline Canvas fallback, and fixes KML export naming and waypoint density while preserving the online-preferred airport database, global multilingual city search and synchronized release version labels. It includes an immediate bundled fallback of 49,355 records and an independent four-language help page. It does not include the temporary New Year test feature.

## Important: third-party services, copyright and data handling

This project is local-first, but some optional features use external services. The following third-party services and data sources may be referenced by the application:

- **Google satellite tiles**: used by the Google Satellite map layer through public tile URLs. This is not the official Google Maps Tile API. Google controls the relevant service, content, terms and availability. Users who require the official API must use their own Google Cloud project, billing configuration, API key and session token.
- **Esri World Imagery and Esri World Topo**: used for satellite and topographic map layers. Esri controls the relevant map content, attribution requirements, service terms and availability.
- **OpenStreetMap**: used as an online street-map layer. OpenStreetMap data and tile services are provided under their respective licences and usage policies. The application does not guarantee tile availability or unrestricted use of third-party tile servers.
- **OurAirports**: used as the preferred online airport-data synchronisation source when network access is available. The bundled 49,355-record dataset remains the local fallback. OurAirports controls its own data publication, coverage, update schedule and service availability.
- **GeoNames**: used for available Chinese and Italian alternate city names in the multilingual search index. GeoNames controls its own database, licence terms, coverage and update status.
- **Public METAR and upper-air wind services**: used when the user requests weather or wind information. The relevant provider controls the returned data, rate limits, logs, service terms and availability. Coverage and freshness are not guaranteed.

Third-party names, trademarks, maps, airport records, weather data, icons, fonts and other materials remain the property of their respective owners. RFS Route Master does not claim ownership of third-party content and is not affiliated with, authorised by or endorsed by RFS, its developer, Google, Esri, OpenStreetMap, OurAirports, GeoNames or any weather-data provider. Third-party content is used only within the intended simulation, educational and reference context and remains subject to the relevant provider's licence, attribution requirements and terms of service. If a rights holder identifies a copyright, trademark, licence or attribution concern, please use the repository's public issue or contact channel so the item can be reviewed and, where appropriate, corrected or removed.

The application does not operate a developer-owned cloud user database for the purposes of this project and does not intentionally collect or upload names, passwords, contacts, payment information or other personal information unrelated to the simulation features. Favourites, recent routes, drafts, language preferences and disclaimer acknowledgement status may be stored in local browser storage or application data on the current device. They are not guaranteed to sync to the developer and may be lost when site data is cleared, the application is uninstalled or the device is changed.

When a user chooses an online airport, map, weather or other network feature, the relevant request may be sent to the corresponding third-party service. Those providers may process request information under their own privacy policies, logging rules, network protocols and terms of service. RFS Route Master cannot control the retention period, processing method, jurisdiction or availability of those third-party services. Do not enter passwords, identity-document numbers, payment details, precise home addresses or other unnecessary sensitive personal information into search fields, notes, drafts or exported project content.

## Full disclaimer

RFS Route Master is an unofficial community tool for the Real Flight Simulator (RFS) game. It is intended only for simulation, entertainment, educational use and route-planning reference. It is not official RFS software and is not affiliated with, authorised by or endorsed by RFS or its developer.

This project does not provide real-world flight navigation, flight dispatch, flight training, airspace assessment, weather advice, aircraft-performance advice, operational control or aviation-safety advice. Never use this software or its generated routes, coordinates, aircraft values, fuel values, weather data, KML, JSON, TXT, PNG or dispatch-card files for real flights, real navigation, aviation dispatch, flight training, official documentation or any real-world safety decision.

Airport, route, waypoint, map, weather, aircraft, fuel and geographic information may be incomplete, delayed, outdated, inaccurate, unavailable or unsuitable for a particular simulation scenario. Calculations are simplified simulation estimates and are not certified aircraft-performance, fuel-planning, navigation or dispatch calculations. Exported files are generated for RFS simulation and personal reference only and must not be treated as real aviation documents.

The online services listed above are controlled by their respective providers and may change, restrict access, impose rate limits, require attribution, collect technical request information or become unavailable. The offline Canvas map is a visual fallback only. It does not represent authoritative terrain, borders, airspace, navigation facilities, procedures or current geographic information. Users should independently review information before use and should use the tool only within its stated simulation and educational scope.

By using the application, the user confirms that they understand these limitations and will not use the application or its outputs for real-world aviation operations. This README is a product-use notice, not a guarantee that third-party content is error-free or continuously available, and it is not formal legal advice.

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

The top-right **Help / 帮助文档** button opens an independent help page with a return button. The in-app guide now covers first launch, airport search, multilingual aliases, route editing, map waypoints, aircraft selection, fuel planning, METAR, upper-air wind, file import/export and troubleshooting. The language selector is labelled **Languages** and supports Simplified Chinese, Italian, English (US) and English (UK). A bundled global city-alias index is also used for airport search. It includes the OurAirports municipality name plus GeoNames Chinese and Italian alternate names where available, so queries such as 洛杉矶, Los Angeles, Los Ángeles, Roma and Londra can resolve to the corresponding airports. Four matching plain-text help files and four detailed tutorial TXT files are included under `resources/help/` and are uploaded as direct v4.1.0.2 Release assets with the ASCII names `Help-Chinese.txt`, `Help-Italiano.txt`, `Help-English-US.txt` and `Help-English-UK.txt`.

## Platform resources

GitHub Actions can build the same `index.html` into three platform resources when a `v4.*` tag is pushed:

- Standalone HTML for modern browsers.
- Android debug APK, not a Google Play release-signed build.
- Windows installer/portable executable, currently unsigned.

The web entry point remains `index.html`; the generated `www/` directory is a build output and is not the source of truth.

## v4.1.0.2 repair notes

1. Published the known-issues repair release as **v4.1.0.2**.
2. Fixed KML export names to use the first departure ICAO and final arrival ICAO in the form `<DEP>-<ARR>.kml`.
3. Made KML waypoint density adaptive: short routes use about 15–25 coordinate points, while long routes use about 30–50 points; the first and last route points are preserved.
4. Kept online database synchronisation as the preferred source while preserving the bundled 49,355-airport offline fallback and global multilingual city search.
5. Strengthened the four-language in-app Help page with step-by-step operation, troubleshooting, file-export guidance, copyright and data-handling notes.
6. Added four detailed tutorial TXT files to `resources/help/` and the v4.1.0.2 Release assets: `Help-Chinese.txt`, `Help-Italiano.txt`, `Help-English-US.txt` and `Help-English-UK.txt`.
7. Preserved all v4.1.0.1 features and the removal of the temporary New Year test feature.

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

## Disclaimer quick reference

The complete third-party, copyright, data-handling and use-limit disclaimer appears near the top of this README under **Full disclaimer**. In short, this is an unofficial simulation-only tool; its data and calculations may be inaccurate or unavailable; online services are controlled by their respective providers; and neither the application nor its exported files may be used for real-world aviation purposes.
