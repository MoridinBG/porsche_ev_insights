# Porsche Connect API reference

[porsche-openapi.yml](porsche-openapi.yml) is the OpenAPI 3.1 definition for the 14 HTTP operations below. It contains the parameters, request bodies, response schemas and synthetic examples.

The default server is `https://example.invalid`. The known hostnames are in `info.x-hosts`.

## Connect · `/app/connect/v1`

| Request | `operationId` | JSON body | Success response |
|---|---|---|---|
| `GET /mobile/clientId` | `getClientId` | — | `ClientId` |
| `GET /vehicles` | `listVehicles` | — | `Vehicle[]` |
| `GET /vehicles/{vin}` | `getVehicleData` | — | `VehicleData` |
| `GET /vehicles/{vin}/pictures` | `listVehiclePictures` | — | `VehiclePicture[]` |
| `PUT /vehicles/{vin}/customname` | `setVehicleName` | `VehicleName` | Body unverified |
| `GET /exports/vehicles/{vin}/trips/{type}` | `exportTrips` | — | CSV |
| `GET /vehicles/{vin}/certificate-types` | `getCertificateType` | — | `CertificateTypes`, `CertificateStatus` or `null` |
| `GET /vehicles/{vin}/certificate` | `getCertificate` | — | PDF |
| `POST /vehicles/{vin}/commands` | `submitCommand` | `CommandInput` | `CommandResult` |
| `GET /vehicles/{vin}/commands/{id}` | `getCommandStatus` | — | `CommandResult` |
| `DELETE /state` | `deleteUserState` | — | Body unverified |

## POI · `/app/poi-search/poi-api-porsche/v1`

| Request | `operationId` | JSON body | Success response |
|---|---|---|---|
| `GET /pois` | `lookupPointsOfInterest` | — | `PoiPage` |
| `POST /pois/search` | `searchPointsOfInterest` | `GeoQuery` | `PoiPage` |
| `GET /pois/charging/cpos` | `listChargingOperators` | — | `OperatorPage` |

## Schema index

| JSON field | OpenAPI schema |
|---|---|
| `measurements[].value` | `Measurement.allOf` maps all 95 distinct measurement keys to value schemas. |
| `commands[].metadata` | `Capability.allOf` maps keys to metadata schemas. |
| Command `payload` | `CommandInput.oneOf` maps 60 command identifiers to payload schemas. The 13 additional capability identifiers have no separate command models. |
| Command `status` and `data` | `ProcessingStatus` and `CommandResult.allOf` |
| POI search | `GeoQuery` and `PoiPage` for the HTTP routes. The `POI_SEARCH` command uses `PoiSearchInput` and `PoiSearchResult`. |

Repeat `mf` and `cf` for multiple Connect filters. POI list filters use comma-separated values. The POI schemas cover 38 lookup parameters and 37 search parameters. Search bodies support perimeter, bounding box and path variants. Support for the address variant is unverified.

The response schemas dispatch on `key` using JSON Schema `if` and `then`. `x-expected` lists optional fields that are normally present. `x-known-statuses` lists error codes to handle. Optional fields can be absent. Nullable fields can also contain JSON `null`.

## Command payloads and verification

The request body for `POST /app/connect/v1/vehicles/{vin}/commands` requires a `key` and a `payload` object. A non-null `payload.spin` is a `SpinField` with two required strings, `hash` and `challenge`. Check `commands[].metadata.requiresSpin` for the specific key. A missing flag leaves the requirement unknown.

| Command key | Payload schema | JSON fields in `payload` |
|---|---|---|
| `LOCK`, `UNLOCK` | `ProtectedLockPayload` | Optional `spin`, subject to `requiresSpin`. |
| `TRUNK_UNLOCK`, `WINDOWS_SUNROOF_OPEN`, `WINDOWS_SUNROOF_CLOSE`, `WINDOWS_SUNROOF_VENT` | `ProtectedOpeningInput` | Optional `spin`, subject to `requiresSpin`. |
| `BLEID_DEVICEKEY_UPLOAD` | `DeviceKeyRegistrationInput` | Required Base64 string `mobilePublicKey`. Optional `spin`. |
| `B_CALL_TRIGGER` | `BreakdownCallInput` | `data` requires `requestCarDataFlag`, `type`, `operatorId` and `country`. Optional `data.phoneNumber`, `data.location` and `spin`. |
| `MDK_CARD_DISABLE`, `MDK_UNPAIR` | `DigitalKeyCommandInput` | `{}` or an object containing only `spin`. |
| `SPIN_CHALLENGE` | `EmptyInput` | Empty object `{}`. |
| `SPIN_VALIDATION` | `VerificationInput` | `spin` contains `hash` and `challenge`. |
| `VTS_MODE_EDIT` | `TrackingModeInput` | `mode` requires a string `type` and boolean `isEnabled`. `mode.targetDuration` is an optional, nullable integer. `spin` belongs alongside `mode`. |

Verification responses contain `key` and `status`. The `data` field can be absent or null. A `VerificationData` object requires a string `challenge` and can include a nullable string `userChallenge`.

For both `BREAKDOWN` and `INCIDENT`, **`payload.data.operatorId`** is a required string in `MCC_MNC` form. Join the mobile country code and mobile network code with an underscore and preserve leading zeros. The `breakdownCall` request example uses the synthetic value `"001_01"`.

## Bluetooth measurement payload

In the response to `GET /app/connect/v1/vehicles/{vin}`, find the `measurements[]` entry with `key` equal to `BLEID_DDADATA`. Its `value` can be absent, null, or a `BluetoothIdentityReading` object.

| Field in `value` | JSON type | Required |
|---|---|---|
| `hasAgreement` | Boolean | Yes |
| `lastModified` | Timestamp string or null | No |
| `ddaDataRevisionNr` | Integer or null | No |
| `bleUuid` | `BluetoothUuid` object or null | No |
| `outerAntennaRemoteCredentials` | `AntennaRemoteCredentials` object or null | No |
| `innerAntennaRemoteCredentials` | `AntennaRemoteCredentials` object or null | No |

Each non-null nested object requires all of its fields.

| Object | Field | JSON representation |
|---|---|---|
| `BluetoothUuid` | `major`, `minor` | Decimal strings from `"0"` through `"65535"`. Leading zeros are allowed. |
| `BluetoothUuid` | `uuid` | String |
| `AntennaRemoteCredentials` | `publicKey` | Standard Base64 of a raw 32-byte EdDSA public key |
| `AntennaRemoteCredentials` | `advertisementSecret` | Standard Base64 string |
| `AntennaRemoteCredentials` | `lamSecret` | Standard Base64 string |

The antenna fields are **response-only**. The `BLEID_DEVICEKEY_UPLOAD` request uses `payload.mobilePublicKey`.

## Pairing and tracking measurements

The following fields appear in `measurements[].value`. Each reading also accepts an optional, nullable `lastModified` timestamp.

| Measurement key | Schema | JSON fields |
|---|---|---|
| `PAIRING_CODE` | `PairingCodeReading` | Optional, nullable string `code`. |
| `MDK_PAIRING_PASSWORD` | `DigitalKeyPairingPasswordReading` | Optional, nullable string `password`. |
| `VTS_CONFIGURATION` | `TrackingConfiguration` | Each `securityQuestions[]` entry is a `TrackingSecurityQuestion` with required strings `question` and `answer`. The same entry schema applies to `VTS_CONFIGURATION_EDIT`. |

## String encodings

These fields travel as JSON strings. Byte counts refer to decoded values.

| Field | Representation |
|---|---|
| `mobilePublicKey`, antenna `publicKey` | Standard Base64 of a raw 32-byte EdDSA public key. Use 44 characters on one line, including a final `=`. |
| `spin.hash` | 128 uppercase hexadecimal characters representing 64 bytes. |
| `data.challenge`, `spin.challenge`, `data.userChallenge` | Hexadecimal byte pairs. Preserve the original case. |
| `securityQuestions[].answer`, pairing `code`, digital key `password` | Text. Preserve leading zeros and case. |

The Base64 schemas use `contentEncoding: base64` and `format: byte`. If a generated client maps them to byte arrays and performs Base64 conversion automatically, pass the raw bytes to that client. The hexadecimal fields stay strings.

## Other JSON fields

| Model | JSON fields |
|---|---|
| Tire pressure | `TIRE_PRESSURE_FRONT_LEFT`, `TIRE_PRESSURE_FRONT_RIGHT`, `TIRE_PRESSURE_REAR_LEFT`, `TIRE_PRESSURE_REAR_RIGHT` each carry `differenceBar` and optional `actualPressureBar`. See `VehicleData.examples`. |
| Roof | `OPEN_STATE_SUNROOF`, `OPEN_STATE_TOP` and `OPEN_STATE_SUNROOF_REAR` each use `isOpen`. |
| Location | `GPS_LOCATION` has `location` and `direction`, with optional `floor`, `placeName` and `lastModified`. |
| Schedules | Use `triggerDateTimeWithOffset`. `Timer` has `enabled` and `metadata`. `Departure` describes readings and `DepartureWrite` describes request entries, including the `repeatOn` array. |
| Charging | `CHARGING_RATE` has `chargingPowerkW`, `chargingRatekmPerMin`, `currentMaxChargingPowerkW` and `maxChargingPowerkW`. `PowerSample.soc` can be absent. |
