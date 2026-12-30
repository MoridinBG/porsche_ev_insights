// Dutch translations
export const nl = {
  // Language metadata
  _meta: {
    name: 'Dutch',
    nativeName: 'Nederlands',
    code: 'nl'
  },

  // Common
  common: {
    sampleTariff: 'Het voorbeeld gebruikt een voorbeeld-daltarief.',
    tripsWithoutConsumption: 'Ritten zonder verbruiksgegevens: {n}. Ze tellen niet mee voor energie, kosten en CO₂.',
    settings: 'Instellingen',
    cancel: 'Annuleren',
    close: 'Sluiten',
    yes: 'Ja',
    no: 'Nee',
    error: 'Fout',
    success: 'Succes',
    loading: 'Laden...',
    required: 'Vereist',
    optional: 'Optioneel',
    trips: 'ritten',
    trip: 'rit'
  },

  // Header
  header: {
    title: 'Porsche EV Insights',
    subtitle: 'EV-ritanalyse',
    localFirst: 'LOKAAL',
    privacyFirst: 'PRIVACY',
    help: 'HULP'
  },

  // Navigation tabs
  tabs: {
    overview: 'Overzicht',
    patterns: 'Patronen',
    efficiency: 'Efficiëntie',
    costs: 'Kosten',
    environmental: 'Milieu',
    battery: 'Batterij',
    insights: 'Inzichten',
    myCar: 'Mijn Auto'
  },

  // Welcome screen
  welcome: {
    title: 'Welkom bij Porsche EV Insights',
    description: 'Upload je Porsche Connect CSV-exports om je rijpatronen te analyseren.',
    uploadButton: 'Upload je gegevens',
    sampleButton: 'Probeer voorbeeldgegevens',
    privacyTitle: 'Privacy beschermd',
    privacyText: 'Je ritbestanden worden lokaal in je browser verwerkt.'
  },

  // Upload modal
  upload: {
    title: 'EV-gegevens uploaden',
    mergeTitle: 'Meer gegevens toevoegen',
    audiZip: 'Audi e-tron GT ZIP',
    audiZipAlt: '(myAudi-export)',
    audiZipDesc: 'Upload ExportTrips ZIP-bestand uit de myAudi-app',
    audiNoDataFile: 'Geen ritgegevens gevonden in ZIP. Verwacht "Short-term memory.csv" of "Long-term memory.csv".',
    audiParseError: 'Kon Audi-ritgegevens niet verwerken. Controleer het bestandsformaat.',
    orPorsche: 'of Porsche CSV',
    sinceStart: 'Sinds start',
    sinceStartDesc: 'Individuele ritten',
    sinceCharge: 'Sinds opladen',
    sinceChargeDesc: 'Laadcycli',
    processButton: 'Gegevens verwerken',
    mergeButton: 'Gegevens samenvoegen',
    tripsCount: '{count} ritten',
    cyclesCount: '{count} cycli',
    modeReplace: 'Vervangen',
    modeMerge: 'Samenvoegen',
    mergeDesc: 'Nieuwe ritten toevoegen aan bestaande gegevens (duplicaten worden overgeslagen)',
    mergeComplete: 'Gegevens succesvol samengevoegd',
    mergeStats: '{new} nieuwe ritten toegevoegd ({duplicates} duplicaten overgeslagen). Totaal: {total} ritten.'
  },

  // Porsche Connect
  porscheConnect: {
    title: 'Porsche Connect',
    subtitle: 'Live gegevens van uw voertuig',
    checking: 'Verbinding controleren...',
    loginDescription: 'Log in met uw Porsche ID om ritgegevens rechtstreeks van uw voertuig te synchroniseren.',
    email: 'Porsche ID (E-mail)',
    password: 'Wachtwoord',
    login: 'Inloggen',
    loggingIn: 'Inloggen...',
    privacyNote: 'Uw inloggegevens gaan via de server van deze app naar Porsche. De app slaat ze niet op.',
    errorTitle: 'Verbindingsfout',
    serverUnavailable: 'De Porsche Connect proxy-server draait niet. Start deze om live datasynchronisatie in te schakelen.',
    serverInstructions: 'Voer "cd server && npm install && npm start" uit in uw terminal en probeer opnieuw.',
    syncComplete: 'Synchronisatie voltooid',
    syncMergeStats: '{new} nieuwe ritten toegevoegd ({duplicates} duplicaten overgeslagen). Totaal: {total} ritten.',
    captchaDescription: 'Porsche vereist verificatie. Voer de tekst in die in de afbeelding wordt getoond.',
    captchaLabel: 'Verificatiecode',
    captchaPlaceholder: 'Voer de hierboven getoonde tekst in',
    verifyCaptcha: 'Verifiëren',
    verifying: 'Verifiëren...',
    syncing: 'Ritgegevens synchroniseren...',
    newDataSynced: 'Nieuwe ritten gesynchroniseerd!'
  },

  // Settings page
  settings: {
    gridSource: 'Bron: Ember, jaargemiddelde 2025',
    gridCo2: 'CO₂ van het net (g/kWh)',
    customCountry: 'Eigen waarde',
    country: 'Stroomnet',
    environment: 'Milieu',
    offPeakPrice: 'Dalprijs',
    offPeakEnd: 'Einde',
    offPeakStart: 'Begin',
    offPeakTariff: 'Daltarief',
    chargingEfficiency: 'Laadrendement (%)',
    batteryPlaceholder: 'Bruikbare kWh',
    title: 'Instellingen',

    // Language & Units section
    languageAndUnits: 'Taal & eenheden',
    languageLabel: 'Weergavetaal',
    unitSystem: 'Eenhedensysteem',
    currency: 'Valuta',
    fuelConsumption: 'Brandstofverbruik',
    electricConsumption: 'Elektrisch verbruik',
    distanceUnit: 'Afstand',
    speedUnit: 'Snelheid',
    pressureUnit: 'Bandenspanning',

    // Cost settings section
    costSettings: 'Kosteninstellingen',
    electricityPrice: 'Elektriciteit',
    petrolPrice: 'Benzine',
    petrolConsumption: 'Benzineverbruik',

    // Vehicle settings section
    vehicleSettings: 'Voertuiginstellingen',
    vehicleModel: 'Porsche EV Model',
    selectVehicle: 'Selecteer uw voertuig...',
    grossBattery: 'Bruto Batterij',
    usableBatterySpec: 'Bruikbare Batterij',
    wltpRange: 'WLTP-bereik',
    wltpConsumption: 'WLTP-verbruik',
    epaRange: 'EPA-bereik',
    epaMpge: 'EPA-efficiëntie',
    batteryCapacity: 'Bruikbare batterijcapaciteit (kWh)',
    batteryCapacityHelp: 'Automatisch ingevuld bij selectie voertuig. Handmatig aanpassen indien nodig.',

    // Vehicle notes
    vehicleNotesTitle: 'Opmerkingen over specificaties',
    noteWltp: 'Bereikwaarden zijn gebaseerd op officiële WLTP gecombineerde cyclusgegevens',
    noteEpa: 'Bereik en efficiëntie gebaseerd op officiële US EPA-testcyclusgegevens',
    noteMpge: 'Mijl per gallon equivalent (33,7 kWh = 1 gallon benzine)',
    notePb: 'PB = Performance Battery (kleiner)',
    notePbPlus: 'PB+ = Performance Battery Plus (groter)',
    noteJ11: 'Modellen 2020-2024 (eerste generatie)',
    noteJ12: 'Modellen 2025+ (facelift met ~35% meer bereik)',

    // Data management section
    dataManagement: 'Gegevensbeheer',
    uploadCsvFiles: 'CSV-bestanden uploaden',
    clearAllData: 'Alle gegevens wissen',

    // Porsche Connect section
    porscheConnect: 'Porsche Connect',
    porscheConnected: 'Verbonden met Porsche',
    porscheConnectDesc: 'Maak verbinding met Porsche-servers om uw ritgegevens automatisch te synchroniseren.',
    connectToPorsche: 'Verbinden met Porsche',
    syncData: 'Ritgegevens synchroniseren',
    porscheLogout: 'Verbinding verbreken',

    // Backup & restore section
    backupRestore: 'Back-up & herstel',
    downloadBackup: 'Back-up downloaden',
    restoreBackup: 'Back-up herstellen',

    // Theme settings
    theme: 'Thema',
    themeAuto: 'Auto (Systeem)',
    themeLight: 'Licht',
    themeDark: 'Donker',

    // Privacy notice
    privacyNoticeTitle: 'Gegevens lokaal opgeslagen',
    privacyNoticeText: 'Geïmporteerde ritbestanden verlaten nooit je apparaat en er is geen tracking. Als je het tabblad van je auto gebruikt, lopen de gegevens van Porsche via de server van deze app. De server slaat ze niet op.'
  },

  // Confirm modal
  confirm: {
    clearDataTitle: 'Alle gegevens wissen?',
    clearDataMessage: 'Deze actie kan niet ongedaan worden gemaakt. Al je ritgegevens en instellingen worden permanent van dit apparaat verwijderd.',
    clearDataConfirm: 'Ja, gegevens wissen',
    backupRestored: 'Back-up succesvol hersteld!'
  },

  // Overview tab
  overview: {
    vsPrevious30: 'Verandering ten opzichte van de 30 dagen ervoor',
    toDate: 'tot {date}',
    last30Days: 'Laatste 30 dagen',
    totalTrips: 'Totaal ritten',
    totalDistance: 'Totale afstand',
    totalEnergy: 'Totale energie',
    avgConsumption: 'Gem. verbruik',
    totalChargeCycles: 'Laadcycli',
    tripsPerCharge: 'Ritten/Lading',
    shortTrips: 'Korte Ritten',
    avgPerMonth: 'Gem./Maand',
    distanceAndTrips: 'Afstand en Ritten',
    tripTypeDistribution: 'Verdeling per Rittype'
  },

  // Patterns tab
  patterns: {
    weekdayVsWeekend: 'Weekdag vs Weekend',
    avgTripDistanceByWeekday: 'Gemiddelde ritafstand per weekdag',
    distanceOverTime: 'Afstand in de tijd',
    tripsPerHour: 'Ritten per Uur',
    tripsAndDistance: 'Ritten en Afstand per Dag'
  },

  // Efficiency tab
  efficiency: {
    consumptionBySeason: 'Verbruik per seizoen',
    bestEfficiency: 'Beste Efficiëntie',
    worstEfficiency: 'Slechtste Efficiëntie',
    avgEfficiency: 'Gem. Efficiëntie',
    consumptionBySpeed: 'Verbruik per Snelheid',
    consumptionByTripType: 'Verbruik per Rittype',
    consumptionTrend: 'Verbruikstrend'
  },

  // Costs tab
  costs: {
    assumptions: 'Stroom: {price}/kWh van het net, laadrendement {efficiency}%. Benzine: {petrolPrice}, {petrolConsumption}.',
    offPeakExplanation: 'De schatting gebruikt uw tarief voor AC-laadsessies met beide meetwaarden, ook buitenshuis. Er wordt aangenomen dat vanaf de gemelde begintijd zonder onderbreking is geladen.',
    offPeakSessions: 'AC-laadsessies: {n}, sinds {date}',
    potentialSaving: 'Mogelijke besparing',
    allOffPeakCost: 'Alles in daluren',
    estimatedCost: 'Geschatte kosten',
    offPeakShare: 'Aandeel in daluren',
    offPeakEstimate: 'Schatting daltarief',
    electricCost: 'Elektrische kosten',
    petrolCost: 'Benzine-equivalent',
    savings: 'Totale besparing',
    savingsRate: 'Besparingspercentage',
    fiveYearSavings: '5-jaars besparing',
    monthlyCost: 'Maandelijkse Kosten',
    electricVsPetrol: 'Elektrisch vs Benzine',
    savingsOverTime: 'Besparing in de Tijd',
    petrolEquivalent: 'Benzine-equivalent'
  },

  // Environmental tab
  environmental: {
    assumptions: 'Stroom: {grid} g/kWh ({source}), laadrendement {efficiency}%. Benzine: {petrol} kg/L inclusief productie van de brandstof ({petrolSource}).',
    co2Electric: 'CO₂ Elektrisch',
    co2Petrol: 'CO₂ Benzine',
    co2Saved: 'CO₂ bespaard',
    co2SavedLabel: 'CO₂ Bespaard',
    treesEquivalent: 'Bomen-equivalent',
    reductionPercentage: 'Reductie',
    litersAvoided: 'Benzine vermeden',
    emissionsComparison: 'Maandelijkse Emissievergelijking',
    carbonFootprint: 'CO₂-voetafdruk',
    tonsCo2: 'ton CO₂',
    vsElectric: 'vs benzine',
    youProduced: 'Jouw Emissies',
    petrolWouldProduce: 'Benzine Zou Uitstoten',
    treesPerYear: 'bomen/jaar',
    electricGrid: 'elektriciteitsnet',
    ifPetrol: 'indien benzine'
  },

  // Battery tab
  battery: {
    chargeHistory: 'Laadgeschiedenis',
    chargeSummary: 'Overzicht van de laadsessie',
    chargeCurve: 'Laadvermogen in de tijd',
    chargePower: 'Laadvermogen',
    chargeLevel: 'Accuniveau',
    startLevel: 'Beginniveau',
    endLevel: 'Eindniveau',
    averagePower: 'Gemiddeld vermogen',
    peakPower: 'Piekvermogen',
    plugIn: 'Aangesloten',
    chargeStart: 'Laden gestart',
    chargeEnd: 'Laden beëindigd',
    plugOut: 'Losgekoppeld',
    chargeDuration: 'Laadtijd',
    noChargeChart: 'Voor deze sessie zijn geen gegevens over het vermogen of het accuniveau beschikbaar.',
    inferredSessions: 'Laadsessies zonder type, geteld als AC omdat hun vermogen hoogstens 22 kW was: {n}.',
    sessionEnergyNote: 'De energie per sessie is het gemiddelde vermogen × de netto laadtijd.',
    reportedEnergyNote: 'Tussen vierkante haken staat het door Porsche gemelde totaal.',
    reportedEnergyTip: 'Dit totaal komt uit de Porsche-API en kan onjuist zijn. Het kan hoger zijn dan mogelijk is met het gemelde vermogen en de gemelde laadtijd.',
    capacitiesDriven: 'gereden accucapaciteiten',
    estimated: 'geschat',
    since: 'sinds {date}',
    acSessions: 'AC-laadsessies',
    typicalSession: 'Typische AC-laadsessie',
    charging: 'Laden',
    rangeBySeason: 'Actieradius per seizoen',
    chooseModelForRange: 'Kies uw model om de actieradius te schatten',
    chooseModelForOfficial: 'Kies uw model om met de officiële waarden te vergelijken',
    realWorldRange: 'Werkelijk Bereik',
    energyPerTrip: 'Energie per rit',
    distancePerCharge: 'Afstand per lading',
    batteryPerTrip: 'Batterij per rit',
    consumptionVsOfficial: 'vs Officieel',
    chargesPerWeek: 'Laadsessies per week',
    energyPerCharge: 'Energie/Laadsessie',
    chargingLosses: 'Laadverliezen',
    fullCycles: 'Volledige cycli',
    winterRange: 'Winterbereik',
    summerRange: 'Zomerbereik',
    socUsedPerCycle: 'SOC Gebruikt/Cyclus',
    vsOfficialRange: 'vs Officieel',
  },

  // Insights tab
  insights: {
    shortTripsHow: 'Vergelijkt ritten korter dan {short} met ritten van {short} of meer. Het verbruik van elke groep is de totale energie gedeeld door de totale afstand. Elke groep heeft 5 ritten en {min} met verbruik nodig. Verschijnt bij 10% verschil of meer.',
    winterRangeHow: 'Actieradius = bruikbare accu ÷ verbruik van het seizoen. Zomer is juni tot augustus, winter december tot februari, ten zuiden van de evenaar andersom. Elk seizoen heeft 5 ritten en {min} met verbruik nodig. Verschijnt als de winter minstens 10% lager ligt.',
    trendHow: 'Het verbruik van de 90 dagen tot de laatste rit tegenover de 90 dagen ervoor, elk als energie ÷ afstand. Vraagt 180 opgeslagen dagen en {min} met verbruik in elke periode. Verschijnt bij 5% verandering of meer.',
    weekendHow: 'De gemiddelde ritafstand op zaterdag en zondag tegenover maandag tot vrijdag. Vraagt 5 ritten aan elke kant. Verschijnt als de ene kant minstens 1,5 keer de andere is.',
    longTripsHow: 'Energie ÷ afstand van alle ritten van {long} of meer met verbruik. Vraagt 3 zulke ritten. De actieradius deelt de bruikbare accu door dat verbruik.',
    sweetSpotHow: 'Verdeelt de ritten naar gemiddelde snelheid en neemt de groep met het laagste verbruik. Een groep heeft 5 ritten en {min} met verbruik nodig. Verschijnt als die onder uw totale gemiddelde ligt.',
    dailyCommuterHow: 'Het aandeel ritten met bekende tijd dat eindigt tussen 7:00 en 9:00 of tussen 17:00 en 20:00. Verschijnt boven 30%.',
    chargingSessionsHow: 'Uit de AC-laadsessies van uw Porsche-account, en sessies zonder type van hoogstens 22 kW. De typische sessie is de mediaan van de energie. Daltarief: elke sessie laadt naar aanname met gelijk vermogen vanaf het begin, zo lang als de netto laadtijd; de kWh binnen uw venster tellen als dal. Vraagt 3 sessies.',
    drivingProfileHow: 'Uit uw gemiddelde ritafstand: onder {urban} {urbanName}, onder {mixed} {mixedName}, anders {highwayName}.',
    consumptionVsOfficialHow: 'Uw gemiddelde verbruik (energie ÷ afstand van de ritten met verbruik) tegenover het officiële {label}-verbruik van uw model.',
    predictionsHow: 'Opgeslagen dagen lopen van de eerste tot de laatste rit, zonder gaten van meer dan 30 dagen. Een jaar = uw totalen ÷ opgeslagen dagen × 365. De energie gebruikt uw gemiddelde verbruik, de netstroom telt de laadverliezen erbij, kosten en besparing gebruiken uw prijzen. De komende 30 dagen komen uit de laatste 90 dagen.',
    shortHistoryNote: 'Opgeslagen dagen: {days}. Met minder dan 30 dagen zijn de prognoses minder betrouwbaar.',
    coverageNote: 'Gemiddeld verbruik uit {pct} van uw opgeslagen afstand.',
    fiveYearNote: 'Als prijzen en rijgedrag gelijk blijven',
    next30Days: 'Komende 30 dagen',
    gridElectricity: 'Stroom van het net',
    drivingEnergy: 'Rij-energie',
    projectedAnnualElectricCost: 'Stroomkosten per jaar',
    adviceRoofBox: 'Haal dakkoffer en dragers eraf als u ze niet gebruikt.',
    adviceTyres: 'Houd de bandenspanning op de waarde van de sticker in de deur.',
    adviceSeatHeating: 'Gebruik bij kou stoel- en stuurverwarming.',
    advicePrecondition: 'Klimatiseer voor terwijl de auto aan de lader zit.',
    advice80: 'Laad dagelijks tot 80% en tot 100% voor lange ritten.',
    generalAdviceNote: 'Algemeen advies, niet gebaseerd op uw gegevens.',
    generalAdvice: 'Algemeen advies',
    tipChargingTimer: 'Stel een laadtimer in voor de daluren.',
    tipSeatHeating: 'Gebruik stoel- en stuurverwarming voor de interieurverwarming.',
    tipPrecondition: 'Klimatiseer de auto voor terwijl hij aan de lader zit.',
    tipCombineShortTrips: 'Combineer korte ritten tot één rit.',
    offPeakShareDesc: 'Ongeveer {share} van uw AC-laden was in daluren. Alles in daluren had ongeveer {saving} bespaard.',
    chargingSessionsDesc: 'Een typische AC-laadsessie voegt {energy} toe.',
    chargingSessions: 'AC-laden',
    longTripsRangeDesc: 'Ritten langer dan {dist} verbruiken gemiddeld {cons}, een geschatte actieradius van {range}.',
    longTripsDesc: 'Ritten langer dan {dist} verbruiken gemiddeld {cons}.',
    longTrips: 'Lange ritten',
    weekendShorter: 'Ritten door de week zijn {x} keer zo lang als weekendritten ({weekday} tegen {weekend}).',
    weekendLonger: 'Weekendritten zijn {x} keer zo lang als ritten door de week ({weekend} tegen {weekday}).',
    weekendTrips: 'Ritten in het weekend',
    trendRose: 'Het verbruik steeg {pct} in de 90 dagen tot {date}, vergeleken met de 90 dagen ervoor.',
    trendFell: 'Het verbruik daalde {pct} in de 90 dagen tot {date}, vergeleken met de 90 dagen ervoor.',
    trend: 'Verbruikstrend',
    winterRangeDesc: 'Uw geschatte actieradius daalt van {summer} in de zomer naar {winter} in de winter.',
    winterRange: 'Actieradius in de winter',
    shortTripsLess: 'Ritten korter dan {dist} gebruiken {pct} minder energie per {unit} ({a} tegen {b}).',
    shortTripsMore: 'Ritten korter dan {dist} gebruiken {pct} meer energie per {unit} ({a} tegen {b}).',
    shortTrips: 'Korte ritten',
    consumptionVsOfficial: 'Uw verbruik ten opzichte van {label}: {pct}',
    sweetSpot: 'Jouw efficiëntie-optimum',
    sweetSpotDesc: 'Ritten met een gemiddelde snelheid van {speed} zijn het zuinigst: {cons}.',
    predictions: 'Prognoses en Voorspellingen',
    notEnoughData: 'Te weinig gegevens voor prognoses. Voeg meer ritten toe (minstens 30 dagen).',
    projectedAnnualDistance: 'Jaarlijkse Afstand',
    projectedAnnualTrips: 'Jaarlijkse Ritten',
    projectedAnnualCost: 'Jaarlijkse Besparing',
    dailyCommuter: 'Dagelijkse Forens',
    dailyCommuterDesc: '{pct} van uw ritten met bekende tijd eindigt tussen 7:00 en 9:00 of tussen 17:00 en 20:00.',
    vsPetrol: 'vs benzine',
  },

  // Time view selector
  timeView: {
    day: 'Dag',
    week: 'Week',
    month: 'Maand'
  },

  // Days of week
  days: {
    mon: 'Ma',
    tue: 'Di',
    wed: 'Wo',
    thu: 'Do',
    fri: 'Vr',
    sat: 'Za',
    sun: 'Zo',
    monday: 'Maandag',
    tuesday: 'Dinsdag',
    wednesday: 'Woensdag',
    thursday: 'Donderdag',
    friday: 'Vrijdag',
    saturday: 'Zaterdag',
    sunday: 'Zondag'
  },

  // Months
  months: {
    jan: 'Jan',
    feb: 'Feb',
    mar: 'Mrt',
    apr: 'Apr',
    may: 'Mei',
    jun: 'Jun',
    jul: 'Jul',
    aug: 'Aug',
    sep: 'Sep',
    oct: 'Okt',
    nov: 'Nov',
    dec: 'Dec'
  },

  // Seasons
  seasons: {
    spring: 'Lente',
    summer: 'Zomer',
    autumn: 'Herfst',
    winter: 'Winter'
  },

  // Footer
  footer: {
    tagline: 'Porsche EV Trips Insights • Lokaal • Privacy • Ritbestanden blijven op je apparaat',
    developedBy: 'Ontwikkeld door'
  },

  // Unit systems
  unitSystems: {
    metric: 'Metrisch (km, L)',
    imperial_uk: 'Imperial UK (mi, mpg)',
    imperial_us: 'Imperial US (mi, mpg)'
  },

  // Chart labels
  charts: {
    distance: 'Afstand',
    trips: 'Ritten',
    consumption: 'Verbruik',
    savings: 'Besparing',
    average: 'Gemiddelde',
    total: 'Totaal',
    best: 'Beste',
    worst: 'Slechtste'
  },

  // Trip types
  tripTypes: {
    micro: 'Micro',
    short: 'Kort',
    medium: 'Gemiddeld',
    long: 'Lang',
    veryLong: 'Zeer Lang'
  },

  // Driving profiles
  drivingProfiles: {
    urbanCommuter: 'Stedelijke Forens',
    mixedUse: 'Gemengd Gebruik',
    highwayCruiser: 'Snelwegrijder',
    weekendDriver: 'Weekendrijder',
    efficientDriver: 'Efficiënte Rijder'
  },

  // My Car tab
  myCar: {
    noDataTitle: 'Geen voertuig verbonden',
    noDataDesc: 'Maak verbinding met Porsche Connect om uw voertuiginformatie te bekijken.',
    connectButton: 'Verbinden met Porsche',
    selectVehicle: 'Selecteer voertuig',
    vehiclePhotos: 'Voertuigfoto\'s',
    lastKnownLocation: 'Laatst bekende locatie',
    locationUnavailable: 'Locatiegegevens niet beschikbaar',
    openInMaps: 'Openen in Kaarten',
    heading: 'Richting',
    batteryLevel: 'Batterijniveau',
    estimatedRange: 'Geschat bereik',
    totalMileage: 'Totale kilometerstand',
    electricRange: 'Elektrisch bereik',
    vehicleDetails: 'Voertuigdetails',
    model: 'Model',
    year: 'Jaar',
    generation: 'Generatie',
    steering: 'Stuur',
    leftHandDrive: 'Linksgestuurd',
    rightHandDrive: 'Rechtsgestuurd',
    locked: 'Vergrendeld',
    unlocked: 'Ontgrendeld',
    lastUpdated: 'Laatst bijgewerkt',
    frontView: 'Vooraanzicht',
    sideView: 'Zijaanzicht',
    rearView: 'Achteraanzicht',
    topView: 'Bovenaanzicht',
    tirePressure: 'Bandenspanning',
    tireFL: 'VL',
    tireFR: 'VR',
    tireRL: 'AL',
    tireRR: 'AR',
    charging: 'Laden',
    chargingStatus: 'Aan het laden',
    notCharging: 'Niet aan het laden',
    chargeTo: 'Tot',
    doneAt: 'Klaar om {time}'
  }
};
