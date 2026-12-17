// ========== STORAGE KEYS ==========
export const STORAGE_KEYS = {
  DATA: 'taycan_data',
  RAW_DATA: 'taycan_raw_data', // Raw CSV rows for merging
  SETTINGS: 'taycan_settings',
  THEME: 'taycan_theme',
  VEHICLE_MODEL: 'porsche_vehicle_model',
  PORSCHE_CONNECT_VIN: 'porsche_connect_vin', // Selected VIN for multi-vehicle accounts
  CHARGE_HISTORY: 'porsche_charge_history', // Past charges of all cars. Porsche may keep only the latest
  BREAKDOWN_NETWORK: 'porsche_breakdown_network', // Mobile network and country for a breakdown call
  OPEN_SECTIONS: 'porsche_open_sections', // Sections of My Car that are open
  LAST_WAKE: 'porsche_connect_last_wake' // Time of the last wake-up, per VIN
};
