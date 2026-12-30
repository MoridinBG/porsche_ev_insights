// Italian translations
export const it = {
  // Language metadata
  _meta: {
    name: 'Italian',
    nativeName: 'Italiano',
    code: 'it'
  },

  // Common
  common: {
    sampleTariff: 'L’esempio usa una tariffa fuori picco di esempio.',
    tripsWithoutConsumption: 'Viaggi senza dati di consumo: {n}. Sono esclusi da energia, costi e CO₂.',
    settings: 'Impostazioni',
    cancel: 'Annulla',
    close: 'Chiudi',
    yes: 'Sì',
    no: 'No',
    error: 'Errore',
    success: 'Successo',
    loading: 'Caricamento...',
    required: 'Obbligatorio',
    optional: 'Opzionale',
    trips: 'viaggi',
    trip: 'viaggio'
  },

  // Header
  header: {
    title: 'Porsche EV Insights',
    subtitle: 'Analisi Viaggi EV',
    localFirst: 'LOCALE',
    privacyFirst: 'PRIVACY',
    help: 'AIUTO'
  },

  // Navigation tabs
  tabs: {
    overview: 'Panoramica',
    patterns: 'Tendenze',
    efficiency: 'Efficienza',
    costs: 'Costi',
    environmental: 'Ambiente',
    battery: 'Batteria',
    insights: 'Analisi',
    myCar: 'La Mia Auto'
  },

  // Welcome screen
  welcome: {
    title: 'Benvenuto in Porsche EV Insights',
    description: 'Carica i tuoi export CSV di Porsche Connect per analizzare le tue abitudini di guida.',
    uploadButton: 'Carica i tuoi dati',
    sampleButton: 'Prova dati di esempio',
    privacyTitle: 'Privacy protetta',
    privacyText: 'I tuoi file di viaggio vengono elaborati localmente nel tuo browser.'
  },

  // Upload modal
  upload: {
    title: 'Carica dati EV',
    mergeTitle: 'Aggiungi altri dati',
    audiZip: 'Audi e-tron GT ZIP',
    audiZipAlt: '(esportazione myAudi)',
    audiZipDesc: 'Carica il file ZIP ExportTrips dall\'app myAudi',
    audiNoDataFile: 'Nessun dato di viaggio trovato nel ZIP. Atteso "Short-term memory.csv" o "Long-term memory.csv".',
    audiParseError: 'Impossibile elaborare i dati di viaggio Audi. Verifica il formato del file.',
    orPorsche: 'o CSV Porsche',
    sinceStart: 'Dall\'inizio',
    sinceStartDesc: 'Viaggi individuali',
    sinceCharge: 'Dalla ricarica',
    sinceChargeDesc: 'Cicli di ricarica',
    processButton: 'Elabora dati',
    mergeButton: 'Unisci dati',
    tripsCount: '{count} viaggi',
    cyclesCount: '{count} cicli',
    modeReplace: 'Sostituisci',
    modeMerge: 'Unisci',
    mergeDesc: 'Aggiungi nuovi viaggi ai dati esistenti (i duplicati verranno ignorati)',
    mergeComplete: 'Dati uniti con successo',
    mergeStats: 'Aggiunti {new} nuovi viaggi ({duplicates} duplicati ignorati). Totale: {total} viaggi.'
  },

  // Porsche Connect
  porscheConnect: {
    title: 'Porsche Connect',
    subtitle: 'Dati in tempo reale dal tuo veicolo',
    checking: 'Verifica connessione...',
    loginDescription: 'Accedi con il tuo Porsche ID per sincronizzare i dati di viaggio direttamente dal tuo veicolo.',
    email: 'Porsche ID (Email)',
    password: 'Password',
    login: 'Accedi',
    loggingIn: 'Accesso in corso...',
    privacyNote: 'Le tue credenziali passano attraverso il server di questa app verso Porsche. L\'app non le memorizza.',
    errorTitle: 'Errore di connessione',
    serverUnavailable: 'Il server proxy Porsche Connect non è in esecuzione. Avvialo per abilitare la sincronizzazione dei dati in tempo reale.',
    serverInstructions: 'Esegui "cd server && npm install && npm start" nel terminale, poi riprova.',
    syncComplete: 'Sincronizzazione completata',
    syncMergeStats: 'Aggiunti {new} nuovi viaggi ({duplicates} duplicati saltati). Totale: {total} viaggi.',
    captchaDescription: 'Porsche richiede la verifica. Inserisci il testo mostrato nell\'immagine.',
    captchaLabel: 'Codice di verifica',
    captchaPlaceholder: 'Inserisci il testo mostrato sopra',
    verifyCaptcha: 'Verifica',
    verifying: 'Verifica in corso...',
    syncing: 'Sincronizzazione dati di viaggio...',
    newDataSynced: 'Nuovi viaggi sincronizzati!'
  },

  // Settings page
  settings: {
    gridSource: 'Fonte: Ember, media annua 2025',
    gridCo2: 'CO₂ della rete (g/kWh)',
    customCountry: 'Personalizzato',
    country: 'Rete elettrica',
    environment: 'Ambiente',
    offPeakPrice: 'Prezzo fuori picco',
    offPeakEnd: 'Fine',
    offPeakStart: 'Inizio',
    offPeakTariff: 'Tariffa fuori picco',
    chargingEfficiency: 'Efficienza di ricarica (%)',
    batteryPlaceholder: 'kWh utili',
    title: 'Impostazioni',

    // Language & Units section
    languageAndUnits: 'Lingua e unità',
    languageLabel: 'Lingua di visualizzazione',
    unitSystem: 'Sistema di unità',
    currency: 'Valuta',
    fuelConsumption: 'Consumo carburante',
    electricConsumption: 'Consumo elettrico',
    distanceUnit: 'Distanza',
    speedUnit: 'Velocità',
    pressureUnit: 'Pressione pneumatici',

    // Cost settings section
    costSettings: 'Impostazioni costi',
    electricityPrice: 'Elettricità',
    petrolPrice: 'Benzina',
    petrolConsumption: 'Consumo benzina',

    // Vehicle settings section
    vehicleSettings: 'Impostazioni veicolo',
    vehicleModel: 'Modello Porsche EV',
    selectVehicle: 'Seleziona il tuo veicolo...',
    grossBattery: 'Batteria Lorda',
    usableBatterySpec: 'Batteria Utile',
    wltpRange: 'Autonomia WLTP',
    wltpConsumption: 'Consumo WLTP',
    epaRange: 'Autonomia EPA',
    epaMpge: 'Efficienza EPA',
    batteryCapacity: 'Capacità batteria utile (kWh)',
    batteryCapacityHelp: 'Compilato automaticamente selezionando un veicolo. Puoi modificarlo manualmente.',

    // Vehicle notes
    vehicleNotesTitle: 'Note sulle specifiche',
    noteWltp: 'I valori di autonomia sono basati sui dati ufficiali del ciclo combinato WLTP',
    noteEpa: 'Autonomia ed efficienza basate sui dati ufficiali del ciclo di test EPA statunitense',
    noteMpge: 'Miglia per gallone equivalente (33,7 kWh = 1 gallone di benzina)',
    notePb: 'PB = Performance Battery (piccola)',
    notePbPlus: 'PB+ = Performance Battery Plus (grande)',
    noteJ11: 'Modelli 2020-2024 (prima generazione)',
    noteJ12: 'Modelli 2025+ (aggiornamento con ~35% di autonomia in più)',

    // Data management section
    dataManagement: 'Gestione dati',
    uploadCsvFiles: 'Carica file CSV',
    clearAllData: 'Cancella tutti i dati',

    // Porsche Connect section
    porscheConnect: 'Porsche Connect',
    porscheConnected: 'Connesso a Porsche',
    porscheConnectDesc: 'Connettiti ai server Porsche per sincronizzare automaticamente i tuoi dati di viaggio.',
    connectToPorsche: 'Connetti a Porsche',
    syncData: 'Sincronizza dati di viaggio',
    porscheLogout: 'Disconnetti',

    // Backup & restore section
    backupRestore: 'Backup e ripristino',
    downloadBackup: 'Scarica backup',
    restoreBackup: 'Ripristina backup',

    // Theme settings
    theme: 'Tema',
    themeAuto: 'Auto (Sistema)',
    themeLight: 'Chiaro',
    themeDark: 'Scuro',

    // Privacy notice
    privacyNoticeTitle: 'Dati memorizzati localmente',
    privacyNoticeText: 'I file di viaggio importati non lasciano mai il tuo dispositivo e non c\'è alcun tracciamento. Se usi la scheda della tua auto, i dati di Porsche passano attraverso il server di questa app. Il server non li memorizza.'
  },

  // Confirm modal
  confirm: {
    clearDataTitle: 'Cancellare tutti i dati?',
    clearDataMessage: 'Questa azione non può essere annullata. Tutti i tuoi dati di viaggio e impostazioni verranno rimossi permanentemente da questo dispositivo.',
    clearDataConfirm: 'Sì, cancella dati',
    backupRestored: 'Backup ripristinato con successo!'
  },

  // Overview tab
  overview: {
    vsPrevious30: 'Variazione rispetto ai 30 giorni precedenti',
    toDate: 'fino al {date}',
    last30Days: 'Ultimi 30 giorni',
    totalTrips: 'Viaggi totali',
    totalDistance: 'Distanza totale',
    totalEnergy: 'Energia totale',
    avgConsumption: 'Consumo medio',
    totalChargeCycles: 'Cicli di ricarica',
    tripsPerCharge: 'Viaggi/Ricarica',
    shortTrips: 'Viaggi Brevi',
    avgPerMonth: 'Media/Mese',
    distanceAndTrips: 'Distanza e Viaggi',
    tripTypeDistribution: 'Distribuzione per Tipo di Viaggio'
  },

  // Patterns tab
  patterns: {
    weekdayVsWeekend: 'Feriale vs Weekend',
    avgTripDistanceByWeekday: 'Distanza media per viaggio per giorno della settimana',
    distanceOverTime: 'Distanza nel tempo',
    tripsPerHour: 'Viaggi per Ora',
    tripsAndDistance: 'Viaggi e Distanza per Giorno'
  },

  // Efficiency tab
  efficiency: {
    consumptionBySeason: 'Consumo per stagione',
    bestEfficiency: 'Migliore Efficienza',
    worstEfficiency: 'Peggiore Efficienza',
    avgEfficiency: 'Efficienza Media',
    consumptionBySpeed: 'Consumo per Velocità',
    consumptionByTripType: 'Consumo per Tipo di Viaggio',
    consumptionTrend: 'Tendenza di Consumo'
  },

  // Costs tab
  costs: {
    assumptions: 'Elettricità: {price}/kWh dalla rete, efficienza di ricarica {efficiency}%. Benzina: {petrolPrice}, {petrolConsumption}.',
    offPeakExplanation: 'La stima applica la sua tariffa alle ricariche AC con entrambi i dati, anche fuori casa. Si presume che la ricarica sia avvenuta senza pause dall’ora di inizio indicata.',
    offPeakSessions: 'Ricariche AC: {n}, dal {date}',
    potentialSaving: 'Risparmio possibile',
    allOffPeakCost: 'Tutto fuori picco',
    estimatedCost: 'Costo stimato',
    offPeakShare: 'Quota fuori picco',
    offPeakEstimate: 'Stima fuori picco',
    electricCost: 'Costo elettrico',
    petrolCost: 'Equivalente benzina',
    savings: 'Risparmio totale',
    savingsRate: 'Tasso di risparmio',
    fiveYearSavings: 'Risparmio in 5 anni',
    monthlyCost: 'Costo Mensile',
    electricVsPetrol: 'Elettrico vs Benzina',
    savingsOverTime: 'Risparmio nel Tempo',
    petrolEquivalent: 'Equivalente Benzina'
  },

  // Environmental tab
  environmental: {
    assumptions: 'Elettricità: {grid} g/kWh ({source}), efficienza di ricarica {efficiency}%. Benzina: {petrol} kg/L inclusa la produzione del carburante ({petrolSource}).',
    co2Electric: 'CO₂ Elettrico',
    co2Petrol: 'CO₂ Benzina',
    co2Saved: 'CO₂ risparmiato',
    co2SavedLabel: 'CO₂ Risparmiato',
    treesEquivalent: 'Equivalente alberi',
    reductionPercentage: 'Riduzione',
    litersAvoided: 'Benzina evitata',
    emissionsComparison: 'Confronto Emissioni Mensili',
    carbonFootprint: 'Impronta di Carbonio',
    tonsCo2: 'ton CO₂',
    vsElectric: 'vs benzina',
    youProduced: 'Le Tue Emissioni',
    petrolWouldProduce: 'Benzina Emetterebbe',
    treesPerYear: 'alberi/anno',
    electricGrid: 'rete elettrica',
    ifPetrol: 'se benzina'
  },

  // Battery tab
  battery: {
    chargeHistory: 'Cronologia delle ricariche',
    chargeSummary: 'Riepilogo della sessione',
    chargeCurve: 'Potenza di ricarica nel tempo',
    chargePower: 'Potenza di ricarica',
    chargeLevel: 'Livello batteria',
    startLevel: 'Livello iniziale',
    endLevel: 'Livello finale',
    averagePower: 'Potenza media',
    peakPower: 'Potenza di picco',
    plugIn: 'Collegamento',
    chargeStart: 'Inizio ricarica',
    chargeEnd: 'Fine ricarica',
    plugOut: 'Scollegamento',
    chargeDuration: 'Tempo di ricarica',
    noChargeChart: 'Nessun dato sulla potenza o sul livello della batteria per questa sessione.',
    inferredSessions: 'Ricariche senza tipo, contate come AC perché la loro potenza era al massimo 22 kW: {n}.',
    sessionEnergyNote: 'L’energia di ogni sessione si calcola moltiplicando la potenza media per il tempo effettivo di ricarica.',
    reportedEnergyNote: 'Tra parentesi quadre è indicato il totale riportato da Porsche.',
    reportedEnergyTip: 'Questo totale proviene dall’API di Porsche e potrebbe essere errato. Può superare quanto consentito dalla potenza e dal tempo di ricarica riportati.',
    capacitiesDriven: 'capacità della batteria percorse',
    estimated: 'stimato',
    since: 'dal {date}',
    acSessions: 'Ricariche AC',
    typicalSession: 'Ricarica AC tipica',
    charging: 'Ricarica',
    rangeBySeason: 'Autonomia per stagione',
    chooseModelForRange: 'Scelga il suo modello per stimare l’autonomia',
    chooseModelForOfficial: 'Scelga il suo modello per il confronto con i valori ufficiali',
    realWorldRange: 'Autonomia Reale',
    energyPerTrip: 'Energia per viaggio',
    distancePerCharge: 'Distanza per ricarica',
    batteryPerTrip: 'Batteria per viaggio',
    consumptionVsOfficial: 'vs Ufficiale',
    chargesPerWeek: 'Ricariche per settimana',
    energyPerCharge: 'Energia/Ricarica',
    chargingLosses: 'Perdite di ricarica',
    fullCycles: 'Cicli completi',
    winterRange: 'Autonomia Invernale',
    summerRange: 'Autonomia Estiva',
    socUsedPerCycle: 'SOC Usato/Ciclo',
    vsOfficialRange: 'vs Ufficiale',
  },

  // Insights tab
  insights: {
    shortTripsHow: 'Confronta i viaggi sotto {short} con quelli da {short} in su. Il consumo di ogni gruppo è la sua energia totale divisa per la sua distanza totale. Ogni gruppo richiede 5 viaggi e {min} con consumo. Compare con una differenza del 10% o più.',
    winterRangeHow: 'Autonomia = batteria utile ÷ consumo della stagione. L’estate va da giugno ad agosto, l’inverno da dicembre a febbraio, al contrario a sud dell’equatore. Ogni stagione richiede 5 viaggi e {min} con consumo. Compare se l’inverno è almeno del 10% più basso.',
    trendHow: 'Il consumo dei 90 giorni fino all’ultimo viaggio rispetto ai 90 giorni precedenti, ciascuno come energia ÷ distanza. Richiede 180 giorni registrati e {min} con consumo in ogni periodo. Compare con una variazione del 5% o più.',
    weekendHow: 'La distanza media per viaggio di sabato e domenica rispetto a lunedì–venerdì. Richiede 5 viaggi per parte. Compare se una parte è almeno 1,5 volte l’altra.',
    longTripsHow: 'Energia ÷ distanza di tutti i viaggi da {long} in su con consumo. Richiede 3 viaggi di questo tipo. L’autonomia divide la batteria utile per questo consumo.',
    sweetSpotHow: 'Raggruppa i viaggi per velocità media e prende il gruppo con il consumo più basso. Un gruppo richiede 5 viaggi e {min} con consumo. Compare se è sotto la sua media generale.',
    dailyCommuterHow: 'La quota dei viaggi con orario noto che terminano tra le 7:00 e le 9:00 o tra le 17:00 e le 20:00. Compare sopra il 30%.',
    chargingSessionsHow: 'Dalle ricariche AC del suo account Porsche e dalle ricariche senza tipo fino a 22 kW. La ricarica tipica è la mediana dell’energia. Fuori picco: ogni ricarica è considerata a potenza costante dal suo inizio per il suo tempo netto; i suoi kWh nella fascia contano come fuori picco. Richiede 3 ricariche.',
    drivingProfileHow: 'Dalla sua distanza media per viaggio: sotto {urban} {urbanName}, sotto {mixed} {mixedName}, altrimenti {highwayName}.',
    consumptionVsOfficialHow: 'Il suo consumo medio (energia ÷ distanza dei viaggi con consumo) rispetto al consumo ufficiale {label} del suo modello.',
    predictionsHow: 'I giorni registrati vanno dal primo all’ultimo viaggio, senza i vuoti di oltre 30 giorni. Un anno = i suoi totali ÷ giorni registrati × 365. L’energia usa il suo consumo medio, l’elettricità dalla rete aggiunge le perdite di ricarica, costi e risparmi usano i suoi prezzi. I prossimi 30 giorni derivano dagli ultimi 90.',
    shortHistoryNote: 'Giorni registrati: {days}. Con meno di 30 giorni le proiezioni sono meno affidabili.',
    coverageNote: 'Consumo medio dal {pct} della distanza registrata.',
    fiveYearNote: 'Se prezzi e guida restano uguali',
    next30Days: 'Prossimi 30 giorni',
    gridElectricity: 'Elettricità dalla rete',
    drivingEnergy: 'Energia di guida',
    projectedAnnualElectricCost: 'Costo annuo dell’elettricità',
    adviceRoofBox: 'Tolga box e barre da tetto quando non servono.',
    adviceTyres: 'Mantenga la pressione degli pneumatici al valore indicato sull’etichetta della portiera.',
    adviceSeatHeating: 'Con il freddo usi il riscaldamento di sedili e volante.',
    advicePrecondition: 'Precondizioni mentre l’auto è collegata.',
    advice80: 'Ricarichi all’80% nell’uso quotidiano e al 100% prima dei viaggi lunghi.',
    generalAdviceNote: 'Consigli generali, non basati sui suoi dati.',
    generalAdvice: 'Consigli generali',
    tipChargingTimer: 'Programmi la ricarica nella fascia fuori picco.',
    tipSeatHeating: 'Usi il riscaldamento di sedili e volante prima di quello dell’abitacolo.',
    tipPrecondition: 'Precondizioni l’auto mentre è collegata.',
    tipCombineShortTrips: 'Unisca i viaggi brevi in uno solo.',
    offPeakShareDesc: 'Circa il {share} della sua ricarica AC era fuori picco. Tutto fuori picco avrebbe fatto risparmiare circa {saving}.',
    chargingSessionsDesc: 'Una ricarica AC tipica aggiunge {energy}.',
    chargingSessions: 'Ricarica AC',
    longTripsRangeDesc: 'I viaggi oltre {dist} consumano in media {cons}, un’autonomia stimata di {range}.',
    longTripsDesc: 'I viaggi oltre {dist} consumano in media {cons}.',
    longTrips: 'Viaggi lunghi',
    weekendShorter: 'I viaggi feriali sono {x} volte più lunghi di quelli del fine settimana ({weekday} contro {weekend}).',
    weekendLonger: 'I viaggi del fine settimana sono {x} volte più lunghi di quelli feriali ({weekend} contro {weekday}).',
    weekendTrips: 'Viaggi nel fine settimana',
    trendRose: 'Il consumo è salito del {pct} nei 90 giorni fino al {date}, rispetto ai 90 giorni precedenti.',
    trendFell: 'Il consumo è sceso del {pct} nei 90 giorni fino al {date}, rispetto ai 90 giorni precedenti.',
    trend: 'Andamento dei consumi',
    winterRangeDesc: 'La sua autonomia stimata scende da {summer} in estate a {winter} in inverno.',
    winterRange: 'Autonomia invernale',
    shortTripsLess: 'I viaggi sotto {dist} usano il {pct} di energia in meno per {unit} ({a} contro {b}).',
    shortTripsMore: 'I viaggi sotto {dist} usano il {pct} di energia in più per {unit} ({a} contro {b}).',
    shortTrips: 'Viaggi brevi',
    consumptionVsOfficial: 'Il suo consumo rispetto a {label}: {pct}',
    sweetSpot: 'Il tuo punto ottimale di efficienza',
    sweetSpotDesc: 'I viaggi con una velocità media di {speed} sono i più efficienti: {cons}.',
    predictions: 'Proiezioni e Previsioni',
    notEnoughData: 'Dati insufficienti per le proiezioni. Aggiunga altri viaggi (almeno 30 giorni).',
    projectedAnnualDistance: 'Distanza Annuale',
    projectedAnnualTrips: 'Viaggi Annuali',
    projectedAnnualCost: 'Risparmio Annuale',
    dailyCommuter: 'Pendolare Quotidiano',
    dailyCommuterDesc: 'Il {pct} dei suoi viaggi con orario noto termina tra le 7:00 e le 9:00 o tra le 17:00 e le 20:00.',
    vsPetrol: 'vs benzina',
  },

  // Time view selector
  timeView: {
    day: 'Giorno',
    week: 'Settimana',
    month: 'Mese'
  },

  // Days of week
  days: {
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mer',
    thu: 'Gio',
    fri: 'Ven',
    sat: 'Sab',
    sun: 'Dom',
    monday: 'Lunedì',
    tuesday: 'Martedì',
    wednesday: 'Mercoledì',
    thursday: 'Giovedì',
    friday: 'Venerdì',
    saturday: 'Sabato',
    sunday: 'Domenica'
  },

  // Months
  months: {
    jan: 'Gen',
    feb: 'Feb',
    mar: 'Mar',
    apr: 'Apr',
    may: 'Mag',
    jun: 'Giu',
    jul: 'Lug',
    aug: 'Ago',
    sep: 'Set',
    oct: 'Ott',
    nov: 'Nov',
    dec: 'Dic'
  },

  // Seasons
  seasons: {
    spring: 'Primavera',
    summer: 'Estate',
    autumn: 'Autunno',
    winter: 'Inverno'
  },

  // Footer
  footer: {
    tagline: 'Porsche EV Trips Insights • Locale • Privacy • I file di viaggio restano sul tuo dispositivo',
    developedBy: 'Sviluppato da'
  },

  // Unit systems
  unitSystems: {
    metric: 'Metrico (km, L)',
    imperial_uk: 'Imperial UK (mi, mpg)',
    imperial_us: 'Imperial US (mi, mpg)'
  },

  // Chart labels
  charts: {
    distance: 'Distanza',
    trips: 'Viaggi',
    consumption: 'Consumo',
    savings: 'Risparmio',
    average: 'Media',
    total: 'Totale',
    best: 'Migliore',
    worst: 'Peggiore'
  },

  // Trip types
  tripTypes: {
    micro: 'Micro',
    short: 'Breve',
    medium: 'Medio',
    long: 'Lungo',
    veryLong: 'Molto Lungo'
  },

  // Driving profiles
  drivingProfiles: {
    urbanCommuter: 'Pendolare Urbano',
    mixedUse: 'Uso Misto',
    highwayCruiser: 'Viaggiatore Autostradale',
    weekendDriver: 'Guidatore del Weekend',
    efficientDriver: 'Guidatore Efficiente'
  },

  // My Car tab
  myCar: {
    noDataTitle: 'Nessun veicolo connesso',
    noDataDesc: 'Connettiti a Porsche Connect per visualizzare le informazioni del tuo veicolo.',
    connectButton: 'Connetti a Porsche',
    selectVehicle: 'Seleziona veicolo',
    vehiclePhotos: 'Foto del veicolo',
    lastKnownLocation: 'Ultima posizione nota',
    locationUnavailable: 'Dati di posizione non disponibili',
    openInMaps: 'Apri in Mappe',
    heading: 'Direzione',
    batteryLevel: 'Livello batteria',
    estimatedRange: 'Autonomia stimata',
    totalMileage: 'Chilometraggio totale',
    electricRange: 'Autonomia elettrica',
    vehicleDetails: 'Dettagli del veicolo',
    model: 'Modello',
    year: 'Anno',
    generation: 'Generazione',
    steering: 'Sterzo',
    leftHandDrive: 'Guida a sinistra',
    rightHandDrive: 'Guida a destra',
    locked: 'Bloccato',
    unlocked: 'Sbloccato',
    lastUpdated: 'Ultimo aggiornamento',
    frontView: 'Vista frontale',
    sideView: 'Vista laterale',
    rearView: 'Vista posteriore',
    topView: 'Vista dall\'alto',
    tirePressure: 'Pressione Pneumatici',
    tireFL: 'AS',
    tireFR: 'AD',
    tireRL: 'PS',
    tireRR: 'PD',
    charging: 'Ricarica',
    chargingStatus: 'In carica',
    notCharging: 'Non in carica',
    chargeTo: 'A',
    doneAt: 'Completato alle {time}'
  }
};
