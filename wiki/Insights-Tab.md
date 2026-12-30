# Insights Tab

The Insights tab states facts measured in your trips and charges, each with tips that fit it, and projects your driving forward.

![The Insights tab with sample data](images/insights.png)

1. [Driving profile](#driving-profile-banner)
2. Your consumption against the official consumption of your model
3. [Measured insights](#measured-insights): each shows only with enough data
4. The "?" next to a title explains how the value is calculated
5. [Projections](#projections) for a year, 5 years and the next 30 days
6. [General Advice](#general-advice), not based on your data

## Purpose

This tab answers questions like:
- What type of driver am I?
- How does my consumption compare to the official value?
- What do my trips and charges show?
- What will my driving cost me over time?

## Driving Profile Banner

At the top of the tab, a banner shows your driving profile and, with a model, your consumption against the official value (WLTP in metric units, EPA in US units). Without a model, the banner offers the model picker.

### Profile Types

The profile follows your average trip distance:

| Profile | Average trip |
|---------|--------------|
| Urban Commuter | under 15 km |
| Mixed Use | 15 to 30 km |
| Highway Cruiser | 30 km or more |

## Measured Insights

Each insight shows only when its data is enough and the effect is large enough. They always come in this order. The "?" next to each title, the driving profile and the projections explains how the value is calculated. Only trips with a consumption count for consumption.

### Short Trips

**Appears when:** at least 5 trips and 20 km under 10 km, and at least 5 trips and 20 km of 10 km or more, have a consumption, and their consumption differs by 10% or more.

**Says:** how much more, or less, energy per km short trips use, with both values.

**Tip:** combine short trips, when they use at least 15% more and make up at least 30% of the trips.

### Winter Range

**Appears when:** the [Battery Tab](Battery-Tab.md) has a summer and a winter range, and winter is at least 10% lower. This needs the battery size.

**Says:** the estimated range in summer and in winter.

**Tips:** precondition while plugged in; use seat and steering wheel heating before cabin heating.

### Efficiency Trend

**Appears when:** there are at least 180 recorded days, each of the last two 90-day windows has 200 km with a consumption, and the consumption changed by 5% or more.

**Says:** how much the consumption rose or fell in the 90 days to the latest trip, against the 90 days before.

### Weekend Trips

**Appears when:** there are at least 5 weekday and 5 weekend trips, and one side's average trip is at least 1.5 times as long as the other's.

**Says:** how many times longer the weekend or the weekday trips are, with both averages.

### Long Trips

**Appears when:** at least 3 trips of 100 km or more have a consumption.

**Says:** their average consumption, and with the battery size the range at that consumption.

### Your Efficiency Sweet Spot

**Appears when:** a speed range has at least 5 trips and 50 km with a consumption, and its consumption is below your average.

**Says:** the most efficient speed range and its consumption.

### Daily Commuter

**Appears when:** more than 30% of the trips with a time end between 7:00 and 9:00, or between 17:00 and 20:00.

**Says:** the share of these trips.

### AC Charging

**Appears when** the car has at least 3 completed [AC charging sessions](Battery-Tab.md#ac-charging-sessions) with average power and net charging time.

**Shows** the median session energy calculated from average power and net charging time. With the off-peak tariff on, it adds the off-peak share and the possible saving when less than half was off-peak.

**Tip:** set a charging timer for the off-peak window, with the off-peak sentence.

## General Advice

A separate card lists advice that does not come from your data: charge to 80% daily, precondition while plugged in, use seat heating, keep the tyre pressure, and remove roof boxes.

## Projections

Projections use the recorded days: from the first to the last trip, without holes of more than 30 days. They show from the first trip on. With fewer than 30 recorded days, a note says that they are less reliable.

### A Year

- **Annual Distance** and **Annual Trips** - The recorded totals per recorded day, times 365.
- **Driving energy** - Annual distance at your average consumption.
- **Grid electricity** - Driving energy with the charging losses.
- **Annual Electricity Cost** and **Annual Savings** - From the grid electricity and the petrol comparison of the [Costs Tab](Costs-Tab.md).

When some trips lack a consumption, a note says which share of the distance the average consumption comes from.

### 5 Years

The yearly distance and savings times 5, if prices and driving stay the same.

### Next 30 Days

Distance and trips per 30 days, from the last 90 days, or from all recorded days when there are fewer.

## How Insights Are Generated

All analysis happens locally in your browser. No data is sent to any server for analysis.

## Improving Your Insights

To get more accurate and useful insights:

1. **More data is better** - Projections are more reliable from 30 recorded days; the trend needs 180
2. **Include charging data** - Upload the Since Charge file, or connect the account for charging sessions
3. **Cover all seasons** - Range by season needs summer and winter driving
4. **Select your vehicle** - Enables the official comparisons and range

## Limitations

The insights are based on:
- Statistical analysis of your trip data
- Comparison to general EV best practices
- Your vehicle's official specifications

They cannot account for:
- Your specific road conditions
- Your exact electricity rates
- Local climate variations
- Personal preferences and constraints

Treat recommendations as suggestions to consider, not rules to follow.

## Related Information

- For detailed efficiency analysis, see [Efficiency Tab](Efficiency-Tab.md)
- For cost projections, see [Costs Tab](Costs-Tab.md)
- For battery and charging details, see [Battery Tab](Battery-Tab.md)
