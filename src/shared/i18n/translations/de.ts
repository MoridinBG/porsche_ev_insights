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
    sampleTariff: 'Das Beispiel nutzt einen Beispiel-Nachttarif.',
    tripsWithoutConsumption: 'Fahrten ohne Verbrauchsdaten: {n}. Sie fehlen in Energie, Kosten und CO₂.',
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
    gridSource: 'Quelle: Ember, Jahresmittel 2025',
    gridCo2: 'CO₂ des Stroms (g/kWh)',
    customCountry: 'Eigener Wert',
    country: 'Stromnetz',
    environment: 'Umwelt',
    offPeakPrice: 'Nachtpreis',
    offPeakEnd: 'Ende',
    offPeakStart: 'Beginn',
    offPeakTariff: 'Nachttarif',
    chargingEfficiency: 'Ladewirkungsgrad (%)',
    batteryPlaceholder: 'Nutzbare kWh',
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
    vsPrevious30: 'Änderung zu den 30 Tagen davor',
    toDate: 'bis {date}',
    last30Days: 'Letzte 30 Tage',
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
    weekdayVsWeekend: 'Wochentag vs Wochenende',
    avgTripDistanceByWeekday: 'Durchschnittliche Fahrtstrecke nach Wochentag',
    distanceOverTime: 'Strecke im Zeitverlauf',
    tripsPerHour: 'Fahrten pro Stunde',
    tripsAndDistance: 'Fahrten und Strecke pro Tag'
  },

  // Efficiency tab
  efficiency: {
    consumptionBySeason: 'Verbrauch nach Jahreszeit',
    bestEfficiency: 'Beste Effizienz',
    worstEfficiency: 'Schlechteste Effizienz',
    avgEfficiency: 'Durchschn. Effizienz',
    consumptionBySpeed: 'Verbrauch nach Geschwindigkeit',
    consumptionByTripType: 'Verbrauch nach Fahrttyp',
    consumptionTrend: 'Verbrauchstrend'
  },

  // Costs tab
  costs: {
    assumptions: 'Strom: {price}/kWh aus dem Netz, Ladewirkungsgrad {efficiency} %. Benzin: {petrolPrice}, {petrolConsumption}.',
    offPeakExplanation: 'Die Schätzung verwendet Ihren Tarif für AC-Ladevorgänge mit beiden Messwerten, auch unterwegs. Sie geht davon aus, dass ab dem gemeldeten Beginn ohne Pause geladen wurde.',
    offPeakSessions: 'AC-Ladevorgänge: {n}, seit {date}',
    potentialSaving: 'Mögliche Ersparnis',
    allOffPeakCost: 'Alles im Nachttarif',
    estimatedCost: 'Geschätzte Kosten',
    offPeakShare: 'Anteil im Nachttarif',
    offPeakEstimate: 'Schätzung Nachttarif',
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
    assumptions: 'Strom: {grid} g/kWh ({source}), Ladewirkungsgrad {efficiency} %. Benzin: {petrol} kg/L mit Herstellung des Kraftstoffs ({petrolSource}).',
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
    chargeHistory: 'Ladeverlauf',
    chargeSummary: 'Zusammenfassung des Ladevorgangs',
    chargeCurve: 'Ladeleistung im Zeitverlauf',
    chargePower: 'Ladeleistung',
    chargeLevel: 'Ladestand',
    startLevel: 'Ladestand zu Beginn',
    endLevel: 'Ladestand am Ende',
    averagePower: 'Durchschnittsleistung',
    peakPower: 'Spitzenleistung',
    plugIn: 'Angeschlossen',
    chargeStart: 'Ladebeginn',
    chargeEnd: 'Ladeende',
    plugOut: 'Getrennt',
    chargeDuration: 'Reine Ladezeit',
    noChargeChart: 'Für diesen Ladevorgang wurden weder Leistung noch Ladestand gemeldet.',
    inferredSessions: 'Ladevorgänge ohne Ladeart, als AC gezählt, weil ihre Leistung höchstens 22 kW betrug: {n}.',
    sessionEnergyNote: 'Die Ladeenergie ergibt sich aus der mittleren Leistung × Netto-Ladezeit.',
    reportedEnergyNote: 'In eckigen Klammern steht der von Porsche gemeldete Wert.',
    reportedEnergyTip: 'Dieser Gesamtwert stammt aus der Porsche-API und kann falsch sein. Er kann höher sein, als es die gemeldete Leistung und Ladezeit zulassen.',
    capacitiesDriven: 'gefahrene Batteriekapazitäten',
    estimated: 'geschätzt',
    since: 'seit {date}',
    acSessions: 'AC-Ladevorgänge',
    typicalSession: 'Typischer AC-Ladevorgang',
    charging: 'Laden',
    rangeBySeason: 'Reichweite nach Jahreszeit',
    chooseModelForRange: 'Wählen Sie Ihr Modell, um die Reichweite zu schätzen',
    chooseModelForOfficial: 'Wählen Sie Ihr Modell für den Vergleich mit den offiziellen Werten',
    realWorldRange: 'Reale Reichweite',
    energyPerTrip: 'Energie pro Fahrt',
    distancePerCharge: 'Strecke pro Ladung',
    batteryPerTrip: 'Batterie pro Fahrt',
    consumptionVsOfficial: 'vs Offiziell',
    chargesPerWeek: 'Ladungen pro Woche',
    energyPerCharge: 'Energie/Ladung',
    chargingLosses: 'Ladeverluste',
    fullCycles: 'Vollzyklen',
    winterRange: 'Winter-Reichweite',
    summerRange: 'Sommer-Reichweite',
    socUsedPerCycle: 'SOC Verwendet/Zyklus',
    vsOfficialRange: 'vs Offiziell',
  },

  // Insights tab
  insights: {
    shortTripsHow: 'Vergleicht Fahrten unter {short} mit Fahrten ab {short}. Der Verbrauch jeder Gruppe ist ihre Gesamtenergie geteilt durch ihre Gesamtstrecke. Jede Gruppe braucht 5 Fahrten und {min} mit Verbrauch. Erscheint ab 10 % Unterschied.',
    winterRangeHow: 'Reichweite = nutzbare Batterie ÷ Verbrauch der Jahreszeit. Sommer ist Juni bis August, Winter Dezember bis Februar, südlich des Äquators umgekehrt. Jede Jahreszeit braucht 5 Fahrten und {min} mit Verbrauch. Erscheint, wenn der Winter mindestens 10 % niedriger liegt.',
    trendHow: 'Der Verbrauch der 90 Tage bis zur letzten Fahrt gegenüber den 90 Tagen davor, jeweils Energie ÷ Strecke. Braucht 180 erfasste Tage und {min} mit Verbrauch in jedem Zeitraum. Erscheint ab 5 % Änderung.',
    weekendHow: 'Die durchschnittliche Fahrtstrecke am Samstag und Sonntag gegenüber Montag bis Freitag. Braucht 5 Fahrten auf jeder Seite. Erscheint, wenn eine Seite mindestens das 1,5-Fache der anderen beträgt.',
    longTripsHow: 'Energie ÷ Strecke aller Fahrten ab {long} mit Verbrauch. Braucht 3 solche Fahrten. Die Reichweite teilt die nutzbare Batterie durch diesen Verbrauch.',
    sweetSpotHow: 'Teilt die Fahrten nach ihrer Durchschnittsgeschwindigkeit in Gruppen und nimmt die Gruppe mit dem niedrigsten Verbrauch. Eine Gruppe braucht 5 Fahrten und {min} mit Verbrauch. Erscheint, wenn sie unter Ihrem Gesamtdurchschnitt liegt.',
    dailyCommuterHow: 'Der Anteil der Fahrten mit bekannter Uhrzeit, die zwischen 7:00 und 9:00 oder zwischen 17:00 und 20:00 Uhr enden. Erscheint über 30 %.',
    chargingSessionsHow: 'Aus den AC-Ladevorgängen Ihres Porsche-Kontos und Ladevorgängen ohne Ladeart mit höchstens 22 kW. Der typische Ladevorgang ist der Median der Energie. Nachttarif: Jeder Ladevorgang lädt annahmegemäß ab seinem Beginn mit gleichmäßiger Leistung so lange wie seine Netto-Ladezeit; seine kWh im Zeitfenster zählen als Nachtstrom. Braucht 3 Ladevorgänge.',
    drivingProfileHow: 'Aus Ihrer durchschnittlichen Fahrtstrecke: unter {urban} {urbanName}, unter {mixed} {mixedName}, sonst {highwayName}.',
    consumptionVsOfficialHow: 'Ihr Durchschnittsverbrauch (Energie ÷ Strecke der Fahrten mit Verbrauch) gegenüber dem offiziellen {label}-Verbrauch Ihres Modells.',
    predictionsHow: 'Erfasste Tage reichen von der ersten bis zur letzten Fahrt, ohne Lücken von mehr als 30 Tagen. Ein Jahr = Ihre Summen ÷ erfasste Tage × 365. Die Energie nutzt Ihren Durchschnittsverbrauch, der Netzstrom rechnet die Ladeverluste hinzu, Kosten und Ersparnis nutzen Ihre Preise. Die nächsten 30 Tage kommen aus den letzten 90 Tagen.',
    shortHistoryNote: 'Erfasste Tage: {days}. Mit weniger als 30 Tagen sind die Prognosen weniger zuverlässig.',
    coverageNote: 'Durchschnittsverbrauch aus {pct} Ihrer gespeicherten Strecke.',
    fiveYearNote: 'Bei gleichen Preisen und gleicher Fahrweise',
    next30Days: 'Nächste 30 Tage',
    gridElectricity: 'Strom aus dem Netz',
    drivingEnergy: 'Fahrenergie',
    projectedAnnualElectricCost: 'Stromkosten pro Jahr',
    adviceRoofBox: 'Nehmen Sie Dachbox und Träger ab, wenn Sie sie nicht brauchen.',
    adviceTyres: 'Halten Sie den Reifendruck auf dem Wert am Türaufkleber.',
    adviceSeatHeating: 'Nutzen Sie bei Kälte Sitz- und Lenkradheizung.',
    advicePrecondition: 'Klimatisieren Sie vor, solange das Auto angesteckt ist.',
    advice80: 'Laden Sie im Alltag auf 80 % und vor langen Fahrten auf 100 %.',
    generalAdviceNote: 'Allgemeine Tipps, nicht aus Ihren Daten.',
    generalAdvice: 'Allgemeine Tipps',
    tipChargingTimer: 'Stellen Sie einen Lade-Timer auf die Zeit des Nachttarifs.',
    tipSeatHeating: 'Nutzen Sie Sitz- und Lenkradheizung vor der Innenraumheizung.',
    tipPrecondition: 'Klimatisieren Sie das Auto vor, solange es angesteckt ist.',
    tipCombineShortTrips: 'Verbinden Sie kurze Fahrten zu einer.',
    offPeakShareDesc: 'Etwa {share} Ihres AC-Ladens lag im Nachttarif. Nur im Nachttarif hätten Sie etwa {saving} gespart.',
    chargingSessionsDesc: 'Ein typischer AC-Ladevorgang lädt {energy}.',
    chargingSessions: 'AC-Laden',
    longTripsRangeDesc: 'Fahrten über {dist} verbrauchen im Schnitt {cons}, eine geschätzte Reichweite von {range}.',
    longTripsDesc: 'Fahrten über {dist} verbrauchen im Schnitt {cons}.',
    longTrips: 'Lange Fahrten',
    weekendShorter: 'Fahrten unter der Woche sind {x}-mal so lang wie am Wochenende ({weekday} gegenüber {weekend}).',
    weekendLonger: 'Fahrten am Wochenende sind {x}-mal so lang wie unter der Woche ({weekend} gegenüber {weekday}).',
    weekendTrips: 'Fahrten am Wochenende',
    trendRose: 'Der Verbrauch ist in den 90 Tagen bis {date} um {pct} gestiegen, verglichen mit den 90 Tagen davor.',
    trendFell: 'Der Verbrauch ist in den 90 Tagen bis {date} um {pct} gesunken, verglichen mit den 90 Tagen davor.',
    trend: 'Verbrauchstrend',
    winterRangeDesc: 'Ihre geschätzte Reichweite sinkt von {summer} im Sommer auf {winter} im Winter.',
    winterRange: 'Reichweite im Winter',
    shortTripsLess: 'Fahrten unter {dist} brauchen {pct} weniger Energie pro {unit} ({a} gegenüber {b}).',
    shortTripsMore: 'Fahrten unter {dist} brauchen {pct} mehr Energie pro {unit} ({a} gegenüber {b}).',
    shortTrips: 'Kurze Fahrten',
    consumptionVsOfficial: 'Ihr Verbrauch gegenüber {label}: {pct}',
    sweetSpot: 'Ihr Effizienz-Optimum',
    sweetSpotDesc: 'Fahrten mit einer Durchschnittsgeschwindigkeit von {speed} sind am sparsamsten: {cons}.',
    predictions: 'Prognosen und Vorhersagen',
    notEnoughData: 'Zu wenig Daten für Prognosen. Fügen Sie mehr Fahrten hinzu (mindestens 30 Tage).',
    projectedAnnualDistance: 'Jahresstrecke',
    projectedAnnualTrips: 'Jahresfahrten',
    projectedAnnualCost: 'Jahresersparnis',
    dailyCommuter: 'Täglicher Pendler',
    dailyCommuterDesc: '{pct} Ihrer Fahrten mit bekannter Uhrzeit enden zwischen 7:00 und 9:00 oder zwischen 17:00 und 20:00 Uhr.',
    vsPetrol: 'vs Benzin',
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
