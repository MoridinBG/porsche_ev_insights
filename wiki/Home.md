# Porsche EV Insights

Welcome to the Porsche EV Insights wiki. This documentation will help you get the most out of the dashboard for analyzing your Porsche EV or Audi e-tron GT trip data.

## What is Porsche EV Insights?

Porsche EV Insights is a privacy-first web application that transforms the trip data exported from the My Porsche app into meaningful analytics about your driving habits, efficiency, costs, and environmental impact. Your trip files are processed entirely in your browser and never leave your device.

## Supported Vehicles

The dashboard supports all Porsche electric vehicles and the Audi e-tron GT:

**Porsche**
- **Taycan Sedan** - Base RWD, 4, 4S, GTS, Turbo, Turbo S, Turbo GT
- **Taycan Cross Turismo** - 4, 4S, GTS, Turbo, Turbo S
- **Taycan Sport Turismo** - 4S, GTS
- **Macan Electric** - Base, 4, 4S, Turbo
- **Cayenne Electric** - Base, Turbo

**Audi** (J1 platform - same as Taycan)
- **e-tron GT** - Base, S, RS, RS performance (2021-2024 and 2025+ generations)

## Quick Start

1. Export your trip data from the My Porsche app (see [Exporting Data from My Porsche](Exporting-Data-from-My-Porsche.md))
2. Open your installation of the app (see [Building and Self-Hosting](Building-and-Self-Hosting.md))
3. Upload your CSV file(s)
4. Explore your driving analytics

## Wiki Contents

### Getting Started
- [Getting Started](Getting-Started.md) - First steps with the dashboard
- [Exporting Data from My Porsche](Exporting-Data-from-My-Porsche.md) - How to get your data from the app
- [Uploading and Managing Data](Uploading-and-Managing-Data.md) - Working with your data files

### Dashboard Tabs
- [Understanding the Dashboard](Understanding-the-Dashboard.md) - Navigation and overview
- [Overview Tab](Overview-Tab.md) - Summary metrics and trip distribution
- [My Car Tab](My-Car-Tab.md) - Live status and remote control
- [Patterns Tab](Patterns-Tab.md) - Driving habits and time-based analysis
- [Efficiency Tab](Efficiency-Tab.md) - Consumption analysis and optimization
- [Costs Tab](Costs-Tab.md) - Financial comparison with petrol vehicles
- [Environmental Tab](Environmental-Tab.md) - CO2 savings and impact
- [Battery Tab](Battery-Tab.md) - Range analysis and charging optimization
- [Insights Tab](Insights-Tab.md) - Recommendations and predictions

### Configuration
- [Settings and Configuration](Settings-and-Configuration.md) - Customizing the dashboard

### Technical
- [Building and Self-Hosting](Building-and-Self-Hosting.md) - Running your own instance
- [CSV Data Format Reference](CSV-Data-Format-Reference.md) - Understanding the data structure

### Reference
- [Glossary](Glossary.md) - EV terminology and definitions

## Privacy First

Your data security is paramount. Porsche EV Insights:

- Processes your trip files entirely in your browser
- Never uploads your trip files
- Stores data only in your browser's local storage
- Allows you to delete all data at any time
- Connects to Porsche only if you use My Car. See [My Car](My-Car-Tab.md#privacy) for what is sent

## Contributing

Porsche EV Insights is open source. You can find the source code and contribute at [GitHub](https://github.com/MoridinBG/porsche_ev_insights). This is a fork of [jpleite/porsche_ev_insights](https://github.com/jpleite/porsche_ev_insights).

## Version

This documentation covers version 3.0.0. See the [changelog](../CHANGELOG.md).
