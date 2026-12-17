// German translations
export const de = {
  // Language metadata
  _meta: {
    name: 'German',
    nativeName: 'Deutsch',
    code: 'de'
  },

  // Common
  common: {
    settings: 'Einstellungen',
    cancel: 'Abbrechen',
    close: 'Schließen',
    yes: 'Ja',
    no: 'Nein',
    error: 'Fehler',
    success: 'Erfolg',
    loading: 'Lädt...',
    required: 'Erforderlich',
    optional: 'Optional',
    trips: 'Fahrten',
    trip: 'Fahrt'
  },

  // Header
  header: {
    title: 'Porsche EV Insights',
    subtitle: 'EV-Fahrtanalyse',
    localFirst: 'LOKAL',
    privacyFirst: 'DATENSCHUTZ',
    help: 'HILFE'
  },

  // Navigation tabs
  tabs: {
    overview: 'Übersicht',
    patterns: 'Muster',
    efficiency: 'Effizienz',
    costs: 'Kosten',
    environmental: 'Umwelt',
    battery: 'Batterie',
    insights: 'Erkenntnisse',
    myCar: 'Mein Auto'
  },

  // Welcome screen
  welcome: {
    title: 'Willkommen bei Porsche EV Insights',
    description: 'Laden Sie Ihre Porsche Connect CSV-Exporte hoch, um Ihre Fahrmuster zu analysieren.',
    uploadButton: 'Daten hochladen',
    sampleButton: 'Beispieldaten testen',
    privacyTitle: 'Datenschutz geschützt',
    privacyText: 'Ihre Fahrtdateien werden lokal in Ihrem Browser verarbeitet.'
  },

  // Upload modal
  upload: {
    title: 'EV-Daten hochladen',
    mergeTitle: 'Weitere Daten hinzufügen',
    audiZip: 'Audi e-tron GT ZIP',
    audiZipAlt: '(myAudi-Export)',
    audiZipDesc: 'ExportTrips ZIP-Datei aus der myAudi-App hochladen',
    audiNoDataFile: 'Keine Fahrtdaten im ZIP gefunden. Erwartet "Short-term memory.csv" oder "Long-term memory.csv".',
    audiParseError: 'Audi-Fahrtdaten konnten nicht verarbeitet werden. Bitte überprüfen Sie das Dateiformat.',
    orPorsche: 'oder Porsche CSV',
    sinceStart: 'Seit Start',
    sinceStartDesc: 'Einzelne Fahrten',
    sinceCharge: 'Seit Ladung',
    sinceChargeDesc: 'Ladezyklen',
    processButton: 'Daten verarbeiten',
    mergeButton: 'Daten zusammenführen',
    tripsCount: '{count} Fahrten',
    cyclesCount: '{count} Zyklen',
    modeReplace: 'Ersetzen',
    modeMerge: 'Zusammenführen',
    replaceDesc: 'Alle vorhandenen Daten durch neue Dateien ersetzen',
    mergeDesc: 'Neue Fahrten zu vorhandenen Daten hinzufügen (Duplikate werden übersprungen)',
    mergeComplete: 'Daten erfolgreich zusammengeführt',
    mergeStats: '{new} neue Fahrten hinzugefügt ({duplicates} Duplikate übersprungen). Gesamt: {total} Fahrten.'
  },

  // Porsche Connect
  porscheConnect: {
    title: 'Porsche Connect',
    subtitle: 'Live-Daten von Ihrem Fahrzeug',
    checking: 'Verbindung wird überprüft...',
    loginDescription: 'Melden Sie sich mit Ihrer Porsche ID an, um Fahrtdaten direkt von Ihrem Fahrzeug zu synchronisieren.',
    email: 'Porsche ID (E-Mail)',
    password: 'Passwort',
    login: 'Anmelden',
    loggingIn: 'Anmeldung läuft...',
    privacyNote: 'Ihre Anmeldedaten werden über den Server dieser App an Porsche gesendet. Die App speichert sie nicht.',
    errorTitle: 'Verbindungsfehler',
    serverUnavailable: 'Der Porsche Connect Proxy-Server läuft nicht. Bitte starten Sie ihn, um die Live-Datensynchronisierung zu aktivieren.',
    serverInstructions: 'Führen Sie "cd server && npm install && npm start" in Ihrem Terminal aus und versuchen Sie es erneut.',
    syncComplete: 'Synchronisierung abgeschlossen',
    syncMergeStats: '{new} neue Fahrten hinzugefügt ({duplicates} Duplikate übersprungen). Gesamt: {total} Fahrten.',
    captchaDescription: 'Porsche erfordert eine Verifizierung. Bitte geben Sie den im Bild gezeigten Text ein.',
    captchaLabel: 'Verifizierungscode',
    captchaPlaceholder: 'Geben Sie den oben gezeigten Text ein',
    verifyCaptcha: 'Verifizieren',
    verifying: 'Verifizierung läuft...',
    syncing: 'Fahrtdaten werden synchronisiert...',
    newDataSynced: 'Neue Fahrten synchronisiert!'
  },

  // Settings page
  settings: {
    title: 'Einstellungen',

    // Language & Units section
    languageAndUnits: 'Sprache & Einheiten',
    languageLabel: 'Anzeigesprache',
    unitSystem: 'Einheitensystem',
    currency: 'Währung',
    fuelConsumption: 'Kraftstoffverbrauch',
    electricConsumption: 'Stromverbrauch',
    distanceUnit: 'Entfernung',
    speedUnit: 'Geschwindigkeit',
    pressureUnit: 'Reifendruck',

    // Cost settings section
    costSettings: 'Kosteneinstellungen',
    electricityPrice: 'Strom',
    petrolPrice: 'Benzin',
    petrolConsumption: 'Benzinverbrauch',

    // Vehicle settings section
    vehicleSettings: 'Fahrzeugeinstellungen',
    vehicleModel: 'Porsche EV Modell',
    selectVehicle: 'Fahrzeug auswählen...',
    grossBattery: 'Brutto-Batterie',
    usableBatterySpec: 'Nutzbare Batterie',
    wltpRange: 'WLTP-Reichweite',
    wltpConsumption: 'WLTP-Verbrauch',
    epaRange: 'EPA-Reichweite',
    epaMpge: 'EPA-Effizienz',
    batteryCapacity: 'Nutzbare Batteriekapazität (kWh)',
    batteryCapacityHelp: 'Wird bei Fahrzeugauswahl automatisch ausgefüllt. Kann manuell angepasst werden.',

    // Vehicle notes
    vehicleNotesTitle: 'Hinweise zu Fahrzeugspezifikationen',
    noteWltp: 'Reichweitenwerte basieren auf offiziellen WLTP-Kombinationszyklus-Daten',
    noteEpa: 'Reichweite und Effizienz basieren auf offiziellen US-EPA-Testzyklus-Daten',
    noteMpge: 'Meilen pro Gallone Äquivalent (33,7 kWh = 1 Gallone Benzin)',
    notePb: 'PB = Performance Battery (kleiner)',
    notePbPlus: 'PB+ = Performance Battery Plus (größer)',
    noteJ11: 'Modelle 2020-2024 (erste Generation)',
    noteJ12: 'Modelle 2025+ (Facelift mit ~35% mehr Reichweite)',

    // Data management section
    dataManagement: 'Datenverwaltung',
    uploadCsvFiles: 'CSV-Dateien hochladen',
    clearAllData: 'Alle Daten löschen',

    // Porsche Connect section
    porscheConnect: 'Porsche Connect',
    porscheConnected: 'Mit Porsche verbunden',
    porscheConnectDesc: 'Verbinden Sie sich mit den Porsche-Servern, um Ihre Fahrtdaten automatisch zu synchronisieren.',
    connectToPorsche: 'Mit Porsche verbinden',
    syncData: 'Fahrtdaten synchronisieren',
    porscheLogout: 'Trennen',

    // Backup & restore section
    backupRestore: 'Sicherung & Wiederherstellung',
    downloadBackup: 'Sicherung herunterladen',
    restoreBackup: 'Sicherung wiederherstellen',

    // Theme settings
    theme: 'Design',
    themeAuto: 'Auto (System)',
    themeLight: 'Hell',
    themeDark: 'Dunkel',

    // Privacy notice
    privacyNoticeTitle: 'Alle Daten lokal gespeichert',
    privacyNoticeText: 'Importierte Fahrtdateien verlassen niemals Ihr Gerät, und es gibt kein Tracking. Wenn Sie „Mein Auto“ nutzen, laufen die Daten von Porsche über den Server dieser App. Der Server speichert sie nicht.'
  },

  // Confirm modal
  confirm: {
    clearDataTitle: 'Alle Daten löschen?',
    clearDataMessage: 'Diese Aktion kann nicht rückgängig gemacht werden. Alle Ihre Fahrtdaten und Einstellungen werden dauerhaft von diesem Gerät entfernt.',
    clearDataConfirm: 'Ja, Daten löschen',
    backupRestored: 'Sicherung erfolgreich wiederhergestellt!'
  },

  // Overview tab
  overview: {
    totalTrips: 'Gesamtfahrten',
    totalDistance: 'Gesamtstrecke',
    totalEnergy: 'Gesamtenergie',
    avgConsumption: 'Durchschnittlicher Verbrauch',
    totalChargeCycles: 'Ladezyklen',
    tripsPerCharge: 'Fahrten/Ladung',
    shortTrips: 'Kurzstrecken',
    avgPerMonth: 'Durchschn./Monat',
    distanceAndTrips: 'Strecke und Fahrten',
    tripTypeDistribution: 'Verteilung nach Fahrttyp'
  },

  // Patterns tab
  patterns: {
    monthlyTrends: 'Monatliche Trends',
    weekdayVsWeekend: 'Wochentag vs Wochenende',
    avgDistancePerDay: 'Durchschn. Strecke pro Tag',
    distanceOverTime: 'Strecke im Zeitverlauf',
    tripsPerHour: 'Fahrten pro Stunde',
    tripsAndDistance: 'Fahrten und Strecke pro Tag'
  },

  // Efficiency tab
  efficiency: {
    bestEfficiency: 'Beste Effizienz',
    worstEfficiency: 'Schlechteste Effizienz',
    avgEfficiency: 'Durchschn. Effizienz',
    efficiencyTrend: 'Effizienztrend',
    optimalSpeed: 'Optimale Geschwindigkeit',
    consumptionBySpeed: 'Verbrauch nach Geschwindigkeit',
    consumptionByTripType: 'Verbrauch nach Fahrttyp',
    consumptionTrend: 'Verbrauchstrend'
  },

  // Costs tab
  costs: {
    electricCost: 'Stromkosten',
    petrolCost: 'Benzin-Äquivalent',
    savings: 'Gesamtersparnis',
    savingsRate: 'Sparquote',
    fiveYearSavings: '5-Jahres-Ersparnis',
    monthlyCost: 'Monatliche Kosten',
    electricVsPetrol: 'Elektrisch vs Benzin',
    savingsOverTime: 'Ersparnis im Zeitverlauf',
    petrolEquivalent: 'Benzin-Äquivalent'
  },

  // Environmental tab
  environmental: {
    co2Electric: 'CO₂ Elektrisch',
    co2Petrol: 'CO₂ Benzin',
    co2Saved: 'CO₂ eingespart',
    co2SavedLabel: 'CO₂ Eingespart',
    treesEquivalent: 'Baum-Äquivalent',
    reductionPercentage: 'Reduktion',
    litersAvoided: 'Benzin vermieden',
    emissionsComparison: 'Monatlicher Emissionsvergleich',
    carbonFootprint: 'CO₂-Fußabdruck',
    tonsCo2: 't CO₂',
    vsElectric: 'vs Benzin',
    youProduced: 'Ihre Emissionen',
    petrolWouldProduce: 'Benzin würde emittieren',
    treesPerYear: 'Bäume/Jahr',
    electricGrid: 'Stromnetz',
    ifPetrol: 'wenn Benzin'
  },

  // Battery tab
  battery: {
    realWorldRange: 'Reale Reichweite',
    energyPerTrip: 'Energie pro Fahrt',
    tripsPerCharge: 'Fahrten/Volle Batterie',
    distancePerCharge: 'Strecke pro Ladung',
    batteryPerTrip: 'Batterie pro Fahrt',
    consumptionVsOfficial: 'vs Offiziell',
    seasonalVariation: 'Saisonale Schwankung',
    chargesPerWeek: 'Ladungen pro Woche',
    energyPerCharge: 'Energie/Ladung',
    chargingLosses: 'Ladeverluste',
    offPeakSavings: 'Nachtstrom-Ersparnis',
    fullCycles: 'Vollzyklen',
    batteryHealth: 'Batteriegesundheit',
    winterRange: 'Winter-Reichweite',
    summerRange: 'Sommer-Reichweite',
    socUsedPerCycle: 'SOC Verwendet/Zyklus',
    potentialSavings: 'Potenzielle Ersparnis',
    vsOfficialRange: 'vs Offiziell',
    chargingOptimization: 'Ladeoptimierung'
  },

  // Insights tab
  insights: {
    shortTripsDesc: '{pct}% der Fahrten sind unter {dist}. Kurzstrecken verbrauchen {diff}% mehr Energie pro {unit}. Erwägen Sie das Kombinieren von Erledigungen.',
    weekendTripperDesc: 'Samstagsfahrten sind durchschnittlich {satDist} vs {weekdayDist} an Wochentagen. Längere Fahrten sind effizienter!',
    winterDrop: 'Winter-Tipps',
    winterDropDesc: 'Winterverbrauch ist {pct}% höher als im Sommer ({winter} vs {summer}). Nutzen Sie Sitzheizung statt Klimaanlage.',
    sweetSpot: 'Ihr Effizienz-Optimum',
    sweetSpotDesc: 'Beste Effizienz bei {speed} ({cons}). Das ist {pct}% besser als Ihr Durchschnitt.',
    optimalCharging: 'Optimale Ladehäufigkeit',
    optimalChargingDesc: 'Durchschnittlich {trips} Fahrten pro Ladung ist gesund für die Batterielebensdauer. Weiter so!',
    frequentCharging: 'Häufiges Laden',
    frequentChargingDesc: 'Sie laden nach durchschnittlich {trips} Fahrten. Erwägen Sie selteneres Laden für die Batteriegesundheit.',
    efficiencyRating: 'Effizienzbewertung',
    recommendations: 'Persönliche Empfehlungen',
    predictions: 'Prognosen und Vorhersagen',
    notEnoughData: 'Nicht genügend Daten für Projektionen. Fügen Sie mehr Fahrtdaten hinzu (mind. 1 Monat), um Jahres- und Saisonschätzungen zu sehen.',
    projectedAnnualDistance: 'Jahresstrecke',
    projectedAnnualTrips: 'Jahresfahrten',
    projectedAnnualEnergy: 'Jahresenergie',
    projectedAnnualCost: 'Jahresersparnis',
    competitorComparison: 'EV-Vergleich',
    dailyCommuter: 'Täglicher Pendler',
    dailyCommuterDesc: '{pct}% Ihrer Fahrten finden zu typischen Pendelzeiten statt (7-8 Uhr, 17-19 Uhr). Erwägen Sie das Vorklimatisieren während des Ladens.',
    shortTripsHighUsage: 'Hoher Kurzstreckenanteil',
    weekendTripperTitle: 'Wochenend-Ausflügler',
    nextMonthForecast: 'Prognose nächster Monat',
    seasonalPrediction: 'Saisonale Vorhersage',
    summer: 'Sommer',
    winter: 'Winter',
    // Recommendation strings
    vsPetrol: 'vs Benzin',
    chargingRecDaily: '80% täglich, 100% für lange Fahrten',
    chargingRecPrecondition: 'Vorklimatisieren während des Ladens',
    efficiencyRecCombine: 'Kurzstrecken kombinieren',
    efficiencyRecEcoMode: 'Eco in der Stadt, normal auf Autobahn',
    winterRecSeats: 'Sitzheizung/Lenkradheizung nutzen',
    winterRecGarage: 'In der Garage parken wenn möglich',
    winterRecPreheat: 'Vorheizen während des Ladens',
    efficiencyTarget: 'Ziel: {target} (-5%)'
  },

  // Time view selector
  timeView: {
    day: 'Tag',
    week: 'Woche',
    month: 'Monat'
  },

  // Days of week
  days: {
    mon: 'Mo',
    tue: 'Di',
    wed: 'Mi',
    thu: 'Do',
    fri: 'Fr',
    sat: 'Sa',
    sun: 'So',
    monday: 'Montag',
    tuesday: 'Dienstag',
    wednesday: 'Mittwoch',
    thursday: 'Donnerstag',
    friday: 'Freitag',
    saturday: 'Samstag',
    sunday: 'Sonntag'
  },

  // Months
  months: {
    jan: 'Jan',
    feb: 'Feb',
    mar: 'Mär',
    apr: 'Apr',
    may: 'Mai',
    jun: 'Jun',
    jul: 'Jul',
    aug: 'Aug',
    sep: 'Sep',
    oct: 'Okt',
    nov: 'Nov',
    dec: 'Dez'
  },

  // Seasons
  seasons: {
    spring: 'Frühling',
    summer: 'Sommer',
    autumn: 'Herbst',
    winter: 'Winter'
  },

  // Footer
  footer: {
    tagline: 'Porsche EV Trips Insights • Lokal • Datenschutz • Fahrtdateien bleiben auf Ihrem Gerät',
    developedBy: 'Entwickelt von'
  },

  // Unit systems
  unitSystems: {
    metric: 'Metrisch (km, L)',
    imperial_uk: 'Imperial UK (mi, mpg)',
    imperial_us: 'Imperial US (mi, mpg)'
  },

  // Chart labels
  charts: {
    distance: 'Strecke',
    trips: 'Fahrten',
    consumption: 'Verbrauch',
    savings: 'Ersparnis',
    efficiency: 'Effizienz',
    average: 'Durchschnitt',
    total: 'Gesamt',
    best: 'Beste',
    worst: 'Schlechteste'
  },

  // Trip types
  tripTypes: {
    micro: 'Mikro',
    short: 'Kurz',
    medium: 'Mittel',
    long: 'Lang',
    veryLong: 'Sehr Lang'
  },

  // Benchmark / Comparison
  benchmark: {
    yourVehicle: 'Ihr Fahrzeug',
    yourTaycan: 'Ihr Taycan',
    yourTaycanCT: 'Ihr Taycan Cross Turismo',
    yourTaycanST: 'Ihr Taycan Sport Turismo',
    yourMacan: 'Ihr Macan Electric',
    yourCayenne: 'Ihr Cayenne Electric',
    yourEtronGT: 'Ihr e-tron GT',
    yourPorsche: 'Ihr Porsche',
    average: 'Durchschnitt',
    avg: 'Ø',
    comparison: 'Vergleich',
    betterThan: 'besser als',
    worseThan: 'schlechter als',
    similar: 'Ähnlich wie',
    avgTaycan: 'Durchschn. Taycan',
    avgPorsche: 'Durchschn. Porsche',
    avgWltp: 'Durchschn. WLTP'
  },

  // Driving profiles
  drivingProfiles: {
    urbanCommuter: 'Stadt-Pendler',
    mixedUse: 'Gemischte Nutzung',
    highwayCruiser: 'Autobahn-Fahrer',
    weekendDriver: 'Wochenend-Fahrer',
    efficientDriver: 'Effizienter Fahrer'
  },

  // My Car tab
  myCar: {
    noDataTitle: 'Kein Fahrzeug verbunden',
    noDataDesc: 'Verbinden Sie sich mit Porsche Connect, um Ihre Fahrzeuginformationen anzuzeigen.',
    connectButton: 'Mit Porsche verbinden',
    selectVehicle: 'Fahrzeug auswählen',
    vehiclePhotos: 'Fahrzeugfotos',
    lastKnownLocation: 'Letzter bekannter Standort',
    locationUnavailable: 'Standortdaten nicht verfügbar',
    openInMaps: 'In Karten öffnen',
    heading: 'Richtung',
    batteryLevel: 'Batteriestand',
    estimatedRange: 'Geschätzte Reichweite',
    totalMileage: 'Gesamtkilometerstand',
    electricRange: 'Elektrische Reichweite',
    vehicleDetails: 'Fahrzeugdetails',
    model: 'Modell',
    year: 'Jahr',
    generation: 'Generation',
    steering: 'Lenkung',
    leftHandDrive: 'Linkslenker',
    rightHandDrive: 'Rechtslenker',
    locked: 'Verriegelt',
    unlocked: 'Entriegelt',
    lastUpdated: 'Zuletzt aktualisiert',
    frontView: 'Frontansicht',
    sideView: 'Seitenansicht',
    rearView: 'Heckansicht',
    topView: 'Draufsicht',
    tirePressure: 'Reifendruck',
    tireFL: 'VL',
    tireFR: 'VR',
    tireRL: 'HL',
    tireRR: 'HR',
    charging: 'Laden',
    chargingStatus: 'Lädt',
    notCharging: 'Lädt nicht',
    chargeTo: 'Bis',
    doneAt: 'Fertig um {time}'
  }
};
