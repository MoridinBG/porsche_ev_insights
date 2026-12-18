# Settings and Configuration

The Settings tab allows you to customize the dashboard to match your vehicle, location, and preferences.

![The Settings tab](images/settings.png)

1. [Language](#language) and [units](#units-and-currency)
2. [Environment](#environment): the electricity grid and its CO2
3. [Cost settings](#cost-settings), with the [off-peak tariff](#off-peak-tariff)
4. Theme: auto, light or dark. See [Themes](Understanding-the-Dashboard.md#themes)
5. [Data management](#data-management): upload trip files
6. Porsche Connect: sign in for My Car and automatic trips. See [Connecting](My-Car-Tab.md#connecting)
7. [Backup and restore](#backup-and-restore)
8. [Vehicle specifications notes](#vehicle-specifications-notes)
9. [Where your data is stored](#information-panels)

## Accessing Settings

Click the **Settings** icon (gear) in the sidebar to access the configuration page.

## Vehicle Settings

These settings belong to the current car. The title of the section names it. Select another car at the top of the page to change its settings.

### Vehicle Model

Select your specific Porsche EV model from the dropdown. The same picker appears in the Battery and Insights tabs while the car has no model.

The app chooses a model by itself only when exactly one fits: from the model name and year of a car in your Porsche account, or from the file name of an export. Words must match whole, so "Electric" does not mean Cross Turismo. When several models fit, for example a Taycan 4S of 2022 with two possible batteries, the model stays empty and you choose it. The app never assumes a Taycan.

Vehicles are grouped by model line:

**Taycan Sedan**
- Taycan (Base RWD)
- Taycan 4
- Taycan 4S
- Taycan GTS
- Taycan Turbo
- Taycan Turbo S
- Taycan Turbo GT

**Taycan Cross Turismo**
- Taycan 4 Cross Turismo
- Taycan 4S Cross Turismo
- Taycan GTS Cross Turismo
- Taycan Turbo Cross Turismo
- Taycan Turbo S Cross Turismo

**Taycan Sport Turismo**
- Taycan 4S Sport Turismo
- Taycan GTS Sport Turismo

**Macan Electric**
- Macan Electric (Base)
- Macan 4 Electric
- Macan 4S Electric
- Macan Turbo Electric

**Cayenne Electric**
- Cayenne Electric (Base)
- Cayenne Turbo Electric

**Audi e-tron GT** (J1 platform)
- e-tron GT (2021-2024, 2025+)
- S e-tron GT (2025+)
- RS e-tron GT (2021-2024, 2025+)
- RS e-tron GT performance (2025+)

When you select a vehicle, its specifications are displayed:
- Gross battery capacity
- Usable battery capacity
- WLTP range and consumption (for Metric and Imperial UK users)
- EPA range and MPGe rating (for Imperial US users)

### Battery Capacity

The usable battery capacity in kWh. This value:
- Auto-fills when you select a vehicle model
- Can be manually adjusted if needed
- Affects range calculations and battery analysis
- Stays empty until you choose a model or enter it. Without it, the app shows no range

You might adjust this if:
- Your vehicle has a different battery than standard
- You want to account for some battery degradation
- You're testing with different assumptions

**Default:** empty

### Vehicle Generation Notes

The settings panel includes information about Porsche EV generations:

- **PB** - Performance Battery (smaller capacity)
- **PB+** - Performance Battery Plus (larger capacity)
- **J1.1** - First generation Taycan platform (2020-2024)
- **J1.2** - Updated Taycan platform with improved efficiency (2025+)

## Units and Currency

### Unit System

Choose your preferred measurement system:

| System | Distance | Speed | Volume |
|--------|----------|-------|--------|
| Metric | km | km/h | Liters |
| Imperial (UK) | miles | mph | Gallons (UK) |
| Imperial (US) | miles | mph | Gallons (US) |

A change of the unit system keeps your currency and the petrol cost: the app stores petrol values in litres and converts them for display.

Porsche sends all values in metric units. The app converts them for display.

Note: UK and US gallons differ in size. The dashboard handles this correctly for fuel calculations.

### Currency

Select your local currency for cost displays. Available options include:

- **European:** EUR, GBP, CHF, SEK, NOK, DKK, PLN
- **Americas:** USD, CAD, BRL, MXN
- **Asia-Pacific:** JPY, CNY, KRW, SGD, AUD, NZD, INR

The currency selection affects:
- Cost card displays
- Chart axis labels
- Backup file exports

### Fuel Consumption Format

For metric systems, choose how petrol consumption is displayed:
- **L/100km** - Liters per 100 kilometers (lower is better)
- **km/L** - Kilometers per liter (higher is better)

For imperial systems, this is fixed to MPG. A switch converts the shown petrol consumption: 8 L/100km becomes 12.5 km/L.

### Electric Consumption Format

Choose how EV efficiency is displayed:

**Metric options:**
- **kWh/100km** - Kilowatt-hours per 100 kilometers (lower is better)
- **km/kWh** - Kilometers per kilowatt-hour (higher is better)

**Imperial (UK) options:**
- **mi/kWh** - Miles per kilowatt-hour (higher is better)
- **kWh/mi** - Kilowatt-hours per mile (lower is better)
- **kWh/100mi** - Kilowatt-hours per 100 miles (lower is better)

**Imperial (US) options:**
- **MPGe** - Miles Per Gallon equivalent (higher is better) - *default for US*
- **mi/kWh** - Miles per kilowatt-hour (higher is better)
- **kWh/mi** - Kilowatt-hours per mile (lower is better)
- **kWh/100mi** - Kilowatt-hours per 100 miles (lower is better)

**Note:** When Imperial (US) is selected, the dashboard uses EPA ratings instead of WLTP for vehicle comparisons. MPGe is the US EPA's standard for comparing EV efficiency to gasoline vehicles.

## Cost Settings

### Electricity Price

Enter your electricity cost per kWh in your selected currency.

**Tips for accuracy:**
- Use your average rate if you have time-of-use pricing
- Include delivery charges and taxes
- If you charge at different rates, use a weighted average

**Typical ranges:**
- Europe: 0.15-0.40 EUR/kWh
- UK: 0.15-0.35 GBP/kWh
- US: 0.08-0.20 USD/kWh

### Petrol Price

Enter the current fuel price in your area:
- Per liter for metric systems
- Per gallon for imperial systems

This is used only for comparison calculations (what petrol would have cost).

### Petrol Consumption

Enter what a comparable petrol car would consume:
- L/100km or km/L for metric
- MPG for imperial

For a fair comparison with your Porsche EV, consider using:
- Porsche Panamera: ~10-12 L/100km
- Porsche Cayenne: ~12-15 L/100km
- Luxury sport sedan: ~10-12 L/100km

**Default:** 8.0 L/100km

### Charging Efficiency

The share of the grid electricity that reaches the battery, from 50% to 100%. Costs and CO2 count the grid electricity: the trip energy divided by this value.

**Default:** 90%

### Off-Peak Tariff

Turn it on to estimate how much of your AC charging was off-peak, and what it cost. Set:
- **Start** and **End** of the off-peak window, in local time. A window that ends before it starts, such as 23:00 to 07:00, wraps past midnight
- **Off-peak price** per kWh

The estimate appears in the [Costs Tab](Costs-Tab.md) and the AC Charging insight. It needs the charging sessions of a Porsche account. Trip costs keep the normal electricity price.

**Default:** off, 23:00 to 07:00, 0.15 per kWh

## Environment

### Electricity Grid

Choose the country of your electricity grid. It sets the CO2 per kWh of the [Environmental Tab](Environmental-Tab.md), from the 2025 yearly averages of Ember, and the hemisphere of the seasons. The list has the EU average, the EU countries, and other countries with Porsche sales.

### Grid CO2 (g/kWh)

Shows the value of the chosen grid. Editing it selects **Custom** and keeps your value, for example from a green electricity tariff.

**Default:** EU average, 211 g/kWh

## Language

### Supported Languages

Select your preferred language from 10 options:

| Code | Language | Native Name |
|------|----------|-------------|
| en | English | English |
| pt | Portuguese | Portugues |
| es | Spanish | Espanol |
| fr | French | Francais |
| de | German | Deutsch |
| it | Italian | Italiano |
| nl | Dutch | Nederlands |
| pl | Polish | Polski |
| zh | Chinese | Chinese |
| ja | Japanese | Japanese |

The language selection affects:
- All interface text
- Chart labels
- Day and month names
- Tab names and descriptions

Your language preference is saved and persists across sessions.

## Data Management

### Upload CSV Files

Opens the upload dialog to import new trip data. See [Uploading and Managing Data](Uploading-and-Managing-Data.md) for details.

### Clear All Data

Removes all cars with their trips, the charging history and your settings, and signs you out of Porsche. The theme and the language stay.

A confirmation dialog prevents accidental deletion. This action cannot be undone except by restoring from a backup.

## Backup and Restore

### Download Backup (contains the VIN)

Creates a JSON file with all cars and their trips, the charging history and all your settings. Cars from your Porsche account contain their VIN, so keep the file private.

**When to backup:**
- Before clearing browser data
- Before switching browsers or computers
- Periodically for safekeeping
- Before major app updates

### Restore Backup

A backup of version 3.0.0 replaces all current data. A backup of an older version adds its trips to the current car. See [Uploading and Managing Data](Uploading-and-Managing-Data.md#backups).

## Information Panels

### Vehicle Specifications Notes

Explains abbreviations used in vehicle specs:
- **WLTP** - Worldwide Harmonised Light Vehicle Test Procedure (used in Europe/UK)
- **EPA** - Environmental Protection Agency ratings (used in US)
- **MPGe** - Miles Per Gallon equivalent (33.7 kWh = 1 gallon of gasoline)
- **PB** - Performance Battery
- **PB+** - Performance Battery Plus
- **J1.1** - First generation platform
- **J1.2** - Updated platform

### Privacy Notice

Reminds you that:
- Trip files are processed locally in your browser and never uploaded
- Data is stored only on your device
- Data for My Car passes through the server of the app, which does not store it
- You control your data completely

## Persistence

All settings are automatically saved to your browser's local storage. Changes take effect immediately and persist across sessions.

Settings are included in backup files, so restoring a backup also restores your settings at the time of the backup.

## Theme Toggle

Choose Auto, Light or Dark in Settings. Auto follows your system. The choice is saved.

## Related Information

- For data upload details, see [Uploading and Managing Data](Uploading-and-Managing-Data.md)
- For building your own instance, see [Building and Self-Hosting](Building-and-Self-Hosting.md)
- For terminology, see [Glossary](Glossary.md)
