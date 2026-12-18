# Changelog

## 3.0.0 - 2026-12-17

First version of this fork. Versions up to 2.1.0-beta come from the [original project](https://github.com/jpleite/porsche_ev_insights).

### Before you update

- Sign out of Porsche and sign in again. Remote control needs permissions that older logins do not have
- The app needs Node 22.22.2+, 24.15+ or 26+, unless you use the container
- **Download a backup in your current version first.** Version 3.0.0 starts empty and does not read the trips that older versions saved in the browser. Restore the backup after the update. Backups of all older versions still work

### Added

- **Several cars:** each car has its own trips, charge cycles, model and battery size. A selector at the top of the page switches all tabs. Cars of your Porsche account appear after the sign-in, and a car keeps its trips after a sign-out
- **Trips from before the sign-in:** the app asks whether they belong to a car of your account
- **My Car without trips:** My Car works before you import any trip
- **Remote control:** lock, unlock, climate with seat heating, lights and horn
- **Charging control:** charge target in steps of 1%, battery care, plug release and stop charging
- **Departure timers:** add, edit and delete, with or without climate
- **Places:** saved destinations and location alarms
- **Service:** next service, warnings, wear parts and software updates
- **Breakdown call:** alerts the Porsche service center and shows its phone number
- **More status:** doors, windows, climate, charging details and charging history
- **Refresh from car:** wakes the car for new values, at most once every 10 minutes
- **Container:** the app and its server in one image
- **Grid country and charging efficiency:** Settings has the electricity grid of 43 countries (Ember 2025), a custom g/kWh value, and the charging efficiency
- **Off-peak estimate:** with an off-peak tariff in Settings, Costs estimates the off-peak share and cost of your AC charging sessions, and what charging only off-peak would have saved
- **Measured insights:** Insights states facts from your trips and charges: short trips, winter range, the consumption trend, weekend trips, long trips, the speed sweet spot, commuting and AC charging. Each shows only with enough data, with the tips that fit it, and a "?" that explains how it is calculated. General advice is a separate card
- **Model picker:** the Battery and Insights tabs offer the model choice while the car has none
- **Last 30 days:** Overview shows distance, trips and consumption of the last 30 days, with the change against the 30 days before
- **Range by season:** the Battery tab estimates the range in each season, and the summer and winter range
- **Charging figures:** the Battery tab shows charge cycles and AC sessions, with full cycles and charging losses

### Changed

- My Car has sections that open and close, with a short summary of each
- Each confirmation names the car. A switch of the car closes open dialogs and hides the map
- After lock, unlock and changes to the charging settings, the app reads the car again. If the car does not show the change, the message says so instead of "done"
- Settings is in the sidebar. Model and battery size belong to the current car
- The captcha field says that the code is case sensitive, and phones no longer capitalize or correct it
- Backups have a new format with all cars. Replace removes only the trips of the current car
- **Clear All Data** also signs you out of Porsche, so the trips of the account do not come back
- Duplicate trips are found by end time and distance. A file time without a time zone also matches the same account trip in another zone
- The battery card is hidden when the car does not send a charge level
- If the browser cannot save, the app shows a message
- Colors on My Car show only a state: good, attention or problem
- The app chooses a model only when exactly one fits the account or the file name, and never defaults to a Taycan. Without a model, the battery size stays empty and the app shows no range
- The currency no longer changes with the unit system
- Comparisons with other cars and the efficiency star rating are removed
- Photos of the car are larger
- The code is in TypeScript and is split by feature: trips, car, connection and settings. It has automatic tests, and all dependencies are updated

### Privacy and security

- The map loads only after you press "Show map". Before, opening My Car sent the location of the car to OpenStreetMap
- The development server no longer saves the Porsche session to a file, and no longer logs the email address
- The password does not stay in memory after you close the login window
- The app now says precisely what stays in the browser and what passes through the server

### Analytics

- A trip without consumption counts in trips and distance, but not in energy, cost or CO2. Before, it counted as 0 kWh and lowered the average. A note says how many there are
- Cost and CO2 compare electric and petrol over the same distance: the distance with a known consumption
- Cost and CO2 count the charging losses
- CO2 of petrol is counted from well to wheel: 2.90 kg per litre, from the JEC report. Before, 2.31 kg without fuel production
- Petrol values are stored in litres. A switch between km/L and L/100 km, or of the unit system, keeps the petrol cost. A US petrol price stays as typed
- Averages per month and projections use the recorded days, without holes between imports. Before, they counted calendar months
- Seasons follow the hemisphere of the grid country
- Weekday and weekend trips are compared by their average trip distance
- Charging figures come from the charge cycles and sessions, not from the trip totals. Trips per charge counts only the time that the trip history covers
- Projections cover a year from the recorded days and the next 30 days from the last 90 days, and show the driving energy, the grid electricity and their coverage. They show from the first trip, with a note under 30 recorded days
- Values are rounded only for display

### Fixed

- The efficiency sweet spot needs at least 5 trips and 50 km in a speed range. Before, a range without trips could win
- The charge target is correct in direct charging mode
- Trip times from Porsche are read as UTC
- Times with `Z` in exported files are read as UTC, so they appear at the local hour. Before, they appeared 2 or 3 hours early in Bulgaria, for example
- The connection status updates without reloading the page
- Photos, hybrid names and the Macan model code
- The sample data shows different values for summer and winter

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
