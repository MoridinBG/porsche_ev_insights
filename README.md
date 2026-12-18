<h1 align="center">Porsche EV Insights</h1>

<p align="center">
  <strong>See how you drive, and control your Porsche, from a dashboard that you host yourself</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Porsche-Taycan_%7C_Macan_%7C_Cayenne-d5001c?logo=porsche&logoColor=white" alt="Porsche Taycan, Macan and Cayenne"/>
  <img src="https://img.shields.io/badge/Audi-e--tron_GT-bb0a30?logo=audi&logoColor=white" alt="Audi e-tron GT"/>
  <img src="https://img.shields.io/badge/Self--hosted-Docker-2496ed?logo=docker&logoColor=white" alt="Self-hosted with Docker"/>
</p>

<p align="center">
  <a href="#getting-started">Getting Started</a> •
  <a href="#my-car">My Car</a> •
  <a href="#privacy">Privacy</a> •
  <a href="wiki/Home.md">Wiki</a> •
  <a href="CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <img src="screenshots/overview.png" alt="Overview with distance, consumption and charts" width="800"/>
</p>

> This is a fork of [jpleite/porsche_ev_insights](https://github.com/jpleite/porsche_ev_insights). It adds remote control, more car data and a container. The original has an [online demo](https://porsche-ev.magicbytestudios.com) without these additions.

## What It Does

- **Analyzes your trips:** consumption, costs, CO2, driving patterns, range and charging, from the files that My Porsche or myAudi exports
- **Compares:** your real consumption and range with the official values of your model, and the cost and CO2 with a petrol car from well to wheel, for the grid of your country
- **Gives insights:** facts measured in your trips and charges, each with tips that fit it, and projections for a year and the next 30 days
- **Estimates off-peak charging:** the share and cost of your AC charging in your off-peak window
- **Shows and controls your car:** live status and remote control for Porsche, see [My Car](#my-car)
- **Keeps your history:** merges new exports without duplicates, beyond the 12 months that Porsche keeps
- **Several cars:** each car has its own trips, model and battery size. A selector at the top switches all tabs
- **Fits your country:** 10 languages, 18 currencies, metric, UK and US units

<details>
<summary><strong>More screenshots</strong></summary>
<br/>

| | |
|---|---|
| ![Patterns](screenshots/patterns.png) **Patterns:** when and how you drive | ![Efficiency](screenshots/efficiency.png) **Efficiency:** consumption by speed and season |
| ![Costs](screenshots/costs.png) **Costs:** compared with petrol | ![Environmental](screenshots/environmental.png) **Environmental:** CO2 savings |
| ![Battery](screenshots/battery.png) **Battery:** range and charging | ![Insights](screenshots/insights.png) **Insights:** tips and predictions |
| ![Settings](screenshots/settings.png) **Settings** | ![Dark theme](screenshots/dark_theme.png) **Dark theme** |

</details>

## Getting Started

You need Docker.

```bash
git clone https://github.com/MoridinBG/porsche_ev_insights.git
cd porsche_ev_insights
cp compose.example.yaml compose.yaml
docker compose up -d --build
```

Open [http://localhost:3000](http://localhost:3000). Then choose how to start:

- **Connect to Porsche:** sign in to get your recent trips and to use My Car
- **Upload CSV Files:** import your trip history, see [below](#your-trip-history)
- **Try Sample Data:** look around first

**Do not open the port to the internet.** The app has no login of its own. To reach it from other devices, use a VPN, or a reverse proxy with HTTPS and a login.

For Vercel and static hosting, see [Building and Self-Hosting](wiki/Building-and-Self-Hosting.md).

## My Car

<p align="center">
  <img src="screenshots/mycar.png" alt="My Car with status, quick actions and charging" width="800"/>
</p>

What you see depends on what your Porsche supports. My Car is not available for Audi.

| Topic | What you can do |
|---|---|
| **Status** | See battery, range, tire pressure, mileage, doors, photos and the last known location |
| **Quick actions** | Lock, unlock, start or stop climate with seat heating, flash the lights, sound the horn |
| **Charging** | Change the charge target, battery care and plug release, stop charging, see past charges |
| **Departure timers** | Add, edit and delete timers, with or without climate |
| **Service and warnings** | See the next service, warnings, wear parts and software updates, and request breakdown help |
| **Places** | Manage saved destinations and location alarms |

Each action needs a confirmation. Unlocking also needs your Porsche PIN, which is never saved.

> **Warning:** My Car controls a real car through an unofficial API. Porsche does not support it and can change it at any time. Not every action was tested on every model. Use it at your own risk, and never use the breakdown call as a test.

## Your Trip History

A Porsche login gives only recent trips. For the last 12 months, export the files **Since start** and **Since charging** in the My Porsche app and upload both. For an Audi e-tron GT, upload the ZIP file from the myAudi app.

Repeat this at least once a year and choose **Merge** to build a longer history. Files go to the car that is selected at the top. If you import files before you sign in, the app later asks whether they belong to a car of your account.

The history exists only in your browser. Download a backup in Settings from time to time. It contains the VIN of your cars, so keep it private. See the [export steps](wiki/Exporting-Data-from-My-Porsche.md) and [how merging works](wiki/Uploading-and-Managing-Data.md).

## Privacy

How private the app is depends on which part you use.

**Trip files (CSV and ZIP): fully private**

- They are processed and saved only in your browser
- No uploads, no analytics, no tracking

**My Car (optional): as private as the server you use**

- Porsche does not allow requests directly from a web page. Your login, your PIN, car data and commands therefore pass through the server of this app
- The server does not store them. The Porsche session is saved only in your browser
- Whoever runs the server could change it and read your data. Host it yourself, or use only a server that you trust

**Other services**

- OpenStreetMap receives the location of your car only when you press "Show map", and the text of an address only when you search for it
- Photos of the car load directly from Porsche

## Supported Vehicles

- **Porsche:** Taycan, Taycan Cross Turismo, Taycan Sport Turismo, Macan Electric and Cayenne Electric
- **Audi:** e-tron GT, S e-tron GT and RS e-tron GT, from exported files

The app has the official range and consumption of 60 model versions. See the [full list](wiki/Settings-and-Configuration.md#vehicle-model).

## Development

Built with React, Vite, Tailwind CSS and Recharts. You need Node 22.22.2+, 24.15+ or 26+.

```bash
npm ci && npm run server:install
npm run dev:full   # App on http://localhost:5173, with the server for My Car
npm test
```

- [Building and Self-Hosting](wiki/Building-and-Self-Hosting.md): all scripts and deployment options
- [AGENTS.md](AGENTS.md): structure and rules of the code, for people and coding agents
- [Porsche API](docs/spec/porsche.md): catalogue and OpenAPI definition
- [Roadmap](wiki/Roadmap.md): ideas for later

Bug reports and pull requests are welcome.

## License

[MIT](LICENSE)

---

<p align="center">
  Made with care for Porsche EV and Audi e-tron GT owners by <a href="https://github.com/jpleite">jpleite</a>
</p>
