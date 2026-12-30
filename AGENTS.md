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
npx vitest run tests/places.test.ts
npm run typecheck                  # TypeScript, strict
npm run lint
npm run build
```

Without Node on the computer, run the same commands in `node:24-alpine` with the repo mounted.

Add changes that users notice to `CHANGELOG.md`.

Before you finish a change, run the tests, the type check, the lint and the build. All four must pass without errors or warnings.

## Deployments

The app does not depend on where it runs. The container is the main target, but a change must not break the others.

| Target | Files | My Car |
|---|---|---|
| Container | `Dockerfile`, `server/container.ts`, `compose.example.yaml` | Yes |
| Vercel | `vercel.json`, functions in `api/` | Yes |
| Static files, such as GitHub Pages | `dist/` | No. Everything else must work |
| Development | `server/index.ts` | Yes |

- A new file in `api/porsche/` becomes a function on every target. Start the name of shared code with `_`.
- Functions on Vercel keep nothing between requests and stop after 10 s (30 s for `login` and `wake`). The browser must therefore wait for slow commands, not the function.
- When the browser contacts a new address, add it to the CSP in `server/container.ts`. Otherwise it fails only in the container.
- `dependencies` in `package.json` has only what the functions import at runtime. Packages that Vite bundles for the browser go in `devDependencies`, or they end up in the container.
- Node runs the server files directly, without a build. Use only TypeScript that Node can strip: no `enum`, no `namespace`, no parameter properties. Imports in `api/` and `server/` end in `.ts`.
- The session header can exceed 16 KB, so Node needs `--max-http-header-size=65536`. A reverse proxy may need a higher limit too.
- The app has no login of its own. Do not put settings of one installation, such as hostnames or addresses, into the repo.

## Structure

| Path | Content |
|---|---|
| `src/app/` | Start, page frame, navigation, and the coordination between features, such as backup and the merge offer |
| `src/features/connection/` | Sign-in, session, requests to the server of the app |
| `src/features/car/` | Saved cars and the current car, model catalogue, live status, commands, My Car |
| `src/features/trips/` | Trip shape, file readers, merge, statistics, the seven trip tabs |
| `src/features/settings/` | Preferences, settings page, backup format |
| `src/shared/` | Common interface parts, units, translations, storage helper |
| `src/shared/i18n/translations/` | Texts in 10 languages. A key that is missing in a language shows the English text |
| `api/porsche/` | Functions that talk to Porsche |
| `server/` | Container and development servers around the functions |
| `tests/` | Tests. `tests/support/` has the shared fixtures, the simulated Porsche server and the app renderer |
| `tools/porsche-probe.mjs` | Read-only tool that reports what a real car supports |

- Keep the files of a feature flat. Only interface parts go into a `components/` folder.
- `shared` does not import features.
- `trips` knows nothing about the Porsche connection or My Car. It receives trips, car data and preferences as arguments.
- `useCars` alone owns the car list and the current car. Trips, model and battery size belong to a car. The ID of a car is its VIN, or `local` for the one car without an account.
- All content that depends on the car uses the car ID as its React key, so a switch closes dialogs and hides the map.
- Analytics in `trips` return unrounded values, and fractions instead of percentages. Only the formatters in `shared/units.ts` round. A figure without the data it needs is null and hidden, never shown as zero.
- Types: write them for the trip, the car, the car status and the commands. Let TypeScript infer the rest. If a type is harder to read than the code, simplify it.
- Tests check public behaviour: functions through their exports, the interface through Testing Library as a user sees it.

### How My Car works

- `api/porsche/_fields.ts` lists the readings and commands to request. Porsche leaves out unknown names without an error, so a typing mistake looks like missing data.
- `src/features/car/vehicleStatus.ts` turns the answer into the status object. Components do not read raw Porsche data.
- `src/features/car/carSummary.ts` makes the one-line summaries of the closed sections. Add new problems there too, or a closed section hides them.
- A command goes from `features/car/components/` through `useCarCommand.ts` to `api/porsche/command.ts`. It is sent once and never repeated automatically, because the car may already have received it.
- `api/porsche/_commands.ts` checks the options and builds the payload. Send only known commands and options. The command types live in `api/porsche/_types.ts`. The browser imports them as types only.
- `DEPARTURES_EDIT` and `LOCATION_ALARMS_EDIT` replace the whole list. `command.ts` reads the current list first. Keep that, or the other entries are deleted.
- Show a command only if the car reports it as enabled, and take limits from its metadata.
- Every command needs a confirmation dialog. It names the car.

### Conventions of My Car

- Green, amber and red show a state: good, attention, problem. Blue means an action. Other icons are grey.
- Hide a value that the car does not send. Do not show it as zero or as good.
- Porsche times are UTC. Units are metric until `units` formats them for display.
- All names in browser storage are in `src/shared/storageKeys.ts`. Do not rename them: users would lose their data. A change of the saved shape needs a new name, or a backup version, so old data is not misread.

## Porsche API

- [docs/spec/porsche.md](docs/spec/porsche.md): short catalogue of operations and payloads.
- [docs/spec/porsche-openapi.yml](docs/spec/porsche-openapi.yml): full OpenAPI 3.1 definition, about 7,200 lines. Search it, do not read it whole.

The spec describes the known formats, not what each car supports. Keep these in mind:

- `PERFORMED` does not prove that something changed. Read the car again and compare.
- Do not repeat a request after a wrong PIN. It would count as a second wrong attempt.
- Cars differ. Rely on what the car reports, not on its model.
