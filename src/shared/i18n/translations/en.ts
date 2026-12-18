// English translations
export const en = {
  // Language metadata
  _meta: {
    name: 'English',
    nativeName: 'English',
    code: 'en'
  },

  // Common
  common: {
    settings: 'Settings',
    cancel: 'Cancel',
    close: 'Close',
    back: 'Back',
    yes: 'Yes',
    no: 'No',
    error: 'Error',
    success: 'Success',
    loading: 'Loading...',
    required: 'Required',
    optional: 'Optional',
    trips: 'trips',
    trip: 'trip',
    retry: 'Retry',
    tripsWithoutConsumption: 'Trips without consumption data: {n}. They are left out of energy, cost and CO2.',
    saveFailed: 'The browser could not save your data. Its storage may be full or blocked. The last change is lost when you close this page.'
  },

  // Header
  header: {
    title: 'Porsche EV Insights',
    subtitle: 'EV Trip Analytics',
    localFirst: 'LOCAL-FIRST',
    privacyFirst: 'PRIVACY-FIRST',
    help: 'HELP'
  },

  // Navigation tabs
  tabs: {
    overview: 'Overview',
    patterns: 'Patterns',
    efficiency: 'Efficiency',
    costs: 'Costs',
    environmental: 'Environmental',
    battery: 'Battery',
    insights: 'Insights',
    myCar: 'My Car'
  },

  // Welcome screen
  welcome: {
    title: 'Welcome to Porsche EV Insights',
    description: 'Connect to Porsche Connect or upload your CSV exports to analyze your driving patterns.',
    connectButton: 'Connect to Porsche',
    connectDesc: 'Live data from Porsche Connect',
    uploadButton: 'Upload CSV Files',
    sampleButton: 'Try Sample Data',
    privacyTitle: 'Privacy Protected',
    privacyText: 'Your trip files are processed locally in your browser.'
  },

  // Porsche Connect integration
  porscheConnect: {
    title: 'Porsche Connect',
    subtitle: 'Live data from your vehicle',
    checking: 'Checking connection...',
    loginDescription: 'Sign in with your Porsche ID to sync trip data directly from your vehicle.',
    email: 'Porsche ID (Email)',
    password: 'Password',
    login: 'Sign In',
    loggingIn: 'Signing in...',
    privacyNote: 'Your login passes through the server of this app to Porsche. The app does not store it.',
    errorTitle: 'Connection Error',
    serverUnavailable: 'The Porsche Connect proxy server is not running. Please start it to enable live data sync.',
    serverInstructions: 'Run "cd server && npm install && npm start" in your terminal, then try again.',
    syncComplete: 'Sync Complete',
    syncMergeStats: 'Added {new} new trips ({duplicates} duplicates skipped). Total: {total} trips.',
    captchaDescription: 'Porsche requires verification. Please enter the text shown in the image below.',
    captchaLabel: 'Verification Code',
    captchaPlaceholder: 'Enter the text shown above',
    captchaCaseSensitive: 'The code is case sensitive.',
    verifyCaptcha: 'Verify',
    verifying: 'Verifying...',
    // Auto-sync
    syncing: 'Syncing trip data...',
    newDataSynced: 'New trips synced!'
  },

  // Current car
  car: {
    select: 'Current car',
    selectLocked: 'You can change the car when the command has ended.',
    mergeTitle: 'Add your trips to this car?',
    mergeText: 'This browser has trips from before the sign-in. Do they belong to your {car}? If not, they stay in a separate car.',
    forCar: 'For: {car}'
  },

  // Upload modal
  upload: {
    title: 'Upload EV Data',
    mergeTitle: 'Add More Data',
    audiZip: 'Audi e-tron GT ZIP',
    audiZipAlt: '(myAudi export)',
    audiZipDesc: 'Upload ExportTrips ZIP file from myAudi app',
    audiNoDataFile: 'No trip data found in ZIP file. Expected "Short-term memory.csv" or "Long-term memory.csv".',
    audiParseError: 'Could not parse Audi trip data. Please check the file format.',
    orPorsche: 'or Porsche CSV',
    sinceStart: 'Since Start',
    sinceStartDesc: 'Individual trips',
    sinceCharge: 'Since Charge',
    sinceChargeDesc: 'Charge cycles',
    processButton: 'Process Data',
    mergeButton: 'Merge Data',
    tripsCount: '{count} trips',
    cyclesCount: '{count} cycles',
    modeReplace: 'Replace',
    replaceDesc: 'Replace the trips of this car with the new files',
    modeMerge: 'Merge',
    mergeDesc: 'Add new trips to existing data (duplicates will be skipped)',
    mergeComplete: 'Data Merged Successfully',
    mergeStats: 'Added {new} new trips ({duplicates} duplicates skipped). Total: {total} trips.',
    forCar: 'The trips go to: {car}',
    noTrips: 'No trips found in this file. Please check the file format.',
    unreadable: 'Could not read this file: {reason}'
  },

  // Settings page
  settings: {
    title: 'Settings',

    // Language & Units section
    languageAndUnits: 'Language & Units',
    languageLabel: 'Display Language',
    unitSystem: 'Unit System',
    currency: 'Currency',
    fuelConsumption: 'Fuel Consumption',
    electricConsumption: 'Electric Consumption',
    distanceUnit: 'Distance',
    speedUnit: 'Speed',
    pressureUnit: 'Tire Pressure',

    // Cost settings section
    costSettings: 'Cost Settings',
    electricityPrice: 'Electricity',
    petrolPrice: 'Petrol',
    petrolConsumption: 'Petrol Consumption',
    batteryPlaceholder: 'Usable kWh',
    chargingEfficiency: 'Charging efficiency (%)',
    offPeakTariff: 'Off-peak tariff',
    offPeakStart: 'Off-peak start',
    offPeakEnd: 'Off-peak end',
    offPeakPrice: 'Off-peak price',
    environment: 'Environment',
    country: 'Electricity grid',
    customCountry: 'Custom',
    gridCo2: 'Grid CO₂ (g/kWh)',
    gridSource: 'Source: Ember, 2025 yearly average',

    // Vehicle settings section
    vehicleSettings: 'Vehicle Settings',
    vehicleModel: 'Porsche EV Model',
    selectVehicle: 'Select your vehicle...',
    grossBattery: 'Gross Battery',
    usableBatterySpec: 'Usable Battery',
    wltpRange: 'WLTP Range',
    wltpConsumption: 'WLTP Consumption',
    epaRange: 'EPA Range',
    epaMpge: 'EPA Efficiency',
    batteryCapacity: 'Usable Battery Capacity (kWh)',
    batteryCapacityHelp: 'Auto-filled when selecting a vehicle. You can manually override if needed.',

    // Vehicle notes
    vehicleNotesTitle: 'Vehicle Specifications Notes',
    noteWltp: 'Range values are based on official WLTP combined cycle data',
    noteEpa: 'Range and efficiency based on official US EPA test cycle data',
    noteMpge: 'Miles Per Gallon equivalent (33.7 kWh = 1 gallon of gasoline)',
    notePb: 'PB = Performance Battery (smaller)',
    notePbPlus: 'PB+ = Performance Battery Plus (larger)',
    noteJ11: '2020-2024 models (first generation)',
    noteJ12: '2025+ models (mid-cycle refresh with ~35% range improvement)',

    // Data management section
    dataManagement: 'Data Management',
    uploadCsvFiles: 'Upload CSV Files',
    clearAllData: 'Clear All Data',

    // Porsche Connect section
    porscheConnect: 'Porsche Connect',
    porscheConnected: 'Connected to Porsche',
    porscheConnectDesc: 'Connect to Porsche servers to automatically sync your trip data.',
    connectToPorsche: 'Connect to Porsche',
    syncData: 'Sync Trip Data',
    porscheLogout: 'Disconnect',

    // Backup & restore section
    backupRestore: 'Backup & Restore',
    downloadBackupWithVin: 'Download Backup (contains the VIN)',
    restoreBackup: 'Restore Backup',

    // Theme settings
    theme: 'Theme',
    themeAuto: 'Auto (System)',
    themeLight: 'Light',
    themeDark: 'Dark',

    // Privacy notice
    privacyNoticeTitle: 'All Data Stored Locally',
    privacyNoticeText: 'Trip files that you import never leave your device, and there is no tracking. If you use My Car, its data passes through the server of this app on the way from Porsche. The server does not store it.'
  },

  // Confirm modal
  confirm: {
    clearDataTitle: 'Clear All Data?',
    clearDataMessage: 'This action cannot be undone. All your trip data and settings will be permanently removed from this device, and you will be signed out of Porsche.',
    clearDataConfirm: 'Yes, Clear Data',
    restoreFailed: 'Could not restore the backup: {reason}',
    backupRestored: 'Backup restored successfully!'
  },

  // Overview tab
  overview: {
    totalTrips: 'Total Trips',
    totalDistance: 'Total Distance',
    totalEnergy: 'Energy Used',
    avgConsumption: 'Avg Consumption',
    totalChargeCycles: 'Charge Cycles',
    tripsPerCharge: 'Trips/Charge',
    shortTrips: 'Short Trips',
    avgPerMonth: 'Avg/Month',
    distanceAndTrips: 'Distance & Trips',
    tripTypeDistribution: 'Trip Type Distribution',
    last30Days: 'Last 30 days',
    toDate: 'to {date}',
    vsPrevious30: 'Change against the 30 days before'
  },

  // Patterns tab
  patterns: {
    tripsPerHour: 'Trips per Hour',
    tripsAndDistance: 'Trips & Distance by Day',
    monthlyTrends: 'Monthly Trends',
    weekdayVsWeekend: 'Weekday vs Weekend',
    avgTripDistanceByWeekday: 'Average trip distance by weekday',
    distanceOverTime: 'Distance Over Time'
  },

  // Efficiency tab
  efficiency: {
    consumptionTrend: 'Consumption Trend',
    consumptionByTripType: 'Consumption by Trip Type',
    consumptionBySpeed: 'Consumption by Speed Range',
    consumptionBySeason: 'Consumption by Season',
    bestEfficiency: 'Best Efficiency',
    worstEfficiency: 'Worst Efficiency',
    avgEfficiency: 'Avg Efficiency',
    efficiencyTrend: 'Efficiency Trend',
    optimalSpeed: 'Optimal Speed'
  },

  // Costs tab
  costs: {
    electricCost: 'Electric Cost',
    petrolCost: 'Petrol Equivalent',
    savings: 'Total Savings',
    savingsRate: 'Savings Rate',
    fiveYearSavings: '5-Year Savings',
    monthlyCost: 'Monthly Cost',
    electricVsPetrol: 'Electric vs Petrol',
    savingsOverTime: 'Savings Over Time',
    petrolEquivalent: 'Petrol Equivalent',
    offPeakEstimate: 'Off-peak estimate',
    offPeakShare: 'Off-peak share',
    estimatedCost: 'Estimated cost',
    allOffPeakCost: 'If all off-peak',
    potentialSaving: 'Potential saving',
    offPeakSessions: 'AC sessions: {n}, since {date}',
    offPeakExplanation: 'Estimated with your tariff for every recorded AC session, home or not, with constant power during each session.',
    offPeakLeftOut: 'Sessions left out because they paused while charging: {n}',
    assumptions: 'Electricity: {price}/kWh from the grid, charging efficiency {efficiency}%. Petrol: {petrolPrice}, {petrolConsumption}.'
  },

  // Environmental tab
  environmental: {
    co2Electric: 'Your CO₂',
    co2Petrol: 'Petrol CO₂',
    co2Saved: 'CO₂ Saved',
    co2SavedLabel: 'CO₂ Saved',
    treesEquivalent: 'Trees Equivalent',
    reductionPercentage: 'Reduction',
    litersAvoided: 'Petrol Avoided',
    emissionsComparison: 'Monthly CO₂ Comparison',
    carbonFootprint: 'Understanding Your Impact',
    assumptions: 'Electricity: {grid} g/kWh ({source}), charging efficiency {efficiency}%. Petrol: {petrol} kg/L including fuel production ({petrolSource}).',
    tonsCo2: 'tons CO₂',
    vsElectric: 'vs petrol',
    youProduced: 'Your Emissions',
    petrolWouldProduce: 'Petrol Would Be',
    treesPerYear: 'trees/year',
    electricGrid: 'electric grid',
    ifPetrol: 'if petrol'
  },

  // Battery tab
  battery: {
    realWorldRange: 'Real-World Range',
    energyPerTrip: 'Energy/Trip',
    tripsPerCharge: 'Trips/Full Battery',
    distancePerCharge: 'Distance/Charge',
    batteryPerTrip: 'Battery/Trip',
    consumptionVsOfficial: 'vs Official',
    seasonalVariation: 'Seasonal Variation',
    chargesPerWeek: 'Charges/Week',
    energyPerCharge: 'Energy/Charge',
    chargingLosses: 'Charging Losses',
    offPeakSavings: 'Off-Peak Savings',
    fullCycles: 'Full Cycles',
    batteryHealth: 'Battery Health',
    winterRange: 'Winter Range',
    summerRange: 'Summer Range',
    socUsedPerCycle: 'SOC Used/Cycle',
    potentialSavings: 'Potential Savings',
    vsOfficialRange: 'vs Official',
    chargingOptimization: 'Charging Optimization',
    chooseModelForOfficial: 'Choose your model to compare with official values',
    chooseModelForRange: 'Choose your model to see range estimates',
    rangeBySeason: 'Range by Season',
    charging: 'Charging',
    typicalSession: 'Typical AC Session',
    acSessions: 'AC Sessions',
    since: 'since {date}',
    estimated: 'estimated',
    capacitiesDriven: 'battery capacities driven',
    sessionEnergyNote: 'Energy reported by Porsche, assumed to include charging losses.',
    inferredSessions: 'Includes {n} sessions without a charging type, counted as AC because their power was at most 22 kW.'
  },

  // Insights tab
  insights: {
    consumptionVsOfficial: 'Your consumption vs {label}: {pct}',
    shortTrips: 'Short Trips',
    shortTripsMore: 'Trips under {dist} use {pct} more energy per {unit} ({a} vs {b}).',
    shortTripsLess: 'Trips under {dist} use {pct} less energy per {unit} ({a} vs {b}).',
    winterRange: 'Winter Range',
    winterRangeDesc: 'Your estimated range drops from {summer} in summer to {winter} in winter.',
    trend: 'Efficiency Trend',
    trendFell: 'Consumption fell {pct} in the 90 days to {date}, compared with the 90 days before.',
    trendRose: 'Consumption rose {pct} in the 90 days to {date}, compared with the 90 days before.',
    weekendTrips: 'Weekend Trips',
    weekendLonger: 'Weekend trips are {x} times as long as weekday trips ({weekend} vs {weekday}).',
    weekendShorter: 'Weekday trips are {x} times as long as weekend trips ({weekday} vs {weekend}).',
    longTrips: 'Long Trips',
    longTripsDesc: 'Trips over {dist} average {cons}.',
    longTripsRangeDesc: 'Trips over {dist} average {cons}, an estimated range of {range}.',
    chargingSessions: 'AC Charging',
    chargingSessionsDesc: 'Your typical AC charging session adds {energy}.',
    offPeakShareDesc: 'About {share} of your AC charging was off-peak. All off-peak would have saved about {saving}.',
    tipCombineShortTrips: 'Combine short trips into one drive.',
    tipPrecondition: 'Precondition the car while it is plugged in.',
    tipSeatHeating: 'Use seat and steering wheel heating before cabin heating.',
    tipChargingTimer: 'Set a charging timer for the off-peak window.',
    generalAdvice: 'General Advice',
    generalAdviceNote: 'General advice, not based on your data.',
    advice80: 'Charge to 80% for daily use, and to 100% before long trips.',
    advicePrecondition: 'Precondition while plugged in.',
    adviceSeatHeating: 'Use seat and steering wheel heating in the cold.',
    adviceTyres: 'Keep the tyre pressure at the value on the door label.',
    adviceRoofBox: 'Remove roof boxes and racks when they are not in use.',
    shortTripsDesc: '{pct}% of trips are under {dist}. Short trips use {diff}% more energy per {unit}. Consider combining errands.',
    weekendTripperDesc: 'Saturday trips average {satDist} vs {weekdayDist} on weekdays. Longer trips are more efficient!',
    winterDrop: 'Winter Tips',
    winterDropDesc: 'Winter consumption is {pct}% higher than summer ({winter} vs {summer}). Use seat heating over cabin heating.',
    sweetSpot: 'Your Efficiency Sweet Spot',
    sweetSpotDesc: 'Trips with an average speed of {speed} are your most efficient: {cons}.',
    optimalCharging: 'Optimal Charging Frequency',
    optimalChargingDesc: 'Averaging {trips} trips per charge is healthy for battery longevity. Keep it up!',
    frequentCharging: 'Frequent Charging',
    frequentChargingDesc: 'You charge after {trips} trips on average. Consider charging less frequently for battery health.',
    efficiencyRating: 'Efficiency Rating',
    recommendations: 'Personalized Recommendations',
    predictions: 'Projections & Forecasts',
    notEnoughData: 'Not enough data to show projections. Add more trip data (at least 30 days) to see estimates.',
    projectedAnnualDistance: 'Annual Distance',
    projectedAnnualTrips: 'Annual Trips',
    projectedAnnualEnergy: 'Annual Energy',
    projectedAnnualCost: 'Annual Savings',
    projectedAnnualElectricCost: 'Annual Electricity Cost',
    drivingEnergy: 'Driving energy',
    gridElectricity: 'Electricity from the grid',
    next30Days: 'Next 30 Days',
    fiveYearNote: 'If prices and driving stay the same',
    coverageNote: 'Average consumption from {pct} of your recorded distance.',
    competitorComparison: 'EV Comparison',
    dailyCommuter: 'Daily Commuter',
    dailyCommuterDesc: '{pct}% of your trips are during typical commute hours (7-8am, 5-7pm). Consider pre-conditioning while plugged in to save energy.',
    shortTripsHighUsage: 'High Short-Trip Usage',
    weekendTripperTitle: 'Weekend Road-Tripper',
    nextMonthForecast: 'Next Month Forecast',
    seasonalPrediction: 'Seasonal Prediction',
    summer: 'Summer',
    winter: 'Winter',
    // Recommendation strings
    vsPetrol: 'vs petrol',
    chargingRecDaily: '80% daily, 100% for long trips',
    chargingRecPrecondition: 'Pre-condition while plugged in',
    efficiencyRecCombine: 'Combine short trips',
    efficiencyRecEcoMode: 'Eco mode in city, normal on highway',
    winterRecSeats: 'Use seat/steering heating',
    winterRecGarage: 'Park in garage when possible',
    winterRecPreheat: 'Pre-heat while charging',
    efficiencyTarget: 'Target: {target} (-5%)'
  },

  // Time view selector
  timeView: {
    day: 'Day',
    week: 'Week',
    month: 'Month'
  },

  // Days of week
  days: {
    mon: 'Mon',
    tue: 'Tue',
    wed: 'Wed',
    thu: 'Thu',
    fri: 'Fri',
    sat: 'Sat',
    sun: 'Sun',
    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday',
    saturday: 'Saturday',
    sunday: 'Sunday'
  },

  // Months
  months: {
    jan: 'Jan',
    feb: 'Feb',
    mar: 'Mar',
    apr: 'Apr',
    may: 'May',
    jun: 'Jun',
    jul: 'Jul',
    aug: 'Aug',
    sep: 'Sep',
    oct: 'Oct',
    nov: 'Nov',
    dec: 'Dec'
  },

  // Seasons
  seasons: {
    spring: 'Spring',
    summer: 'Summer',
    autumn: 'Autumn',
    winter: 'Winter'
  },

  // Footer
  footer: {
    tagline: 'Porsche EV Trips Insights • Local-first • Privacy-first • Trip files stay on your device',
    developedBy: 'Developed by'
  },

  // Unit systems
  unitSystems: {
    metric: 'Metric (km, L)',
    imperial_uk: 'Imperial UK (mi, mpg)',
    imperial_us: 'Imperial US (mi, mpg)'
  },

  // Chart labels
  charts: {
    distance: 'Distance',
    trips: 'Trips',
    consumption: 'Consumption',
    savings: 'Savings',
    efficiency: 'Efficiency',
    average: 'Average',
    total: 'Total',
    best: 'Best',
    worst: 'Worst'
  },

  // Trip types
  tripTypes: {
    micro: 'Micro',
    short: 'Short',
    medium: 'Medium',
    long: 'Long',
    veryLong: 'Very Long'
  },

  // Benchmark / Comparison
  benchmark: {
    yourVehicle: 'Your Vehicle',
    yourTaycan: 'Your Taycan',
    yourTaycanCT: 'Your Taycan Cross Turismo',
    yourTaycanST: 'Your Taycan Sport Turismo',
    yourMacan: 'Your Macan Electric',
    yourCayenne: 'Your Cayenne Electric',
    yourEtronGT: 'Your e-tron GT',
    yourPorsche: 'Your Porsche',
    average: 'Average',
    avg: 'Avg',
    comparison: 'Comparison',
    betterThan: 'better than',
    worseThan: 'worse than',
    similar: 'Similar to',
    avgTaycan: 'Taycan Avg',
    avgPorsche: 'avg Porsche',
    avgWltp: 'avg WLTP'
  },

  // Driving profiles
  drivingProfiles: {
    urbanCommuter: 'Urban Commuter',
    mixedUse: 'Mixed Use',
    highwayCruiser: 'Highway Cruiser',
    weekendDriver: 'Weekend Driver',
    efficientDriver: 'Efficient Driver'
  },

  // My Car tab
  myCar: {
    noDataTitle: 'No Vehicle Connected',
    noDataDesc: 'Connect to Porsche Connect to view your vehicle information.',
    connectButton: 'Connect to Porsche',
    selectVehicle: 'Select Vehicle',
    vehiclePhotos: 'Vehicle Photos',
    lastKnownLocation: 'Last Known Location',
    showMap: 'Show map',
    showMapHint: 'OpenStreetMap then receives the location of your car.',
    locationUnavailable: 'Location data unavailable',
    openInMaps: 'Open in Maps',
    heading: 'Heading',
    batteryLevel: 'Battery Level',
    estimatedRange: 'Estimated Range',
    totalMileage: 'Total Mileage',
    electricRange: 'Electric Range',
    vehicleDetails: 'Vehicle Details',
    model: 'Model',
    year: 'Year',
    generation: 'Generation',
    steering: 'Steering',
    leftHandDrive: 'Left-Hand Drive',
    rightHandDrive: 'Right-Hand Drive',
    locked: 'Locked',
    unlocked: 'Unlocked',
    lastUpdated: 'Last updated',
    frontView: 'Front View',
    sideView: 'Side View',
    rearView: 'Rear View',
    topView: 'Top View',
    tirePressure: 'Tire Pressure',
    tireFL: 'FL',
    tireFR: 'FR',
    tireRL: 'RL',
    tireRR: 'RR',
    charging: 'Charging',
    chargingStatus: 'Charging',
    notCharging: 'Not charging',
    chargeTo: 'To',
    doneAt: 'Done at {time}',
    chargingStates: {
      CHARGING_COMPLETED: 'Completed', CHARGING_SOC_REACHED: 'Target reached', CHARGING_SOC_NOT_REACHABLE: 'Target not reachable in time',
      CHARGING_ERROR: 'Charging error', CHARGING_PAUSED: 'Paused', CHARGING_STOPPED: 'Stopped', INITIALISING: 'Starting',
      NOT_PLUGGED: 'Not plugged in', READY_TO_CHARGE: 'Ready to charge', STANDBY: 'Standby'
    },
    chargingError: 'Error: {reason}',
    chargingPausedBy: 'Paused by: {reason}',
    // Sections of the page, and their summaries
    sections: { charging: 'Charging', climate: 'Climate and timers', doors: 'Doors and lights', service: 'Service and warnings', places: 'Places', photos: 'Photos' },
    summaryTarget: 'target {target}%',
    summaryClimate: 'Climate: {status}',
    summaryTimers: 'timers on: {count}',
    summarySoon: 'soon',
    summaryUpdateFailed: 'Software update failed',
    summaryNoIssues: 'Nothing needs attention',
    summaryDestinations: 'Destinations: {count}',
    summaryAlarms: 'location alarms: {count}',
    state: 'State',
    // Charging details
    chargeTarget: 'Charge target',
    chargingSpeed: 'Range added per hour',
    batteryCare: 'Battery care mode',
    plugLock: 'Unlock plug after charging',
    on: 'On',
    off: 'Off',
    // Service and warnings
    serviceAndWarnings: 'Car status',
    mainService: 'Next service',
    intermediateService: 'Intermediate service',
    oilService: 'Oil service',
    inDays: 'in {days} days',
    overdue: 'Overdue',
    or: 'or',
    warnings: 'Warnings',
    noWarnings: 'None',
    softwareUpdate: 'Software update',
    updates: { none: 'None available', installed: 'Installed', running: 'Installing now', failed: 'Failed. Check the car', cancelled: 'Cancelled', available: 'Available. Check the car' },
    softwareUpdateWarning: 'Update warning',
    energy: 'Battery warnings',
    alertTexts: {
      OIL_LEVEL_MIN_WARNING: 'Oil level below the minimum', CHARGING_UNKNOWN: 'Charging warning without details',
      CHARGING_AC_RESTRICTED_DEFECT_TEMPERATURE_SENSOR: 'AC charging limited: temperature sensor fault', CHARGING_AC_RESTRICTED_DEFECT_LOCK: 'AC charging limited: plug lock fault',
      CHARGING_AC_RESTRICTED_INFRASTRUCTURE: 'AC charging limited by the charger', CHARGING_AC_RESTRICTED_PLUG_NOT_LOCKED: 'AC charging limited: plug not locked'
    },
    // Parts that the car watches for wear
    serviceParts: 'Wear and Service Parts',
    partsGood: 'No part needs service soon ({count} checked).',
    partsUnknown: 'No part is reported as urgent, but the state of some parts is unknown ({count} checked).',
    partsLess: 'Show less',
    partUnnamed: 'Part {id}',
    partLeft: '{left} left',
    partDays: '{days} days',
    partReset: 'last reset {reset}',
    urgency: { 0: 'Urgency unknown', 1: 'Very low urgency', 2: 'Low urgency', 3: 'Medium urgency', 4: 'High urgency', 5: 'Very high urgency' }, // Never only "Very low": next to "Brake fluid" it reads as a level
    partNames: {
      '0003': 'General service', '0005': 'Brake pads', '0007': 'Brake fluid',
      '0008': 'Tire sensor battery, front left', '0009': 'Tire sensor battery, front right', '0010': 'Tire sensor battery, rear left', '0011': 'Tire sensor battery, rear right',
      '0012': 'Cabin air filter', '0016': 'First aid kit', '0017': 'Tire sealant', '0018': 'Wiper blades', '0021': '12 V battery', '0034': 'General inspection',
      '0037': 'High-voltage booster', '0042': 'Engine air filter', '0043': 'Engine oil and oil filter', '0045': 'Drive belt', '0047': 'Spark plugs',
      '0501': 'Shock absorber, front left', '0502': 'Shock absorber, front right', '0503': 'Shock absorber, rear left', '0504': 'Shock absorber, rear right',
      '0511': 'Air spring, front left', '0512': 'Air spring, front right', '0513': 'Air spring, rear left', '0514': 'Air spring, rear right'
    },
    // Doors, windows and climate
    openings: 'Doors, windows and lids',
    allClosed: 'All closed',
    openParts: 'Open: {parts}',
    parkingBrake: 'Parking brake',
    parkingLight: 'Parking light',
    climate: 'Climate control',
    climateTarget: 'Target temperature',
    outsideTemperature: 'Outside temperature',
    minutesLeft: '{status}, {minutes} min left',
    parts: {
      doorFrontLeft: 'Front left door', doorFrontRight: 'Front right door', doorRearLeft: 'Rear left door', doorRearRight: 'Rear right door',
      windowFrontLeft: 'Front left window', windowFrontRight: 'Front right window', windowRearLeft: 'Rear left window', windowRearRight: 'Rear right window',
      lidFront: 'Front lid', lidRear: 'Rear lid', sunroof: 'Sunroof', sunroofRear: 'Rear sunroof', top: 'Convertible top', serviceFlap: 'Service flap'
    },
    // Data age and refresh
    dataAge: 'The car reported this {age}',
    ageNow: 'just now',
    ageMinutes: '{count} min ago',
    ageHours: '{count} h ago',
    ageDays: '{count} days ago',
    refreshCar: 'Refresh from car',
    refreshing: 'Waking the car...',
    refreshWait: 'Refresh again in {minutes} min',
    refreshHint: 'This wakes the car and uses a little of its battery.',
    refreshNoAnswer: 'The car did not answer. It may have no signal. The values below are the last known ones.',
    refreshFailed: 'The refresh failed. Try again later.',
    // Car control
    lock: 'Lock',
    unlock: 'Unlock',
    flash: 'Flash lights',
    honk: 'Horn and lights',
    climateStart: 'Start climate',
    climateStop: 'Stop climate',
    chargeStart: 'Start direct charging',
    chargeStop: 'Stop direct charging',
    setTarget: 'Change charge target',
    confirmLock: 'Lock the car now?',
    confirmUnlock: 'Unlock the car now? Anyone near the car can then open it.',
    confirmFlash: 'Flash the lights now?',
    confirmHonk: 'Sound the horn and flash the lights now? People near the car will hear it.',
    confirmClimateStart: 'Heat or cool the car now? This uses the battery if the car is not plugged in.',
    confirmClimateStop: 'Stop heating or cooling the car now?',
    confirmChargeStart: 'Charge now, without waiting for a timer? The car must be plugged in.',
    confirmChargeStop: 'Stop direct charging now?',
    confirmTarget: 'Charging will stop at this level.',
    send: 'Send to car',
    cancel: 'Cancel',
    pin: 'Porsche Connect PIN',
    pinHint: 'The app does not save the PIN. Porsche can block it after several wrong attempts.',
    temperature: 'Temperature',
    heatedSeats: 'Seat heating',
    seats: { frontLeft: 'Front left', frontRight: 'Front right', rearLeft: 'Rear left', rearRight: 'Rear right' },
    commandSending: '{action}: waiting for the car...',
    commandDone: '{action}: done.',
    commandFailed: '{action}: failed. The car did not do this.',
    commandUnknown: '{action}: no confirmation. The car may still do it, so check before you try again.',
    chargingStop: 'Stop charging',
    confirmChargingStop: 'Stop charging now? To charge again, you must unplug the cable and plug it in again.',
    batteryCareOn: 'Turn on battery care',
    batteryCareOff: 'Turn off battery care',
    confirmBatteryCareOn: 'Protect the battery with a lower charge target?',
    confirmBatteryCareOff: 'Stop protecting the battery with a lower charge target?',
    plugReleaseOn: 'Turn on automatic plug release',
    plugReleaseOff: 'Turn off automatic plug release',
    confirmPlugReleaseOn: 'Unlock the AC plug when charging is complete? Anyone can then remove the cable.',
    confirmPlugReleaseOff: 'Keep the AC plug locked when charging is complete?',
    chargeHistory: 'Charging History',
    chargeEnergy: '{energy} kWh',
    chargePower: 'average {average} kW, peak {peak} kW',
    chargeDuration: '{hours} h {minutes} min',
    showAllCharges: 'Show all ({count})',
    departures: 'Departure Timers',
    departuresNone: 'No departure timers.',
    departureAdd: 'Add departure',
    departureEdit: 'Edit departure',
    departureDelete: 'Delete departure',
    confirmDeparture: 'The car prepares for this time.',
    departureTime: 'Time',
    departureRepeat: 'Repeat every week on',
    departureDate: 'Date (up to {days} days ahead)',
    departureClimate: 'Heat or cool the car before departure',
    departureClimateHint: 'The car uses the temperature of the last climate start.',
    departureEnabled: 'Timer is on',
    departureWithClimate: 'with climate',
    departureOff: 'off',
    departureInvalid: 'Choose a time in the next {days} days.',
    edit: 'Edit',
    delete: 'Delete',
    days: { MONDAY: 'Mon', TUESDAY: 'Tue', WEDNESDAY: 'Wed', THURSDAY: 'Thu', FRIDAY: 'Fri', SATURDAY: 'Sat', SUNDAY: 'Sun' },
    commandNotShown: '{action}: Porsche confirmed this, but the car does not show the change. Press "Refresh from car" and check again.',
    commandNotAllowed: '{action}: Porsche did not allow this. Your login may lack the permission. Log out of Porsche in Settings, then log in again.',
    // Destinations and location alarms
    destinations: 'Saved Destinations',
    destinationsNone: 'No saved destinations.',
    destinationUnnamed: 'Destination without a name',
    destinationAdd: 'Add destination',
    destinationDelete: 'Delete destination',
    confirmDestination: 'The navigation of the car shows this destination. People who use the car can see it.',
    destinationFavorite: 'Save as a favorite',
    destinationTypes: { Home: 'home', Business: 'work', Favorite: 'favorite', Received: 'sent to the car', Contact: 'contact', History: 'recent' },
    placeAddress: 'Address or place',
    placeSearch: 'Search',
    placeSearchHint: 'OpenStreetMap receives the text of your search.',
    placeStates: { searching: 'Searching...', none: 'Nothing found.', failed: 'The search failed. Try again later.' },
    placeMissing: 'Search for a place, then choose one.',
    placeOfCar: 'Where the car is now',
    alarms: 'Location Alarms',
    alarmsNone: 'No location alarms.',
    alarmAdd: 'Add location alarm',
    alarmEdit: 'Edit location alarm',
    alarmDelete: 'Delete location alarm',
    confirmAlarm: 'Porsche records both: when the car enters this circle, and when it leaves.',
    alarmName: 'Name',
    alarmRadius: 'Radius in meters ({min} to {max})',
    alarmEnabled: 'Alarm is on',
    alarmOff: 'off',
    alarmKeepsPlace: 'The place stays the same unless you choose a new one.',
    alarmEvents: 'Last events',
    alarmEntered: 'entered',
    alarmLeft: 'left',
    help: 'What is this?',
    tips: {
      serviceParts: 'How urgently each part needs service, as estimated by Porsche. Very low urgency is good. Last reset is when the counter for the part was set back, usually at a service.',
      alarms: 'Draws a circle around a place. Porsche records an event when the car enters it and another when the car leaves it. You cannot choose only one. The last events appear in this card.',
      destinations: 'Places that are saved in your Porsche account and in the navigation of the car.',
      departures: 'Tells the car when you plan to leave. With climate on, the cabin is warm or cool at that time.',
      batteryCare: 'Uses a lower charge target to protect the battery.',
      plugLock: 'On: the AC cable unlocks when charging is complete. Off: it stays locked until you unlock the car.',
      energy: 'Advice from the car about the main battery and the 12 V battery, for example to charge soon.',
      warnings: 'Tire, oil and charging warnings that the car sends to Porsche. The dashboard can show others.'
    },
    // Breakdown call
    breakdown: 'Breakdown Call',
    breakdownHint: 'Asks Porsche for roadside help and shows the phone number to call. If someone is hurt or in danger, call 112 first.',
    breakdownOpen: 'Request help...',
    breakdownSend: 'Request help now',
    confirmBreakdown: 'This alerts the Porsche service center. Do not use it as a test. If someone is hurt, call 112 instead.',
    breakdownType: 'What happened',
    breakdownTypes: { BREAKDOWN: 'Breakdown', INCIDENT: 'Accident' },
    breakdownNetwork: 'Mobile network of your phone',
    breakdownChoose: 'Choose...',
    breakdownOther: 'Other network',
    breakdownNetworkCode: 'Network code (MCC_MNC)',
    breakdownCountry: 'Country (2 letters)',
    breakdownPhone: 'Your phone number (optional)',
    breakdownLocation: 'Send the last known location of the car',
    breakdownCarData: 'Let Porsche read data from the car',
    breakdownReal: 'I need help now. This is not a test.',
    breakdownCenter: 'Porsche service center',
    breakdownFailed: 'Do not wait for this app. Call Porsche or your roadside assistance by phone.',
    commandCause: 'Reason: {cause}',
    causes: {
      NOT_CONNECTED: 'the car has no connection', LICENSE_DEACTIVATED: 'the Porsche Connect service is not active', PRIVACY_ACTIVATED: 'private mode is on in the car',
      THEFT_ACTIVATED: 'theft mode is on', REMOTE_ACCESS_DEACTIVATED: 'remote access is off in the car', NOT_SUPPORTED: 'the car does not support this'
    },
    commandRejected: '{action}: rejected. Check the PIN before you try again.'
  }
};
