# AGENTS.md

Porsche EV Insights is a browser dashboard for Porsche and Audi EV trip data. The optional **My Car** tab shows and controls a real car through the unofficial Porsche Connect API. This is a fork of [jpleite/porsche_ev_insights](https://github.com/jpleite/porsche_ev_insights).

`CLAUDE.md` is a symlink to this file. Edit only `AGENTS.md`.

## Rules

- **Never send a command to a real car without the user's explicit approval for that command.** Test against a simulated car first. Waking the car also needs approval, because it uses battery.
- **Never send `B_CALL_TRIGGER` (breakdown call), not even as a test.** It alerts real people.
- Never save, log or send the Porsche PIN. It exists only while its dialog is open, and the server uses it for one hash.
- Never commit, log or print personal car data: VIN, location, addresses, email, tokens, or raw Porsche answers. Use invented values in tests, such as the VIN `AAAAAAAAAAAAAAAA2`.
- The server stays stateless. Porsche tokens stay in the user's browser.
- Send data to a third party, such as OpenStreetMap, only after the user chooses it. Say what is sent.
- Do not guess an API format. Look in the API documents below, and ask if they do not answer it.

## Commands

Needs Node 22.22.2+, 24.15+ or 26+ (see `engines` in `package.json`).

```bash
npm ci && npm run server:install   # Install the app and the local server
npm run dev:full                   # App on :5173, API on :3001
npm run dev                        # App only. My Car cannot connect
npm test                           # All tests (Vitest)
npx vitest run tests/places.test.js
npm run lint
npm run build
```

Without Node on the computer, run the same commands in `node:24-alpine` with the repo mounted.

Add changes that users notice to `CHANGELOG.md`.

Before you finish a change, run the tests, the lint and the build. All three must pass without errors or warnings.

## Deployments

The app does not depend on where it runs. The container is the main target, but a change must not break the others.

| Target | Files | My Car |
|---|---|---|
| Container | `Dockerfile`, `server/container.js`, `compose.example.yaml` | Yes |
| Vercel | `vercel.json`, functions in `api/` | Yes |
| Static files, such as GitHub Pages | `dist/` | No. Everything else must work |
| Development | `server/index.js` | Yes |

- A new file in `api/porsche/` becomes a function on every target. Start the name of shared code with `_`.
- Functions on Vercel keep nothing between requests and stop after 10 s (30 s for `login` and `wake`). The browser must therefore wait for slow commands, not the function.
- When the browser contacts a new address, add it to the CSP in `server/container.js`. Otherwise it fails only in the container.
- The session header can exceed 16 KB, so Node needs `--max-http-header-size=65536`. A reverse proxy may need a higher limit too.
- The app has no login of its own. Do not put settings of one installation, such as hostnames or addresses, into the repo.

## Structure

| Path | Content |
|---|---|
| `src/App.jsx`, `src/pages/`, `src/components/` | Interface. `components/tabs/` has one file per tab, `components/car/` has the parts of My Car |
| `src/hooks/` | State and effects |
| `src/analytics/`, `src/utils/` | Calculations and parsing without React. Most tests are for these |
| `src/services/` | CSV and ZIP processing, and the client for `/api` |
| `src/i18n/translations/` | Texts in 10 languages. A key that is missing in a language shows the English text |
| `api/porsche/` | Functions that talk to Porsche |
| `tools/porsche-probe.mjs` | Read-only tool that reports what a real car supports |

### How My Car works

- `api/porsche/_fields.js` lists the readings and commands to request. Porsche leaves out unknown names without an error, so a typing mistake looks like missing data.
- `src/utils/vehicleStatus.js` turns the answer into the status object. Components do not read raw Porsche data.
- `src/utils/carSummary.js` makes the one-line summaries of the closed sections. Add new problems there too, or a closed section hides them.
- A command goes from `components/car/` through `hooks/useCarCommand.js` to `api/porsche/command.js`. It is sent once and never repeated automatically, because the car may already have received it.
- `api/porsche/_commands.js` checks the options and builds the payload. Send only known commands and options.
- `DEPARTURES_EDIT` and `LOCATION_ALARMS_EDIT` replace the whole list. `command.js` reads the current list first. Keep that, or the other entries are deleted.
- Show a command only if the car reports it as enabled, and take limits from its metadata.
- Every command needs a confirmation dialog.

### Conventions of My Car

- Green, amber and red show a state: good, attention, problem. Blue means an action. Other icons are grey.
- Hide a value that the car does not send. Do not show it as zero or as good.
- Porsche times are UTC. Units are metric until `units` formats them for display.
- Names in browser storage start with `taycan_` or `porsche_` for historical reasons. Do not rename them: users would lose their data.

## Porsche API

- [docs/spec/porsche.md](docs/spec/porsche.md): short catalogue of operations and payloads.
- [docs/spec/porsche-openapi.yml](docs/spec/porsche-openapi.yml): full OpenAPI 3.1 definition, about 7,200 lines. Search it, do not read it whole.

The spec describes the known formats, not what each car supports. Keep these in mind:

- `PERFORMED` does not prove that something changed. Read the car again and compare.
- Do not repeat a request after a wrong PIN. It would count as a second wrong attempt.
- Cars differ. Rely on what the car reports, not on its model.
