# Overview Tab

The Overview tab is your dashboard homepage, providing a quick summary of your driving statistics and trip distribution.

![The Overview tab with sample data](images/overview.png)

1. How many trips have no consumption. They count in trips and distance, but not in energy, cost or CO2
2. [Stat cards](#stat-cards): totals, charge cycles, short trips and the monthly average
3. [Last 30 days](#last-30-days), with the change against the 30 days before
4. [Time view](#time-view-details): day, week or month for the chart below
5. [Distance & Trips](#distance--trips-over-time) over time
6. [Trip Type Distribution](#trip-type-distribution) by distance

## Purpose

This tab answers the question: "What does my overall EV usage look like?"

It gives you a high-level view without diving into the details available in other tabs.

## Stat Cards

The top section displays up to eight key metrics in card format. A card without data is hidden or shows a dash.

### Total Trips

The count of all recorded trips in your data. A trip is defined as a journey from when you started the car to when you turned it off.

### Total Distance

The cumulative distance traveled across all trips. Displayed in your chosen unit (km or miles).

### Total Energy

The energy that the battery delivered for driving, in kWh, from each trip's distance and consumption. It is not the electricity drawn from the grid: charging losses come on top (see [Costs Tab](Costs-Tab.md)).

Some trips have no consumption, for example when the file has an empty consumption cell. They count in trips and distance, but not in energy or consumption. A note above the figures says how many there are. Without any consumption, the energy figures show a dash.

### Average Consumption

Total energy divided by the distance of the trips with a consumption, shown in your chosen format (kWh/100km, km/kWh, etc.). A long trip therefore counts more than a short one. Lower is better for consumption-per-distance formats; higher is better for distance-per-energy formats.

### Total Charge Cycles

The number of charge cycles that the car reports: the "Since charge" file, or the charge history of the account. The card is hidden with fewer than 2 cycles.

### Trips Per Charge

How many trips you take between two charges. Only the time between charges that the trip history fully covers counts, and a trip at the moment of a charge counts once. The card is hidden with fewer than 2 such intervals.

### Short Trips %

The percentage of your trips that are under 10 km. High percentages (above 40%) may indicate opportunities to combine trips for better efficiency.

### Monthly Average

Your distance per month of 30.44 days, over the recorded days: from the first to the last trip, without holes of more than 30 days without a trip, such as between two imports. It shows a dash under 30 recorded days.

## Last 30 Days

The 30 days that end on the day of the latest trip: distance, trips and consumption. With at least 60 recorded days, each value shows its change against the 30 days before.

## Charts

### Distance & Trips Over Time

A combined chart showing two data series:

- **Bars** - Total distance per period (colored in blue/sky)
- **Line** - Number of trips per period (with markers)

Use the time view selector to switch between:
- **Day** - Each bar/point is one day
- **Week** - Each bar/point is one week (labeled W01, W02, etc.)
- **Month** - Each bar/point is one calendar month

The dual-axis design lets you see both metrics together. The left axis shows distance; the right axis shows trip count.

**What to look for:**
- Consistent patterns vs. sporadic usage
- Correlation between trips and distance (many short trips vs. fewer long trips)
- Trends over time (increasing or decreasing usage)

### Trip Type Distribution

A pie chart breaking down your trips by distance category:

| Category | Distance Range | Color |
|----------|----------------|-------|
| Micro | Less than 5 km | Red |
| Short | 5-10 km | Orange |
| Medium | 10-20 km | Yellow |
| Long | 20-50 km | Green |
| Very Long | Over 50 km | Blue |

Hover over any slice to see the exact count and percentage.

**What this tells you:**
- Your typical trip profile (mostly short hops vs. longer journeys)
- Potential efficiency opportunities (micro trips are least efficient)
- How you use your EV compared to traditional car usage patterns

## Interpretation Tips

### Healthy Usage Patterns

- Good variety of trip types
- Consistent monthly distance

### Potential Improvements

**High percentage of micro/short trips**

Very short trips don't allow the battery and motor to reach optimal operating temperature, leading to higher consumption. Consider combining errands into single trips.

**Erratic monthly patterns**

Large variations month-to-month are normal for occasional drivers but may indicate missed recording or app sync issues if unexpected.

## Time View Details

The time selector in this tab affects the Distance & Trips Over Time chart:

**Day view** works best when you have:
- A few weeks to a few months of data
- Regular daily driving
- Want to see weekday vs. weekend patterns

**Week view** works best when you have:
- Several months of data
- Want to see weekly trends
- Data that varies day-to-day

**Month view** works best when you have:
- Multiple months of data
- Want to see seasonal or long-term trends
- Don't need daily granularity

## Related Tabs

- For deeper time-based analysis, see [Patterns Tab](Patterns-Tab.md)
- For efficiency by trip type, see [Efficiency Tab](Efficiency-Tab.md)
- For cost impact of your usage, see [Costs Tab](Costs-Tab.md)
