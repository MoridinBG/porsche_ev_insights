/** Names in browser storage. The prefixes have historical reasons. A new name would lose the saved value. */
export const STORAGE_KEYS = {
  CARS: 'porsche_cars',
  CURRENT_CAR: 'porsche_current_car',
  PREFERENCES: 'taycan_settings',
  THEME: 'taycan_theme_mode',
  LANGUAGE: 'taycan_language',
  SESSION: 'porsche_connect_session',
  SESSION_EXPIRY: 'porsche_connect_expiry',
  CHARGE_HISTORY: 'porsche_charge_history',
  CHARGE_CURVES: 'porsche_charge_curves',
  BREAKDOWN_NETWORK: 'porsche_breakdown_network',
  OPEN_SECTIONS: 'porsche_open_sections',
  LAST_WAKE: 'porsche_connect_last_wake'
};

/** Data of version 2. The app only deletes it. */
export const OLD_STORAGE_KEYS = ['taycan_data', 'taycan_raw_data', 'taycan_theme', 'taycan_charge_dedupe_v1', 'porsche_vehicle_model', 'porsche_connect_vin'];
