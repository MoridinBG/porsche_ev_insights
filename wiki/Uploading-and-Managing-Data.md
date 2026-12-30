# Uploading and Managing Data

This guide covers how to upload your trip data, merge new exports, keep several cars apart, create backups, and manage your data in Porsche EV Insights.

## Uploading Data

### First Time Upload

When you first visit the dashboard, you'll see a welcome screen with two options:

1. **Upload CSV Files** - Opens the upload dialog for your data
2. **Try Sample Data** - Loads demonstration data to explore the interface

Click **Upload CSV Files** to proceed with your own data.

### The Upload Dialog

The upload dialog has multiple upload areas:

**Audi e-tron GT (ZIP file)**

If you have an Audi e-tron GT, click this area to upload your myAudi ZIP export directly. The ZIP file contains trip memory CSVs that are automatically extracted and processed. Audi data in imperial units (miles/mph) is automatically converted to metric.

**Porsche - Since Start (Required)**

Click this area to select your "Since Start" CSV file from the My Porsche app. This file contains your individual trip records and is required for Porsche vehicles. When a valid file is selected, you'll see:
- A checkmark indicating success
- The filename
- The number of trips found

**Porsche - Since Charge (Optional)**

Click this area to select your "Since Charge" CSV file. This file contains charging cycle data. While not required, it enables:
- Accurate charge cycle counting
- Charging pattern analysis
- Better trips-per-charge calculations

Note: Audi exports don't include separate charging data, so only the trip data is available.

### Processing Your Data

Once you've selected at least the Since Start file, click **Process Data** (or **Merge Data** if merging). The dashboard reads the trips, saves them in your browser, and calculates all statistics from them.

The trips go to the current car. The upload dialog names it. Your first import without any car creates a car from the model in the file name.

## Several Cars

Each car has its own trips, charging data, model and battery size. With two or more cars, a selector appears at the top of the page. It decides what all tabs show.

- After a sign-in, the cars of your Porsche account appear in the list. Their trips download when the app opens, after a sign-in and when you select the car
- A car keeps its trips after you sign out or sell it. My Car then asks you to connect, because live data and commands need the account
- While a command runs, you cannot change the car

### Trips from before the sign-in

If you imported files before you signed in, the app asks whether these trips belong to a car of your account. With one car, it asks right after the sign-in. With several, it asks when you select one of them.

- **Yes:** the trips and charge cycles join that car, and the separate car disappears
- **No:** both cars stay, and the app does not ask again

## Merging New Data

If you've already uploaded data and want to add newer trips from a fresh export, use the merge feature.

### How to Merge

1. Go to **Settings** and click **Upload CSV Files**
2. Notice the mode toggle at the top of the dialog
3. Select **Merge** mode (highlighted in green)
4. Upload your new CSV files
5. Click **Merge Data**

### How Merge Works

Each trip is added only once. Two trips are the same when they end within 2 minutes of each other and differ by less than 1 km.

- A file time without a time zone is a clock time. It can differ from the same trip in the account by a time zone. They are the same when distance and consumption also match
- Exact times, and two trips from files, are never compared across time zones. Two equal commutes on one day stay two trips
- A drive that was still running at the last download is replaced by the next download. A file import leaves it alone

After merging, you'll see statistics showing:
- New trips added
- Duplicates skipped
- Total trips now in the dashboard

### Replace vs Merge

| Replace Mode | Merge Mode |
|--------------|------------|
| Deletes the trips of the current car | Keeps existing data |
| Uploads fresh start | Adds only new trips |
| Other cars keep their trips | Adds only new trips |

## Backups

### Creating a Backup

1. Go to **Settings**
2. Find the **Backup & Restore** section
3. Click **Download Backup (contains the VIN)**

A JSON file downloads with a name like `porsche-ev-insights-backup-2026-12-18T14-30-00.json`.

### What's in a Backup

- All cars with their trips, charge cycles, model and battery size. Cars from the account contain their VIN
- Each car’s [charging history](Battery-Tab.md#charging-history) and saved power curves
- Your settings, such as prices, units and language

The Porsche session is never part of a backup. Keep the file private, because it contains the VIN.

### Restoring from Backup

1. Go to **Settings**
2. Find the **Backup & Restore** section
3. Click **Restore Backup** and select the file

A backup of version 3.0.0 replaces all cars and settings.

A backup of an older version belongs to one car. Its trips are added to the current car, or to a new car when there is none. Trips that the old version saved twice become one. Its model, battery size, settings and language are restored too.

## Clearing Data

1. Go to **Settings**
2. Find the **Data Management** section
3. Click **Clear All Data** and confirm

This removes all cars with their trips, the charging history and your settings, and signs you out of Porsche. Otherwise the trips of your account would come back at the next start. The theme and the language stay.

The only way to recover is from a backup you previously created.

## Local Storage

Your data is stored in your browser's local storage under these keys:

| Key | Contents |
|-----|----------|
| `porsche_cars` | Cars with their trips, charge cycles, model and battery size |
| `porsche_current_car` | The selected car |
| `porsche_charge_history` | Charging sessions reported by the cars |
| `porsche_charge_curves` | Measured power and battery level samples by car and start time |
| `taycan_settings` | Prices, units and currency |
| `taycan_theme_mode`, `taycan_language` | Theme and language |
| `porsche_connect_session` | Porsche session, when you are signed in |

Version 3.0.0 does not read the trip data of older versions in the browser. Download a backup in the old version and restore it.

### Storage Limits

Browser local storage typically allows 5-10 MB per domain. This is enough for thousands of trips. If the browser cannot save, the app shows a message. Download a backup regularly.

### Privacy Implications

Because data is in local storage:
- It stays on your device only
- It persists until you clear it or clear browser data
- Other websites cannot access it
- Incognito/private browsing does not persist data

## Automatic Vehicle Detection

When you upload a CSV file, the dashboard attempts to detect your vehicle model from the filename or content. For example:

**Porsche:**
- `Taycan 4 Cross Turismo-Since start-2026-01-30.csv` detects "Taycan 4 Cross Turismo"
- `Macan Electric-Desde o arranque-2026-01-29.csv` detects "Macan Electric"

**Audi:**
- ZIP files containing Audi trip data are automatically detected as "Audi e-tron GT"
- The VIN from the CSV header is extracted for reference

The detected name becomes the name of the car, and the app chooses a matching model. You can change the model in Settings.

## Troubleshooting

**Upload button stays disabled**

A "Since Start" file is required. Make sure you've selected a valid CSV file in the first drop zone.

**Merge shows 0 new trips**

All trips in your new export already exist in the dashboard. This happens when you re-upload the same file or an older export.

**File parsing failed**

Check that your file:
- Has a `.csv` extension
- Contains the expected column headers
- Uses UTF-8 encoding
- Wasn't corrupted during transfer

**Backup file won't restore**

Ensure the file:
- Has a `.json` extension
- Was created by Porsche EV Insights
- Hasn't been edited or corrupted

**Data disappeared after clearing browser data**

Local storage is cleared when you clear browser data. This is why creating regular backups is recommended.
