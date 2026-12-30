# My Car Tab

The My Car tab shows your Porsche and lets you control it. What you see depends on what your car and your Porsche Connect service support.

**Warning:** This uses an unofficial API that Porsche does not support. Actions affect your real car.

![My Car with a simulated car. Quick actions and other sections appear when your car supports them](images/mycar.png)

1. [Car](#at-the-top): model, year, VIN and lock state
2. [Data age](#at-the-top), and Refresh from car
3. [Status cards](#at-the-top): battery and range, charging, tire pressure, mileage
4. [Charging](#charging), open
5. [Service and warnings](#service-and-warnings), closed with its summary
6. [Places](#places)

## Requirements

1. A Porsche account with a car and an active Porsche Connect service
2. The server of the app: the container, Vercel, or `npm run dev:full`. Static hosting is not enough. See [Building and Self-Hosting](Building-and-Self-Hosting.md)

## Connecting

1. Open **My Car** and choose to connect
2. Sign in with your Porsche ID. Porsche sometimes asks for the text in a picture
3. The cars of your account appear in the car selector at the top of the page, and their trips download automatically

## Several cars

My Car shows the car that is selected at the top of the page. Each confirmation names that car. You cannot change the car while a command runs. A car that is no longer in your account keeps its trips, but My Car asks you to connect.

## At the top

- **Car:** model, year, VIN and if it is locked
- **Data age:** how old the values are. **Refresh from car** wakes the car and reads new values. This uses a little battery, so it is possible only once every 10 minutes
- **Status cards:** battery and range, charging, tire pressure, mileage
- **Quick actions:** lock, unlock, climate, lights and horn

## Sections

Click a section to open or close it. A closed section shows a short summary, in amber or red when something needs attention.

### Charging

- Click the charge target, battery care mode or plug release to change it
- **Stop charging** appears only while the car allows it. To charge again, you must unplug the cable and plug it in again
- See [Battery → Charging](Battery-Tab.md#charging-history) for past sessions and power curves

### Climate and timers

- Climate state and outside temperature
- Departure timers: add, edit or delete. A timer can also heat or cool the car before you leave

### Doors and lights

Doors, windows, lids, parking brake and parking light.

### Service and warnings

- Next service, warnings from the car, battery warnings and software updates
- **Wear and service parts:** how urgently each part needs service
- **Breakdown call:** alerts the Porsche service center and shows the phone number to call. Never use it as a test. If someone is hurt, call the emergency number first

### Places

- **Last known location:** press **Show map** to see it
- **Saved destinations:** the places in the navigation of your car
- **Location alarms:** Porsche records when the car enters or leaves a circle around a place

### Photos

Pictures of your car from Porsche.

## Sending a command

1. Choose the action and confirm it. Unlocking also needs your four-digit Porsche PIN
2. Wait for the result next to the button. This can take up to two minutes

- **Done:** Porsche confirmed the action
- **The car does not show the change:** press **Refresh from car** and check again
- **Failed:** the car did not do it. The reason is shown if Porsche sends one

## Privacy

- Porsche does not allow requests directly from a web page. Your login, your PIN, car data and commands pass through the server of the app
- The server does not store them. The Porsche session is saved only in your browser
- Whoever runs the server could change it and read your data. Host it yourself, or use only a server that you trust
- OpenStreetMap receives the location of your car only when you press **Show map**, and the text of an address only when you search for it
- Photos load directly from Porsche

## Troubleshooting

**The server is not available:** start it with `npm run dev:full`, or check the container.

**An action is missing:** the app shows only the actions that your car reports as available.

**An action is not allowed:** sign out and sign in again, so that Porsche grants the current permissions.

**Values are old:** the car sends data only at certain times. Press **Refresh from car**.

**The location is missing:** the car did not report one, or private mode is on in the car.
