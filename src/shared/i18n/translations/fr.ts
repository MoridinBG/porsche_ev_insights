// French translations
export const fr = {
  // Language metadata
  _meta: {
    name: 'French',
    nativeName: 'Français',
    code: 'fr'
  },

  // Common
  common: {
    sampleTariff: 'L’exemple utilise un tarif heures creuses fictif.',
    tripsWithoutConsumption: 'Trajets sans données de consommation : {n}. Ils sont exclus de l’énergie, du coût et du CO₂.',
    settings: 'Paramètres',
    cancel: 'Annuler',
    close: 'Fermer',
    yes: 'Oui',
    no: 'Non',
    error: 'Erreur',
    success: 'Succès',
    loading: 'Chargement...',
    required: 'Requis',
    optional: 'Optionnel',
    trips: 'trajets',
    trip: 'trajet'
  },

  // Header
  header: {
    title: 'Porsche EV Insights',
    subtitle: 'Analyse de Trajets EV',
    localFirst: 'LOCAL',
    privacyFirst: 'VIE PRIVÉE',
    help: 'AIDE'
  },

  // Navigation tabs
  tabs: {
    overview: 'Aperçu',
    patterns: 'Tendances',
    efficiency: 'Efficacité',
    costs: 'Coûts',
    environmental: 'Environnement',
    battery: 'Batterie',
    insights: 'Analyses',
    myCar: 'Ma Voiture'
  },

  // Welcome screen
  welcome: {
    title: 'Bienvenue sur Porsche EV Insights',
    description: 'Téléchargez vos exports CSV Porsche Connect pour analyser vos habitudes de conduite.',
    uploadButton: 'Télécharger vos données',
    sampleButton: 'Essayer les données exemple',
    privacyTitle: 'Vie privée protégée',
    privacyText: 'Vos fichiers de trajet sont traités localement dans votre navigateur.'
  },

  // Upload modal
  upload: {
    title: 'Télécharger les données VE',
    mergeTitle: 'Ajouter des données',
    audiZip: 'Audi e-tron GT ZIP',
    audiZipAlt: '(export myAudi)',
    audiZipDesc: 'Téléchargez le fichier ZIP ExportTrips de l\'app myAudi',
    audiNoDataFile: 'Aucune donnée de trajet trouvée dans le ZIP. Attendu "Short-term memory.csv" ou "Long-term memory.csv".',
    audiParseError: 'Impossible de traiter les données de trajet Audi. Veuillez vérifier le format du fichier.',
    orPorsche: 'ou CSV Porsche',
    sinceStart: 'Depuis le début',
    sinceStartDesc: 'Trajets individuels',
    sinceCharge: 'Depuis la charge',
    sinceChargeDesc: 'Cycles de charge',
    processButton: 'Traiter les données',
    mergeButton: 'Fusionner les données',
    tripsCount: '{count} trajets',
    cyclesCount: '{count} cycles',
    modeReplace: 'Remplacer',
    modeMerge: 'Fusionner',
    mergeDesc: 'Ajouter de nouveaux trajets aux données existantes (les doublons seront ignorés)',
    mergeComplete: 'Données fusionnées avec succès',
    mergeStats: '{new} nouveaux trajets ajoutés ({duplicates} doublons ignorés). Total: {total} trajets.'
  },

  // Porsche Connect
  porscheConnect: {
    title: 'Porsche Connect',
    subtitle: 'Données en direct de votre véhicule',
    checking: 'Vérification de la connexion...',
    loginDescription: 'Connectez-vous avec votre Porsche ID pour synchroniser les données de trajet directement depuis votre véhicule.',
    email: 'Porsche ID (Email)',
    password: 'Mot de passe',
    login: 'Se connecter',
    loggingIn: 'Connexion en cours...',
    privacyNote: 'Vos identifiants passent par le serveur de cette application vers Porsche. L\'application ne les stocke pas.',
    errorTitle: 'Erreur de connexion',
    serverUnavailable: 'Le serveur proxy Porsche Connect n\'est pas en cours d\'exécution. Veuillez le démarrer pour activer la synchronisation des données en direct.',
    serverInstructions: 'Exécutez "cd server && npm install && npm start" dans votre terminal, puis réessayez.',
    syncComplete: 'Synchronisation terminée',
    syncMergeStats: '{new} nouveaux trajets ajoutés ({duplicates} doublons ignorés). Total: {total} trajets.',
    captchaDescription: 'Porsche nécessite une vérification. Veuillez entrer le texte affiché dans l\'image.',
    captchaLabel: 'Code de vérification',
    captchaPlaceholder: 'Entrez le texte affiché ci-dessus',
    verifyCaptcha: 'Vérifier',
    verifying: 'Vérification en cours...',
    syncing: 'Synchronisation des données de trajet...',
    newDataSynced: 'Nouveaux trajets synchronisés!'
  },

  // Settings page
  settings: {
    gridSource: 'Source : Ember, moyenne annuelle 2025',
    gridCo2: 'CO₂ du réseau (g/kWh)',
    customCountry: 'Personnalisé',
    country: 'Réseau électrique',
    environment: 'Environnement',
    offPeakPrice: 'Prix heures creuses',
    offPeakEnd: 'Fin',
    offPeakStart: 'Début',
    offPeakTariff: 'Tarif heures creuses',
    chargingEfficiency: 'Rendement de charge (%)',
    batteryPlaceholder: 'kWh utiles',
    title: 'Paramètres',

    // Language & Units section
    languageAndUnits: 'Langue et unités',
    languageLabel: 'Langue d\'affichage',
    unitSystem: 'Système d\'unités',
    currency: 'Devise',
    fuelConsumption: 'Consommation carburant',
    electricConsumption: 'Consommation électrique',
    distanceUnit: 'Distance',
    speedUnit: 'Vitesse',
    pressureUnit: 'Pression des pneus',

    // Cost settings section
    costSettings: 'Paramètres de coût',
    electricityPrice: 'Électricité',
    petrolPrice: 'Essence',
    petrolConsumption: 'Consommation essence',

    // Vehicle settings section
    vehicleSettings: 'Paramètres du véhicule',
    vehicleModel: 'Modèle Porsche EV',
    selectVehicle: 'Sélectionnez votre véhicule...',
    grossBattery: 'Batterie Brute',
    usableBatterySpec: 'Batterie Utile',
    wltpRange: 'Autonomie WLTP',
    wltpConsumption: 'Consommation WLTP',
    epaRange: 'Autonomie EPA',
    epaMpge: 'Efficacité EPA',
    batteryCapacity: 'Capacité batterie utile (kWh)',
    batteryCapacityHelp: 'Rempli automatiquement lors de la sélection du véhicule. Modifiable manuellement.',

    // Vehicle notes
    vehicleNotesTitle: 'Notes sur les spécifications',
    noteWltp: 'Les valeurs d\'autonomie sont basées sur les données officielles du cycle combiné WLTP',
    noteEpa: 'Autonomie et efficacité basées sur les données officielles du cycle de test EPA américain',
    noteMpge: 'Miles par gallon équivalent (33,7 kWh = 1 gallon d\'essence)',
    notePb: 'PB = Performance Battery (petite)',
    notePbPlus: 'PB+ = Performance Battery Plus (grande)',
    noteJ11: 'Modèles 2020-2024 (première génération)',
    noteJ12: 'Modèles 2025+ (mise à jour avec ~35% d\'autonomie en plus)',

    // Data management section
    dataManagement: 'Gestion des données',
    uploadCsvFiles: 'Télécharger fichiers CSV',
    clearAllData: 'Effacer toutes les données',

    // Porsche Connect section
    porscheConnect: 'Porsche Connect',
    porscheConnected: 'Connecté à Porsche',
    porscheConnectDesc: 'Connectez-vous aux serveurs Porsche pour synchroniser automatiquement vos données de trajet.',
    connectToPorsche: 'Se connecter à Porsche',
    syncData: 'Synchroniser les données de trajet',
    porscheLogout: 'Déconnecter',

    // Backup & restore section
    backupRestore: 'Sauvegarde et restauration',
    downloadBackup: 'Télécharger sauvegarde',
    restoreBackup: 'Restaurer sauvegarde',

    // Theme settings
    theme: 'Thème',
    themeAuto: 'Auto (Système)',
    themeLight: 'Clair',
    themeDark: 'Sombre',

    // Privacy notice
    privacyNoticeTitle: 'Données stockées localement',
    privacyNoticeText: 'Les fichiers de trajet importés ne quittent jamais votre appareil et il n\'y a aucun suivi. Si vous utilisez l\'onglet de votre voiture, les données de Porsche passent par le serveur de cette application. Le serveur ne les stocke pas.'
  },

  // Confirm modal
  confirm: {
    clearDataTitle: 'Effacer toutes les données?',
    clearDataMessage: 'Cette action est irréversible. Toutes vos données de trajet et paramètres seront définitivement supprimés de cet appareil.',
    clearDataConfirm: 'Oui, effacer les données',
    backupRestored: 'Sauvegarde restaurée avec succès!'
  },

  // Overview tab
  overview: {
    vsPrevious30: 'Évolution par rapport aux 30 jours précédents',
    toDate: 'jusqu’au {date}',
    last30Days: '30 derniers jours',
    totalTrips: 'Total trajets',
    totalDistance: 'Distance totale',
    totalEnergy: 'Énergie totale',
    avgConsumption: 'Consommation moyenne',
    totalChargeCycles: 'Cycles de charge',
    tripsPerCharge: 'Trajets/Charge',
    shortTrips: 'Trajets Courts',
    avgPerMonth: 'Moy/Mois',
    distanceAndTrips: 'Distance et Trajets',
    tripTypeDistribution: 'Distribution par Type de Trajet'
  },

  // Patterns tab
  patterns: {
    weekdayVsWeekend: 'Semaine vs Week-end',
    avgTripDistanceByWeekday: 'Distance moyenne par trajet selon le jour',
    distanceOverTime: 'Distance dans le temps',
    tripsPerHour: 'Trajets par Heure',
    tripsAndDistance: 'Trajets et Distance par Jour'
  },

  // Efficiency tab
  efficiency: {
    consumptionBySeason: 'Consommation par saison',
    bestEfficiency: 'Meilleure Efficacité',
    worstEfficiency: 'Pire Efficacité',
    avgEfficiency: 'Efficacité Moyenne',
    consumptionBySpeed: 'Consommation par Vitesse',
    consumptionByTripType: 'Consommation par Type de Trajet',
    consumptionTrend: 'Tendance de Consommation'
  },

  // Costs tab
  costs: {
    assumptions: 'Électricité : {price}/kWh au réseau, rendement de charge {efficiency} %. Essence : {petrolPrice}, {petrolConsumption}.',
    offPeakExplanation: 'Votre tarif est appliqué aux recharges AC pour lesquelles ces deux valeurs sont disponibles, même hors du domicile. La recharge est supposée continue à partir de l’heure de début indiquée.',
    offPeakSessions: 'Recharges AC : {n}, depuis le {date}',
    potentialSaving: 'Économie possible',
    allOffPeakCost: 'Tout en heures creuses',
    estimatedCost: 'Coût estimé',
    offPeakShare: 'Part en heures creuses',
    offPeakEstimate: 'Estimation heures creuses',
    electricCost: 'Coût électrique',
    petrolCost: 'Équivalent essence',
    savings: 'Économies totales',
    savingsRate: 'Taux d\'économie',
    fiveYearSavings: 'Économies sur 5 ans',
    monthlyCost: 'Coût Mensuel',
    electricVsPetrol: 'Électrique vs Essence',
    savingsOverTime: 'Économies dans le Temps',
    petrolEquivalent: 'Équivalent Essence'
  },

  // Environmental tab
  environmental: {
    assumptions: 'Électricité : {grid} g/kWh ({source}), rendement de charge {efficiency} %. Essence : {petrol} kg/L, production du carburant incluse ({petrolSource}).',
    co2Electric: 'CO₂ Électrique',
    co2Petrol: 'CO₂ Essence',
    co2Saved: 'CO₂ économisé',
    co2SavedLabel: 'CO₂ Économisé',
    treesEquivalent: 'Équivalent arbres',
    reductionPercentage: 'Réduction',
    litersAvoided: 'Essence évitée',
    emissionsComparison: 'Comparaison des Émissions Mensuelles',
    carbonFootprint: 'Empreinte Carbone',
    tonsCo2: 'ton CO₂',
    vsElectric: 'vs essence',
    youProduced: 'Vos Émissions',
    petrolWouldProduce: 'Essence Émettrait',
    treesPerYear: 'arbres/an',
    electricGrid: 'réseau électrique',
    ifPetrol: 'si essence'
  },

  // Battery tab
  battery: {
    chargeHistory: 'Historique des recharges',
    chargeSummary: 'Résumé de la session',
    chargeCurve: 'Évolution de la puissance de charge',
    chargePower: 'Puissance de charge',
    chargeLevel: 'Niveau de batterie',
    startLevel: 'Niveau initial',
    endLevel: 'Niveau final',
    averagePower: 'Puissance moyenne',
    peakPower: 'Puissance maximale',
    plugIn: 'Branchement',
    chargeStart: 'Début de la recharge',
    chargeEnd: 'Fin de la recharge',
    plugOut: 'Débranchement',
    chargeDuration: 'Durée de charge',
    noChargeChart: 'Aucune donnée de puissance ou de niveau de batterie pour cette session.',
    inferredSessions: 'Recharges sans type, comptées en AC car leur puissance ne dépassait pas 22 kW : {n}.',
    sessionEnergyNote: 'L’énergie de chaque recharge est la puissance moyenne multipliée par la durée nette de charge.',
    reportedEnergyNote: 'Le total indiqué par Porsche figure entre crochets.',
    reportedEnergyTip: 'Ce total provient de l’API Porsche et peut être erroné. Il peut dépasser ce que permettent la puissance et la durée de charge indiquées.',
    capacitiesDriven: 'capacités de batterie parcourues',
    estimated: 'estimé',
    since: 'depuis le {date}',
    acSessions: 'Recharges AC',
    typicalSession: 'Recharge AC typique',
    charging: 'Recharge',
    rangeBySeason: 'Autonomie par saison',
    chooseModelForRange: 'Choisissez votre modèle pour estimer l’autonomie',
    chooseModelForOfficial: 'Choisissez votre modèle pour comparer avec les valeurs officielles',
    realWorldRange: 'Autonomie Réelle',
    energyPerTrip: 'Énergie par trajet',
    distancePerCharge: 'Distance par charge',
    batteryPerTrip: 'Batterie par trajet',
    consumptionVsOfficial: 'vs Officiel',
    chargesPerWeek: 'Charges par semaine',
    energyPerCharge: 'Énergie/Charge',
    chargingLosses: 'Pertes de charge',
    fullCycles: 'Cycles complets',
    winterRange: 'Autonomie Hiver',
    summerRange: 'Autonomie Été',
    socUsedPerCycle: 'SOC Utilisé/Cycle',
    vsOfficialRange: 'vs Officiel',
  },

  // Insights tab
  insights: {
    shortTripsHow: 'Compare les trajets de moins de {short} à ceux de {short} ou plus. La consommation de chaque groupe est son énergie totale divisée par sa distance totale. Chaque groupe doit avoir 5 trajets et {min} avec consommation. Affiché à partir de 10 % d’écart.',
    winterRangeHow: 'Autonomie = batterie utile ÷ consommation de la saison. L’été va de juin à août, l’hiver de décembre à février, à l’inverse au sud de l’équateur. Chaque saison doit avoir 5 trajets et {min} avec consommation. Affiché si l’hiver est inférieur d’au moins 10 %.',
    trendHow: 'La consommation des 90 jours jusqu’au dernier trajet face aux 90 jours précédents, chacune en énergie ÷ distance. Il faut 180 jours enregistrés et {min} avec consommation dans chaque période. Affiché à partir de 5 % de variation.',
    weekendHow: 'La distance moyenne par trajet le samedi et le dimanche face au lundi–vendredi. Il faut 5 trajets de chaque côté. Affiché si un côté vaut au moins 1,5 fois l’autre.',
    longTripsHow: 'Énergie ÷ distance de tous les trajets de {long} ou plus avec consommation. Il faut 3 trajets de ce type. L’autonomie divise la batterie utile par cette consommation.',
    sweetSpotHow: 'Regroupe les trajets selon leur vitesse moyenne et retient le groupe à la consommation la plus basse. Un groupe doit avoir 5 trajets et {min} avec consommation. Affiché s’il est sous votre moyenne générale.',
    dailyCommuterHow: 'La part des trajets à l’heure connue qui se terminent entre 7 h et 9 h ou entre 17 h et 20 h. Affiché au-delà de 30 %.',
    chargingSessionsHow: 'À partir des recharges AC de votre compte Porsche, et des recharges sans type à 22 kW au plus. La recharge typique est l’énergie médiane. Heures creuses : chaque recharge est supposée se faire à puissance constante depuis son début, pendant sa durée nette ; ses kWh dans votre plage comptent en heures creuses. Il faut 3 recharges.',
    drivingProfileHow: 'D’après votre distance moyenne par trajet : moins de {urban} {urbanName}, moins de {mixed} {mixedName}, sinon {highwayName}.',
    consumptionVsOfficialHow: 'Votre consommation moyenne (énergie ÷ distance des trajets avec consommation) face à la consommation officielle {label} de votre modèle.',
    predictionsHow: 'Les jours enregistrés vont du premier au dernier trajet, sans les trous de plus de 30 jours. Une année = vos totaux ÷ jours enregistrés × 365. L’énergie utilise votre consommation moyenne, l’électricité du réseau ajoute les pertes de recharge, coût et économies utilisent vos prix. Les 30 prochains jours viennent des 90 derniers jours.',
    shortHistoryNote: 'Jours enregistrés : {days}. Avec moins de 30 jours, les projections sont moins fiables.',
    coverageNote: 'Consommation moyenne calculée sur {pct} de la distance enregistrée.',
    fiveYearNote: 'Si les prix et la conduite restent les mêmes',
    next30Days: '30 prochains jours',
    gridElectricity: 'Électricité du réseau',
    drivingEnergy: 'Énergie de conduite',
    projectedAnnualElectricCost: 'Coût annuel de l’électricité',
    adviceRoofBox: 'Retirez coffre de toit et barres quand vous ne les utilisez pas.',
    adviceTyres: 'Gardez la pression des pneus à la valeur indiquée sur l’étiquette de la portière.',
    adviceSeatHeating: 'Par temps froid, utilisez le chauffage des sièges et du volant.',
    advicePrecondition: 'Préconditionnez pendant que la voiture est branchée.',
    advice80: 'Chargez à 80 % au quotidien et à 100 % avant les longs trajets.',
    generalAdviceNote: 'Conseils généraux, non basés sur vos données.',
    generalAdvice: 'Conseils généraux',
    tipChargingTimer: 'Programmez la recharge sur la plage des heures creuses.',
    tipSeatHeating: 'Utilisez le chauffage des sièges et du volant avant celui de l’habitacle.',
    tipPrecondition: 'Préconditionnez la voiture pendant qu’elle est branchée.',
    tipCombineShortTrips: 'Regroupez les trajets courts en un seul.',
    offPeakShareDesc: 'Environ {share} de votre recharge AC était en heures creuses. Tout en heures creuses vous aurait fait économiser environ {saving}.',
    chargingSessionsDesc: 'Une recharge AC typique ajoute {energy}.',
    chargingSessions: 'Recharge AC',
    longTripsRangeDesc: 'Les trajets de plus de {dist} consomment en moyenne {cons}, soit une autonomie estimée de {range}.',
    longTripsDesc: 'Les trajets de plus de {dist} consomment en moyenne {cons}.',
    longTrips: 'Longs trajets',
    weekendShorter: 'Les trajets de la semaine sont {x} fois plus longs que ceux du week-end ({weekday} contre {weekend}).',
    weekendLonger: 'Les trajets du week-end sont {x} fois plus longs que ceux de la semaine ({weekend} contre {weekday}).',
    weekendTrips: 'Trajets du week-end',
    trendRose: 'La consommation a augmenté de {pct} sur les 90 jours jusqu’au {date}, par rapport aux 90 jours précédents.',
    trendFell: 'La consommation a baissé de {pct} sur les 90 jours jusqu’au {date}, par rapport aux 90 jours précédents.',
    trend: 'Tendance de consommation',
    winterRangeDesc: 'Votre autonomie estimée passe de {summer} en été à {winter} en hiver.',
    winterRange: 'Autonomie en hiver',
    shortTripsLess: 'Les trajets de moins de {dist} consomment {pct} d’énergie en moins par {unit} ({a} contre {b}).',
    shortTripsMore: 'Les trajets de moins de {dist} consomment {pct} d’énergie en plus par {unit} ({a} contre {b}).',
    shortTrips: 'Trajets courts',
    consumptionVsOfficial: 'Votre consommation par rapport à {label} : {pct}',
    sweetSpot: 'Votre point d\'efficacité optimal',
    sweetSpotDesc: 'Les trajets à une vitesse moyenne de {speed} sont les plus économes : {cons}.',
    predictions: 'Projections et Prévisions',
    notEnoughData: 'Pas assez de données pour les projections. Ajoutez des trajets (au moins 30 jours).',
    projectedAnnualDistance: 'Distance Annuelle',
    projectedAnnualTrips: 'Trajets Annuels',
    projectedAnnualCost: 'Économies Annuelles',
    dailyCommuter: 'Navetteur Quotidien',
    dailyCommuterDesc: '{pct} de vos trajets à l’heure connue se terminent entre 7 h et 9 h ou entre 17 h et 20 h.',
    vsPetrol: 'vs essence',
  },

  // Time view selector
  timeView: {
    day: 'Jour',
    week: 'Semaine',
    month: 'Mois'
  },

  // Days of week
  days: {
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mer',
    thu: 'Jeu',
    fri: 'Ven',
    sat: 'Sam',
    sun: 'Dim',
    monday: 'Lundi',
    tuesday: 'Mardi',
    wednesday: 'Mercredi',
    thursday: 'Jeudi',
    friday: 'Vendredi',
    saturday: 'Samedi',
    sunday: 'Dimanche'
  },

  // Months
  months: {
    jan: 'Jan',
    feb: 'Fév',
    mar: 'Mar',
    apr: 'Avr',
    may: 'Mai',
    jun: 'Juin',
    jul: 'Juil',
    aug: 'Août',
    sep: 'Sep',
    oct: 'Oct',
    nov: 'Nov',
    dec: 'Déc'
  },

  // Seasons
  seasons: {
    spring: 'Printemps',
    summer: 'Été',
    autumn: 'Automne',
    winter: 'Hiver'
  },

  // Footer
  footer: {
    tagline: 'Porsche EV Trips Insights • Local • Vie privée • Les fichiers de trajet restent sur votre appareil',
    developedBy: 'Développé par'
  },

  // Unit systems
  unitSystems: {
    metric: 'Métrique (km, L)',
    imperial_uk: 'Imperial UK (mi, mpg)',
    imperial_us: 'Imperial US (mi, mpg)'
  },

  // Chart labels
  charts: {
    distance: 'Distance',
    trips: 'Trajets',
    consumption: 'Consommation',
    savings: 'Économies',
    average: 'Moyenne',
    total: 'Total',
    best: 'Meilleur',
    worst: 'Pire'
  },

  // Trip types
  tripTypes: {
    micro: 'Micro',
    short: 'Court',
    medium: 'Moyen',
    long: 'Long',
    veryLong: 'Très Long'
  },

  // Driving profiles
  drivingProfiles: {
    urbanCommuter: 'Navetteur Urbain',
    mixedUse: 'Usage Mixte',
    highwayCruiser: 'Voyageur Autoroutier',
    weekendDriver: 'Conducteur du Week-end',
    efficientDriver: 'Conducteur Efficace'
  },

  // My Car tab
  myCar: {
    noDataTitle: 'Aucun véhicule connecté',
    noDataDesc: 'Connectez-vous à Porsche Connect pour afficher les informations de votre véhicule.',
    connectButton: 'Connecter à Porsche',
    selectVehicle: 'Sélectionner un véhicule',
    vehiclePhotos: 'Photos du véhicule',
    lastKnownLocation: 'Dernière position connue',
    locationUnavailable: 'Données de localisation non disponibles',
    openInMaps: 'Ouvrir dans Plans',
    heading: 'Direction',
    batteryLevel: 'Niveau de batterie',
    estimatedRange: 'Autonomie estimée',
    totalMileage: 'Kilométrage total',
    electricRange: 'Autonomie électrique',
    vehicleDetails: 'Détails du véhicule',
    model: 'Modèle',
    year: 'Année',
    generation: 'Génération',
    steering: 'Direction',
    leftHandDrive: 'Conduite à gauche',
    rightHandDrive: 'Conduite à droite',
    locked: 'Verrouillé',
    unlocked: 'Déverrouillé',
    lastUpdated: 'Dernière mise à jour',
    frontView: 'Vue avant',
    sideView: 'Vue latérale',
    rearView: 'Vue arrière',
    topView: 'Vue de dessus',
    tirePressure: 'Pression des Pneus',
    tireFL: 'AVG',
    tireFR: 'AVD',
    tireRL: 'ARG',
    tireRR: 'ARD',
    charging: 'Charge',
    chargingStatus: 'En charge',
    notCharging: 'Pas en charge',
    chargeTo: 'À',
    doneAt: 'Terminé à {time}'
  }
};
