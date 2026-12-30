# Battery Tab

The Battery tab provides analysis of your real-world range, charging patterns, and how your actual performance compares to official specifications.

![The Battery tab with sample data](images/battery.png)

1. [Real-world range](#real-world-range), against the [official range](#comparison-with-the-official-range)
2. [Energy per trip](#energytrip), consumption against the official value, [best and worst month](#best-and-worst-month), and winter range
3. Consumption trend, against the official consumption
4. [Range by Season](#range-by-season)
5. [Charging](#charging) covers [charge cycles](#charge-cycles), [AC sessions](#ac-charging-sessions), [charging losses](#charging-losses), [full cycles](#full-cycles) and [charging history](#charging-history)

## Purpose

This tab answers questions like:
- What's my real-world range?
- How does my range compare to the official rating?
- How does my range change between summer and winter?
- How much of the battery do I use between charges?
- How large are my AC charging sessions?

A figure without the data it needs is hidden. Range needs the battery size; the official comparison needs the model. When the car has no model, the tab shows a model picker; picking a model also fills the battery size.

## Real-World Range Analysis

### Real-World Range

Your expected range based on real driving data:

```
Usable Battery (kWh) / Average Consumption (kWh/100km) x 100
```

This is your personalized range figure based on how you actually drive, not laboratory conditions.

### Comparison with the Official Range

With a model, the hero line shows your range as a share of the official range: WLTP in metric units, EPA in US units.

```
Real-World Range / Official Range
```

Typical real-world values are 70-85% of WLTP. A card also shows your consumption against the official consumption, and the consumption trend shows the official value as a dashed line.

### Energy/Trip

Average energy at the battery per trip with a consumption:

```
Total Energy / Trips with consumption
```

### Battery/Trip

How much of your usable battery a typical trip uses:

```
Energy/Trip / Usable Battery
```

### Best and Worst Month

Your most and least efficient months, from months with at least 3 trips and 100 km with a consumption. The worst month shows only when two months qualify.

### Full Cycles

How many full batteries your driving used:

```
Total Energy / Usable Battery
```

### Charging Losses

The estimated energy that the grid delivered but the battery did not receive:

```
Total Energy / Charging Efficiency - Total Energy
```

The charging efficiency is set in Settings (default 90%).

## Range by Season

A chart of the estimated range in each season with at least 5 trips and 100 km with a consumption. The official range is a dashed line. When both summer and winter qualify, cards show the summer range, the winter range and the drop between them. The seasons follow the hemisphere of the grid country in Settings.

## Charging

### Charge Cycles

Porsche reports a charge cycle for each charge: the distance and the consumption since the previous charge. They come from the "Since charge" file or from the account. With at least 2 cycles, the tab shows:

- **Distance/Charge** - The average distance of a cycle.
- **Energy/Charge** - The average energy of the cycles with a consumption.
- **SOC Used/Cycle** - Energy/Charge as a share of the usable battery.
- **Charges/Week** - Charges per week, without holes of more than 30 days between two charges.

### AC Charging Sessions

With at least 3 completed AC sessions that have both average power and net charging time, the tab shows their count, the date of the first one and the median energy per session. A session without a type counts as AC if its average power was at most 22 kW.

With the off-peak tariff on, the [Costs Tab](Costs-Tab.md) estimates the share of these sessions inside the off-peak window.

### Charging History

Open **Battery → Charging** to see the selected car’s sessions, newest first. The list includes AC, DC and sessions without a reported type. It works even before you have any trips.

Each row shows average power in kW multiplied by the hours spent actively charging. The value in brackets is Porsche’s reported total, which might be wrong. Point at it, or tap the **?** above the list, for an explanation. For example, a session at 5 kW for 2 hours with a reported total of 12 kWh shows **10 kWh [12 kWh]**. If power or net charging time is missing, the row can still show the reported total in brackets. The dashboards skip that session when calculating energy and cost.

Tap a row to see when charging started and ended, how long the battery received power, and when the cable was connected and disconnected. The car can report different times for each. Tap again to close the row.

The car reports its power curve separately. The app saves the samples in your browser and matches them to a session by car and exact start time. The chart shows power over elapsed time, with a dashed line for average power and a second line for battery level when available. Tap or point at a sample for its values. For sessions without a saved curve, bars compare the reported start and end levels and the average and peak power.

## Understanding Range

### Why Real Range Differs from WLTP

WLTP testing uses standardized conditions:
- Laboratory controlled temperature (23°C)
- No climate control usage
- Specific driving cycles
- Fully charged battery
- New vehicle

Real-world driving differs:
- Variable temperatures
- Heating/cooling usage
- Different driving patterns
- Partial charges
- Battery aging

### Factors Affecting Range

**Major impacts (can change range by 20-40%):**
- Temperature (cold weather is worst)
- Climate control usage
- Speed (highway driving uses more)
- Driving style (aggressive vs. smooth)

**Moderate impacts (5-15%):**
- Elevation changes
- Wind conditions
- Tire pressure
- Cargo weight

**Minor impacts (1-5%):**
- Tire type
- Wheel size
- External accessories

### Range Anxiety Tips

1. **Know your real range** - This tab gives you accurate expectations
2. **Use 80% as planning range** - Leave buffer for unexpected situations
3. **Plan charging stops** - On long trips, plan where to charge
4. **Precondition the battery** - Warm battery = better range
5. **Monitor consumption** - If consumption spikes, adjust driving or plan a stop

## Battery Health Notes

This dashboard does not measure battery health directly (that would require diagnostic data not available in trip exports). However, you can infer battery condition by:

- Comparing your range over time (significant decline might indicate degradation)
- Noting if winter range impact is getting worse
- Tracking if your consumption is increasing for similar trips

Porsche batteries are designed for minimal degradation. Most owners see less than 10% capacity loss over the first 100,000 km.

## Configuration

For accurate battery analysis, ensure you've configured:

1. **Vehicle Model** - Provides the official values for comparison. Choose it here or in Settings.
2. **Battery Capacity** - The usable capacity. It fills in when you choose a model, and stays empty until then.

You can adjust battery capacity in Settings if your vehicle differs from the standard configuration or if you want to account for some degradation.

## Related Information

- For efficiency details, see [Efficiency Tab](Efficiency-Tab.md)
- For cost of charging, see [Costs Tab](Costs-Tab.md)
- For charging recommendations, see [Insights Tab](Insights-Tab.md)
- For battery and range terms, see [Glossary](Glossary.md)
