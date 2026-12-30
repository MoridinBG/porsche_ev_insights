# Changelog

## Unreleased

- Charging history moved from My Car to **Battery → Charging**. Open a session to see its times, energy, battery levels and power. The chart shows measured samples when available and summary bars otherwise
- Battery, Costs and Insights calculate session energy from average power and net charging time. Charging History shows Porsche’s reported total in brackets for comparison, with a tip that it might be wrong
- The browser and backups now keep charging curves for each car. Earlier backups still open
- Distances, energy, power and costs use the number format of the app language, not of the browser

## 3.0.0 - 2026-12-17

First version of this fork. Versions up to 2.1.0-beta come from the [original project](https://github.com/jpleite/porsche_ev_insights).

### Before you update

- Sign out of Porsche and sign in again. Remote control needs permissions that older logins do not have
- The app needs Node 22.22.2+, 24.15+ or 26+, unless you use the container
- **Download a backup in your current version first.** Version 3.0.0 starts empty and does not read the trips that older versions saved in the browser. Restore the backup after the update. Backups of all older versions still work

### Several cars

- Each car has its own trips, model and battery size. A selector at the top switches all tabs. Cars of your Porsche account appear after the sign-in, and trips imported before it can be given to one of them
- Backups contain all cars. Replace removes only the trips of the current car. Duplicate trips are found by end time and distance, also across time zones

### My Car

- Remote control: lock, unlock, climate with seat heating, lights and horn. Charging: target, battery care, plug release and stop charging
- Departure timers, saved places and location alarms, service and wear parts, and a breakdown call
- More status, in sections that fold, with a refresh that wakes the car at most once every 10 minutes. After a command, the app reads the car again and says if the change did not arrive
- Works without any trips. See [My Car](wiki/My-Car-Tab.md)

### Analytics

- Trips without a consumption count in distance only, not as 0 kWh. Cost and CO2 compare electric and petrol over the same distance
- Cost and CO2 include the charging losses. CO2 uses the grid of your country (Ember 2025), and petrol from well to wheel
- New: off-peak estimate of your AC charging, range by season, the last 30 days, and charging figures from charge cycles and sessions
- Insights are facts measured in your trips, each with fitting tips and a "?" that explains the calculation. Projections use the recorded days. Comparisons with other cars and the star rating are removed
- The model is chosen only when exactly one fits, never a Taycan by default. Otherwise the Battery and Insights tabs ask for it
- Petrol values stay correct when you switch units or the fuel format, and the currency no longer follows the unit system. See [Insights](wiki/Insights-Tab.md) and [Costs](wiki/Costs-Tab.md)

### Privacy

- The map loads only after you press "Show map". Before, opening My Car sent the location of the car to OpenStreetMap
- The server no longer saves the Porsche session or logs the email address. The app says what stays in the browser and what passes through the server

### Fixed

- Trip times are read as UTC, so they appear at the local hour
- The charge target is correct in direct charging mode
- The connection status updates without reloading the page
- The container restarts when the app stops answering, instead of only showing as unhealthy

### Known limits

- Some commands are not yet confirmed on a real car. Check the result in the car or in the My Porsche app
- New texts of My Car and the connection are in English only. The analytics texts are in all 10 languages

## 2.1.0-beta - March 2026
- **Porsche Connect auth fix**: Updated OAuth flow to match Porsche's new mobile app authentication (PKCE, Auth0 ACUL)
- **Passkey enrollment skip**: Automatically skips passkey enrollment prompts during login
- **Improved captcha handling**: Captcha detection now works with Auth0's new universal login pages
- **Better cookie management**: Cookie jar properly merges values instead of naive concatenation
- **Production auth fix**: Updated Vercel serverless functions with the new auth flow

## 2.0.2-beta - February 2026
- **Multi-vehicle support**: Vehicle selector for Porsche Connect accounts with multiple cars
- **VIN persistence**: Remembers your selected vehicle across sessions
- **Generation display**: Shows J1.1/J1.2 generation based on model year
- **Tire pressure units**: New PSI/bar toggle in Settings

## 2.0.1-beta - February 2026
- **Theme settings**: Moved theme toggle to Settings with Auto/Light/Dark options
- **Auto theme**: Automatically matches your system's light/dark preference
- **Captcha visibility fix**: Fixed dark mode captcha visibility issue
- **API path fixes**: Fixed local development server compatibility

## 2.0.0-beta - February 2026
- **Porsche silhouette branding**: New Porsche car icon throughout the app
- **My Car tab always visible**: Connect prompt shown when not logged in
- **Charge cycle deduplication fix**: Fixed trips/charge calculation after sync
- **One-time data migration**: Automatically fixes corrupted charge data

## 1.5.0-beta - February 2026
- **My Car Tab**: New live vehicle status page via Porsche Connect API
- **Real-time battery**: See current battery level and estimated range
- **Live location**: View your car's last known GPS location on an interactive map
- **Tire pressure**: Monitor all four tire pressures at a glance
- **Vehicle photos**: Browse official Porsche renders of your car in a carousel
- **Lock status**: See if your vehicle is locked or unlocked
- **Porsche Connect integration**: Secure OAuth login (requires local proxy server for development)
- **Mobile optimized**: Charts now have narrower Y-axis padding for better mobile display

## 1.4.0-beta - February 2026
- **EPA/MPGe support**: US users now see EPA ratings instead of WLTP values
- **MPGe display**: New electric consumption format (Miles Per Gallon equivalent)
- **Official EPA values**: All 54+ vehicle models updated with EPA range and MPGe ratings
- **Smart standard switching**: Automatically uses EPA for Imperial (US), WLTP for others
- **Updated comparisons**: Competitor EVs (Model S, EQS, i7) include both EPA and WLTP specs

## 1.3.3-beta - February 2026
- **Audi e-tron GT support**: Import trip data from myAudi app ZIP exports
- **6 new vehicle models**: e-tron GT, S e-tron GT, RS e-tron GT (both generations)
- **Auto unit conversion**: Audi's imperial data (miles/mph) automatically converted to metric
- **Smart format detection**: Automatically detects Audi CSV format even in wrong upload slot

## 1.3.2-beta - February 2026
- **Bug fix**: Trips per Hour chart now shows all 24 hours (00-23) even when some hours have no trips

## 1.3.0-beta - January 2026
- **Data Merge**: Import new CSV files on top of existing data without duplicates
- **Smart Deduplication**: Trips are fingerprinted by date, distance, and consumption to detect duplicates
- **Replace/Merge Toggle**: Choose between replacing all data or merging with existing
- **Merge Statistics**: See how many new trips were added vs duplicates skipped
- **Backup Compatibility**: Merge works with restored backups (raw data is reconstructed automatically)
- **Timestamped Backups**: Backup filenames now include date and time

## 1.2.0 - January 2026
- **Vehicle Selection**: Choose from 50 Porsche EV models with accurate WLTP specs
- **Auto-detection**: Automatically guesses your vehicle from CSV filename
- **EV Comparison Chart**: Compare your real-world data vs WLTP official values
- **WLTP Consumption**: Shows vehicle-specific WLTP consumption in settings and charts
- **Translated vehicle names**: "Your Taycan" properly translated in all 10 languages

## 1.1.0 - January 2026
- **Internationalization**: Full i18n support with 10 languages
- **Driving Profiles**: Translated driving profile names (Urban Commuter, Mixed Use, etc.)
- **Improved translations**: Better context-aware translations across all UI elements

## 1.0.2 - January 2026
- **Unit system improvements**: Better handling of metric/imperial conversions
- **Currency support**: 10 currencies with proper formatting
- **Consumption formats**: Multiple electric and fuel consumption display options

## 1.0.1 - December 2025
- **Bug fixes**: CSV parsing improvements for edge cases
- **Performance**: Optimized chart rendering
- **UI polish**: Better dark mode contrast and accessibility

## 1.0.0 - December 2025
- **Initial release**: Core dashboard with 7 analysis tabs
- **Privacy-first**: All data processed locally in browser
- **CSV import**: Support for Porsche Connect exports
- **Charts**: Distance, consumption, patterns, costs, environmental impact
- **Settings**: Customizable electricity prices, unit systems, currencies
