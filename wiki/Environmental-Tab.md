# Environmental Tab

The Environmental tab calculates your carbon footprint and compares it to what a petrol vehicle would have emitted, helping you understand your positive environmental impact.

![The Environmental tab with sample data](images/environmental.png)

1. [Hero metric](#hero-metric): CO2 saved, with your emissions, petrol emissions, reduction and petrol avoided
2. [Stat cards](#stat-cards): CO2 saved, trees, and CO2 per km of both
3. [Monthly CO2 Comparison](#monthly-emissions-comparison)
4. [CO2 Saved](#cumulative-co2-saved), added up
5. [Understanding Your Impact](#understanding-the-numbers): the grid and petrol values in use

## Purpose

This tab answers questions like:
- How much CO2 have I produced?
- How much CO2 have I avoided?
- What's the equivalent in everyday terms?
- How do my emissions compare month over month?

## Hero Metric

At the top of this tab, you'll see a prominent display of:

**Total CO2 Saved**

The total kilograms of CO2 you've avoided by driving electric instead of a petrol car. This is accompanied by a tree equivalent, helping put the number in perspective.

For example: "You've saved 450 kg of CO2 - equivalent to 21 trees absorbing CO2 for a year"

## Stat Cards

Both sides count from well to wheel, and over the same distance: the distance of the trips with a known consumption. Without any consumption, the tab shows no figures. A line under the cards lists the assumptions: grid intensity and its source, charging efficiency, and the petrol value with its source.

### CO2 Produced (Your Vehicle)

The CO2 of the electricity drawn from the grid for your driving, charging losses included.

**Calculation:**
```
Total Energy (kWh) / Charging Efficiency x Grid CO2 Intensity (g/kWh)
```

Also shows your emissions per kilometer.

### CO2 Petrol Would Produce

What the same distance would have emitted in a petrol car, fuel production included.

**Calculation:**
```
Petrol Consumed (L) x CO2 per Liter (g/L)
```

Where petrol consumed is based on your configured petrol consumption rate.

### Reduction Percentage

How much lower your emissions are compared to petrol:

```
CO2 Saved / Petrol CO2
```

Typical reductions range from 50-80% depending on your grid's carbon intensity.

### Liters of Petrol Avoided

The volume of petrol not burned thanks to driving electric:

```
Distance with consumption (km) / 100 x Petrol Consumption (L/100km)
```

This helps visualize the physical fuel you're not using.

## Charts

### Monthly Emissions Comparison

A grouped bar chart showing side-by-side emissions for each month:

- **Green/blue bars** - Your actual EV emissions
- **Gray/red bars** - What petrol would have emitted

The visual gap between bars represents your monthly CO2 savings.

**What to look for:**
- Consistent reduction gap = steady environmental benefit
- Seasonal variations (winter driving may have higher consumption)
- Months with heavy driving show larger savings

### Cumulative CO2 Saved

An area chart showing your total CO2 savings accumulating over time. This growing curve represents your lifetime environmental contribution.

**What to look for:**
- Steady upward trend
- The total at the right side = your total environmental benefit
- Steeper sections indicate periods of more driving (more savings)

## Understanding the Numbers

### Grid CO2 Intensity

Choose the electricity grid of your country in Settings. The values are the 2025 yearly averages of [Ember](https://ember-energy.org/data/yearly-electricity-data/), in g CO2 per kWh of electricity generated. **Default:** EU average, 211 g/kWh.

| Grid | g/kWh |
|------|-------|
| Norway | 28 |
| Sweden | 36 |
| France | 41 |
| EU average | 211 |
| United Kingdom | 218 |
| Germany | 334 |
| United States | 384 |
| Poland | 591 |
| India | 666 |

Settings lists 43 grids. Choose "Custom" to enter your own value, for example from a green electricity tariff. These are averages of generation; they leave out imports and the time of day you charge.

Even on carbon-heavy grids, EVs typically produce fewer lifetime emissions than petrol cars due to the efficiency of electric motors.

### Petrol Emissions

The dashboard uses **2.90 kg CO2e per litre** of petrol, from well to wheel. It is the [JEC Well-to-Wheels report v5](https://publications.jrc.ec.europa.eu/repository/handle/JRC121213) value for EU petrol (E0):
- Combustion: 73.4 g/MJ
- Production and transport of the fuel: 17.0 g/MJ
- 43.2 MJ/kg at 743 kg/m³

### Tree Equivalent

The calculation assumes a tree absorbs approximately **21 kg of CO2 per year**. This is an average for mature trees.

It's a simplified metric meant to make large numbers relatable, not a precise scientific measurement.

## Why EVs Are Better for the Environment

### The Efficiency Factor

Electric motors are roughly 85-90% efficient at converting energy to motion. Petrol engines are only about 25-30% efficient. This fundamental difference means EVs use less primary energy even when that energy comes from fossil fuels.

### The Grid Gets Cleaner

As more renewable energy is added to electrical grids, EVs automatically become cleaner without any changes to the vehicle. A petrol car's emissions are fixed by the fuel it burns.

### No Tailpipe Emissions

EVs produce zero emissions at the point of use. This is particularly important for urban air quality, where vehicle exhaust contributes to health problems.

### Lifetime Analysis

When considering manufacturing, usage, and disposal:
- EVs have higher manufacturing emissions (battery production)
- EVs have much lower usage emissions
- Over a typical vehicle lifetime, EVs produce 50-70% fewer total emissions

## Improving Your Environmental Impact

Even with an EV, you can further reduce your carbon footprint:

1. **Charge with renewables** - Home solar or green electricity tariffs
2. **Drive efficiently** - Lower consumption = fewer grid emissions
3. **Charge during high-renewable periods** - Daytime in solar-heavy grids
4. **Combine trips** - Fewer miles = fewer emissions
5. **Choose the right vehicle size** - Smaller batteries have lower manufacturing impact

## Limitations of This Analysis

This tab provides estimates based on:
- Yearly average grid intensity (your supplier and charging hours may differ)
- Standard petrol emissions factors
- Simplified tree absorption rates

For precise carbon accounting, you would need:
- Your specific utility's carbon intensity data
- Time-of-day charging patterns
- Local environmental factors

The dashboard's calculations are directionally accurate and useful for understanding your impact, even if not precise to the gram.

## Related Information

- For efficiency details affecting emissions, see [Efficiency Tab](Efficiency-Tab.md)
- For cost savings, see [Costs Tab](Costs-Tab.md)
- For environmental terms, see [Glossary](Glossary.md)
