# Glossary

A reference guide to electric vehicle terminology and terms used in Porsche EV Insights.

## Battery and Charging

### Battery Capacity

The amount of energy a battery can store, measured in kilowatt-hours (kWh). Porsche EVs typically have batteries ranging from 79.2 kWh to 105 kWh gross capacity.

**Gross vs. Usable:** Gross capacity is the total battery size. Usable capacity is the portion accessible for driving (typically 90-95% of gross), as some is reserved for battery management and longevity.

### Charge Cycle

The driving from one charge to the next, as the car reports it: its distance and consumption. It comes from the "Since Charge" export or the charge history of the account. A charge cycle says nothing about the charge itself; see Charging Session.

### Charging Session

One charge, as the Porsche account reports it: start, end, energy, power and type (AC or DC). The dashboard uses AC sessions, and sessions without a type at 22 kW or less.

### Full Equivalent Cycle

The driving energy divided by the usable battery: how many full batteries your driving used. If you use 50% of the battery twice, that equals one full cycle. The Battery tab shows it as Full Cycles.

### Regenerative Braking (Regen)

A system that recovers kinetic energy during braking and coasting, converting it back to electricity to recharge the battery. This is why EVs are often more efficient in stop-and-go traffic than steady highway driving.

### State of Charge (SoC)

The current charge level of the battery as a percentage. For example, 80% SoC means the battery has 80% of its usable capacity available.

### Preconditioning

Heating or cooling the battery and cabin while the vehicle is still plugged in. This uses grid power instead of battery power, preserving range and ensuring optimal battery temperature for driving.

### Charging Loss

Energy lost during the charging process, typically 10-15% for AC charging. This energy converts to heat rather than being stored in the battery.

### Charging Efficiency

The share of the grid electricity that reaches the battery. The dashboard uses 90% unless you change it in Settings. Grid electricity = battery energy / charging efficiency.

### Off-Peak Charging

Charging during periods when electricity demand (and often prices) are lower, typically overnight. Many utilities offer time-of-use rates with significant discounts during off-peak hours.

### Off-Peak Share

The share of the kWh of your AC sessions that fell inside your off-peak window. The dashboard estimates it from each session's start and net charging time, taking the charge as one block at even power.

## Consumption and Efficiency

### Consumption

The amount of energy used per unit of distance. In metric, expressed as kWh/100km (lower is better). In imperial, often expressed as mi/kWh (higher is better) or kWh/mi (lower is better).

### WLTP

Worldwide Harmonised Light Vehicle Test Procedure. A standardized testing protocol used in Europe and other regions to measure vehicle range and consumption. WLTP figures are measured in laboratory conditions and are typically more optimistic than real-world results.

### EPA

Environmental Protection Agency. The US government agency that establishes fuel economy and electric vehicle efficiency ratings. EPA tests use different driving cycles than WLTP and typically result in lower range estimates that are closer to real-world driving.

### MPGe (Miles Per Gallon equivalent)

A US EPA metric for comparing electric vehicle efficiency to gasoline vehicles. Based on the energy content of gasoline (33.7 kWh per gallon), MPGe converts EV energy consumption to an equivalent MPG figure. Formula: MPGe = 3370 / (kWh per 100 miles). Higher is better.

### Real-World Range

The actual distance a vehicle can travel on a full charge under real driving conditions. Typically 70-85% of WLTP range due to factors like climate control, driving style, and road conditions.

### Range Efficiency

The percentage of WLTP range achieved in real-world driving. Calculated as (Actual Range / WLTP Range) x 100.

### Sweet Spot

The speed range where an EV achieves optimal efficiency. For most EVs, this is typically 40-70 km/h, where aerodynamic drag is low but regenerative braking opportunities exist.

### Hypermiling

Driving techniques aimed at maximizing efficiency, such as gentle acceleration, anticipating stops, and maintaining steady speeds.

## Vehicle Specifications

### Performance Battery (PB)

Porsche's standard battery option, typically with smaller capacity (79.2 kWh gross in Taycan).

### Performance Battery Plus (PB+)

Porsche's larger battery option, offering more range (105 kWh gross in Taycan).

### J1 Platform

Porsche's dedicated electric vehicle platform, used by the Taycan and shared with the Audi e-tron GT.

**J1.1:** First generation (2019-2023)
**J1.2:** Updated version with improved efficiency and features (2024+)

### PPE Platform

Premium Platform Electric. Porsche's newer EV platform used by the Macan Electric and Cayenne Electric, developed jointly with Audi.

### RWD

Rear-wheel drive. A configuration where only the rear wheels receive power. Often the most efficient configuration.

### AWD / 4

All-wheel drive. A configuration where all four wheels receive power through front and rear electric motors. Taycan "4" models use AWD.

## Environmental Terms

### CO2 (Carbon Dioxide)

The primary greenhouse gas produced by burning fossil fuels. EVs produce zero direct CO2 emissions, though electricity generation may produce CO2 depending on the grid mix.

### Grid CO2 Intensity

The amount of CO2 produced per unit of electricity generated, measured in grams per kWh (g/kWh). Varies significantly by region based on the energy sources used. The dashboard uses the 2025 yearly averages of Ember for the grid country in Settings.

### Well-to-Wheel Emissions

Total emissions from energy extraction through vehicle use. For EVs, this includes power plant emissions. For petrol cars, it includes extraction, refining, and combustion. The dashboard compares both from well to wheel: 2.90 kg CO2e per litre of petrol.

### Tailpipe Emissions

Emissions produced directly by the vehicle. EVs have zero tailpipe emissions, while petrol cars emit CO2, NOx, and particulates.

### Carbon Footprint

The total CO2 emissions associated with an activity or product. For vehicles, this includes manufacturing, operation, and disposal.

## Trip Categories

### Micro Trip

A trip under 5 km. These trips typically have the worst efficiency because the battery and motor don't reach optimal operating temperature.

### Short Trip

A trip between 5-10 km. Still affected by cold-start inefficiency but better than micro trips.

### Medium Trip

A trip between 10-20 km. Generally represents a baseline efficiency level.

### Long Trip

A trip between 20-50 km. Often shows improved efficiency as systems reach optimal temperature.

### Very Long Trip

A trip over 50 km. Usually the most efficient per-kilometer due to steady-state operation, though high-speed highway sections may reduce this advantage.

## Financial Terms

### Cost per Kilometer/Mile

The fuel/energy cost to travel one unit of distance. EVs typically cost 2-5x less per km/mile than equivalent petrol vehicles.

### Petrol Equivalent

The hypothetical cost if the same trips were made in a petrol vehicle, used for comparison purposes.

### Total Savings

The cumulative difference between petrol equivalent cost and actual electricity cost.

### Savings Rate

The percentage reduction in fuel costs compared to a petrol equivalent, typically 50-75% for EVs.

## Units of Measurement

### kWh (Kilowatt-hour)

A unit of energy equal to one kilowatt of power used for one hour. Used to measure battery capacity and energy consumption.

### kW (Kilowatt)

A unit of power equal to 1,000 watts. Used to measure charging speed and motor output.

### km/h (Kilometers per hour)

Speed measurement used in metric regions.

### mph (Miles per hour)

Speed measurement used in imperial regions (UK, US).

### L/100km (Liters per 100 kilometers)

Fuel consumption measurement used in metric regions. Lower is better.

### MPG (Miles per gallon)

Fuel economy measurement used in imperial regions. Higher is better. Note: UK and US gallons differ in size.

### MPGe (Miles per gallon equivalent)

US EPA measurement for electric vehicle efficiency. Allows comparison with gasoline vehicles by expressing EV efficiency in familiar MPG terms. Based on 33.7 kWh = energy in 1 gallon of gasoline.

### g/kWh (Grams per kilowatt-hour)

Unit for measuring carbon intensity of electricity generation.

## Dashboard-Specific Terms

### Since Start

The My Porsche app export containing individual trip records, from engine start to engine stop.

### Since Charge

The My Porsche app export containing charging cycle records, from one charge to the next.

### Merge Mode

Dashboard feature that adds new trips to existing data while detecting and removing duplicates.

### Replace Mode

Dashboard feature that deletes the trips of the current car and replaces them with the newly uploaded trips. Other cars keep their trips.

### Duplicate Trip

A trip that the dashboard already has: it ends within 2 minutes of a saved trip and differs by less than 1 km. A merge skips it.

### Recorded Days

The days from the first to the last trip, without holes of more than 30 days without a trip, such as the time between two imports. Averages per month and the projections use them.

### Trip Without Consumption

A trip whose consumption is unknown, from an empty or zero cell. It counts in trips and distance, but not in energy, consumption, cost or CO2.

### Time View

The dashboard's aggregation setting for charts (Day, Week, or Month).

## Driving Profile Terms

### Urban Commuter

A driving pattern characterized by regular weekday trips during rush hours, typical of daily work commutes.

### Mixed Use

A driving pattern with no dominant characteristic, combining various trip types and schedules.

### Highway Cruiser

A driving pattern characterized by longer trips, higher average speeds, and significant highway driving.

### Weekend Tripper

A pattern where weekend driving significantly exceeds weekday driving, suggesting leisure-focused use.

## Porsche-Specific Terms

### Taycan

Porsche's first fully electric vehicle, a four-door sports sedan available in multiple performance levels.

### Cross Turismo

Station wagon (estate) variant of the Taycan with increased cargo space and slightly raised suspension.

### Sport Turismo

A slightly sportier station wagon variant positioned between the standard sedan and Cross Turismo.

### Macan Electric

Porsche's electric compact SUV, based on the PPE platform.

### Cayenne Electric

Porsche's electric mid-size SUV, the electric variant of the Cayenne.

### Turbo (EV context)

In Porsche EVs, "Turbo" denotes high-performance variants (there's no actual turbocharger). It indicates higher power output.

### Turbo S

Higher-performance variant above Turbo, with maximum power output.

### Turbo GT

The highest-performance Taycan variant, optimized for track performance.

### GTS

Gran Turismo Sport. A performance variant positioned between the S and Turbo models.

## Related Information

- For dashboard usage, see [Understanding the Dashboard](Understanding-the-Dashboard.md)
- For CSV data details, see [CSV Data Format Reference](CSV-Data-Format-Reference.md)
- For efficiency concepts, see [Efficiency Tab](Efficiency-Tab.md)
