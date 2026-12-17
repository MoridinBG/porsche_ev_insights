// Polish translations
export const pl = {
  // Language metadata
  _meta: {
    name: 'Polish',
    nativeName: 'Polski',
    code: 'pl'
  },

  // Common
  common: {
    settings: 'Ustawienia',
    cancel: 'Anuluj',
    close: 'Zamknij',
    yes: 'Tak',
    no: 'Nie',
    error: 'Błąd',
    success: 'Sukces',
    loading: 'Ładowanie...',
    required: 'Wymagane',
    optional: 'Opcjonalne',
    trips: 'podróży',
    trip: 'podróż'
  },

  // Header
  header: {
    title: 'Porsche EV Insights',
    subtitle: 'Analiza podróży EV',
    localFirst: 'LOKALNE',
    privacyFirst: 'PRYWATNOŚĆ',
    help: 'POMOC'
  },

  // Navigation tabs
  tabs: {
    overview: 'Przegląd',
    patterns: 'Wzorce',
    efficiency: 'Wydajność',
    costs: 'Koszty',
    environmental: 'Środowisko',
    battery: 'Bateria',
    insights: 'Analizy',
    myCar: 'Mój Samochód'
  },

  // Welcome screen
  welcome: {
    title: 'Witaj w Porsche EV Insights',
    description: 'Prześlij eksporty CSV z Porsche Connect, aby przeanalizować swoje wzorce jazdy.',
    uploadButton: 'Prześlij swoje dane',
    sampleButton: 'Wypróbuj dane przykładowe',
    privacyTitle: 'Prywatność chroniona',
    privacyText: 'Twoje pliki podróży są przetwarzane lokalnie w przeglądarce.'
  },

  // Upload modal
  upload: {
    title: 'Prześlij dane EV',
    mergeTitle: 'Dodaj więcej danych',
    audiZip: 'Audi e-tron GT ZIP',
    audiZipAlt: '(eksport myAudi)',
    audiZipDesc: 'Prześlij plik ZIP ExportTrips z aplikacji myAudi',
    audiNoDataFile: 'Nie znaleziono danych o podróżach w ZIP. Oczekiwano "Short-term memory.csv" lub "Long-term memory.csv".',
    audiParseError: 'Nie można przetworzyć danych podróży Audi. Sprawdź format pliku.',
    orPorsche: 'lub CSV Porsche',
    sinceStart: 'Od startu',
    sinceStartDesc: 'Pojedyncze podróże',
    sinceCharge: 'Od ładowania',
    sinceChargeDesc: 'Cykle ładowania',
    processButton: 'Przetwarzaj dane',
    mergeButton: 'Połącz dane',
    tripsCount: '{count} podróży',
    cyclesCount: '{count} cykli',
    modeReplace: 'Zastąp',
    modeMerge: 'Połącz',
    replaceDesc: 'Zastąp wszystkie istniejące dane nowymi plikami',
    mergeDesc: 'Dodaj nowe podróże do istniejących danych (duplikaty zostaną pominięte)',
    mergeComplete: 'Dane połączone pomyślnie',
    mergeStats: 'Dodano {new} nowych podróży ({duplicates} duplikatów pominięto). Łącznie: {total} podróży.'
  },

  // Porsche Connect
  porscheConnect: {
    title: 'Porsche Connect',
    subtitle: 'Dane na żywo z Twojego pojazdu',
    checking: 'Sprawdzanie połączenia...',
    loginDescription: 'Zaloguj się za pomocą Porsche ID, aby synchronizować dane o podróżach bezpośrednio z pojazdu.',
    email: 'Porsche ID (Email)',
    password: 'Hasło',
    login: 'Zaloguj się',
    loggingIn: 'Logowanie...',
    privacyNote: 'Twoje dane logowania przechodzą przez serwer tej aplikacji do Porsche. Aplikacja ich nie przechowuje.',
    errorTitle: 'Błąd połączenia',
    serverUnavailable: 'Serwer proxy Porsche Connect nie jest uruchomiony. Uruchom go, aby włączyć synchronizację danych na żywo.',
    serverInstructions: 'Uruchom "cd server && npm install && npm start" w terminalu, a następnie spróbuj ponownie.',
    syncComplete: 'Synchronizacja zakończona',
    syncMergeStats: 'Dodano {new} nowych podróży ({duplicates} duplikatów pominięto). Łącznie: {total} podróży.',
    captchaDescription: 'Porsche wymaga weryfikacji. Wprowadź tekst pokazany na obrazku.',
    captchaLabel: 'Kod weryfikacyjny',
    captchaPlaceholder: 'Wprowadź tekst pokazany powyżej',
    verifyCaptcha: 'Zweryfikuj',
    verifying: 'Weryfikowanie...',
    syncing: 'Synchronizowanie danych o podróżach...',
    newDataSynced: 'Nowe podróże zsynchronizowane!'
  },

  // Settings page
  settings: {
    title: 'Ustawienia',

    // Language & Units section
    languageAndUnits: 'Język i jednostki',
    languageLabel: 'Język wyświetlania',
    unitSystem: 'System jednostek',
    currency: 'Waluta',
    fuelConsumption: 'Zużycie paliwa',
    electricConsumption: 'Zużycie energii',
    distanceUnit: 'Odległość',
    speedUnit: 'Prędkość',
    pressureUnit: 'Ciśnienie opon',

    // Cost settings section
    costSettings: 'Ustawienia kosztów',
    electricityPrice: 'Energia elektryczna',
    petrolPrice: 'Benzyna',
    petrolConsumption: 'Zużycie benzyny',

    // Vehicle settings section
    vehicleSettings: 'Ustawienia pojazdu',
    vehicleModel: 'Model Porsche EV',
    selectVehicle: 'Wybierz swój pojazd...',
    grossBattery: 'Bateria Brutto',
    usableBatterySpec: 'Bateria Użyteczna',
    wltpRange: 'Zasięg WLTP',
    wltpConsumption: 'Zużycie WLTP',
    epaRange: 'Zasięg EPA',
    epaMpge: 'Efektywność EPA',
    batteryCapacity: 'Użyteczna pojemność baterii (kWh)',
    batteryCapacityHelp: 'Wypełniane automatycznie przy wyborze pojazdu. Możesz zmienić ręcznie.',

    // Vehicle notes
    vehicleNotesTitle: 'Uwagi do specyfikacji',
    noteWltp: 'Wartości zasięgu oparte na oficjalnych danych cyklu kombinowanego WLTP',
    noteEpa: 'Zasięg i wydajność oparte na oficjalnych danych cyklu testowego EPA USA',
    noteMpge: 'Mile na galon ekwiwalent (33,7 kWh = 1 galon benzyny)',
    notePb: 'PB = Performance Battery (mniejsza)',
    notePbPlus: 'PB+ = Performance Battery Plus (większa)',
    noteJ11: 'Modele 2020-2024 (pierwsza generacja)',
    noteJ12: 'Modele 2025+ (odświeżenie z ~35% większym zasięgiem)',

    // Data management section
    dataManagement: 'Zarządzanie danymi',
    uploadCsvFiles: 'Prześlij pliki CSV',
    clearAllData: 'Usuń wszystkie dane',

    // Porsche Connect section
    porscheConnect: 'Porsche Connect',
    porscheConnected: 'Połączono z Porsche',
    porscheConnectDesc: 'Połącz się z serwerami Porsche, aby automatycznie synchronizować dane o podróżach.',
    connectToPorsche: 'Połącz z Porsche',
    syncData: 'Synchronizuj dane o podróżach',
    porscheLogout: 'Rozłącz',

    // Backup & restore section
    backupRestore: 'Kopia zapasowa i przywracanie',
    downloadBackup: 'Pobierz kopię zapasową',
    restoreBackup: 'Przywróć kopię zapasową',

    // Theme settings
    theme: 'Motyw',
    themeAuto: 'Auto (System)',
    themeLight: 'Jasny',
    themeDark: 'Ciemny',

    // Privacy notice
    privacyNoticeTitle: 'Dane przechowywane lokalnie',
    privacyNoticeText: 'Zaimportowane pliki podróży nigdy nie opuszczają urządzenia i nie ma śledzenia. Jeśli korzystasz z karty swojego samochodu, dane z Porsche przechodzą przez serwer tej aplikacji. Serwer ich nie przechowuje.'
  },

  // Confirm modal
  confirm: {
    clearDataTitle: 'Usunąć wszystkie dane?',
    clearDataMessage: 'Tej akcji nie można cofnąć. Wszystkie dane o podróżach i ustawienia zostaną trwale usunięte z tego urządzenia.',
    clearDataConfirm: 'Tak, usuń dane',
    backupRestored: 'Kopia zapasowa przywrócona pomyślnie!'
  },

  // Overview tab
  overview: {
    totalTrips: 'Łącznie podróży',
    totalDistance: 'Łączna odległość',
    totalEnergy: 'Łączna energia',
    avgConsumption: 'Średnie zużycie',
    totalChargeCycles: 'Cykle ładowania',
    tripsPerCharge: 'Podróże/Ładowanie',
    shortTrips: 'Krótkie Podróże',
    avgPerMonth: 'Śr./Miesiąc',
    distanceAndTrips: 'Odległość i Podróże',
    tripTypeDistribution: 'Rozkład wg Typu Podróży'
  },

  // Patterns tab
  patterns: {
    monthlyTrends: 'Trendy miesięczne',
    weekdayVsWeekend: 'Dni robocze vs Weekend',
    avgDistancePerDay: 'Śr. dystans na dzień',
    distanceOverTime: 'Odległość w czasie',
    tripsPerHour: 'Podróże na Godzinę',
    tripsAndDistance: 'Podróże i Dystans na Dzień'
  },

  // Efficiency tab
  efficiency: {
    bestEfficiency: 'Najlepsza Wydajność',
    worstEfficiency: 'Najgorsza Wydajność',
    avgEfficiency: 'Średnia Wydajność',
    efficiencyTrend: 'Trend Wydajności',
    optimalSpeed: 'Optymalna Prędkość',
    consumptionBySpeed: 'Zużycie wg Prędkości',
    consumptionByTripType: 'Zużycie wg Typu Podróży',
    consumptionTrend: 'Trend Zużycia'
  },

  // Costs tab
  costs: {
    electricCost: 'Koszt energii',
    petrolCost: 'Ekwiwalent benzyny',
    savings: 'Łączne oszczędności',
    savingsRate: 'Wskaźnik oszczędności',
    fiveYearSavings: 'Oszczędności 5-letnie',
    monthlyCost: 'Koszt Miesięczny',
    electricVsPetrol: 'Elektryczny vs Benzyna',
    savingsOverTime: 'Oszczędności w Czasie',
    petrolEquivalent: 'Ekwiwalent Benzyny'
  },

  // Environmental tab
  environmental: {
    co2Electric: 'CO₂ Elektryczny',
    co2Petrol: 'CO₂ Benzyna',
    co2Saved: 'CO₂ zaoszczędzone',
    co2SavedLabel: 'CO₂ Zaoszczędzone',
    treesEquivalent: 'Ekwiwalent drzew',
    reductionPercentage: 'Redukcja',
    litersAvoided: 'Benzyna uniknięta',
    emissionsComparison: 'Porównanie Emisji Miesięcznych',
    carbonFootprint: 'Ślad Węglowy',
    tonsCo2: 'ton CO₂',
    vsElectric: 'vs benzyna',
    youProduced: 'Twoje Emisje',
    petrolWouldProduce: 'Benzyna Wyemitowałaby',
    treesPerYear: 'drzew/rok',
    electricGrid: 'sieć elektryczna',
    ifPetrol: 'jeśli benzyna'
  },

  // Battery tab
  battery: {
    realWorldRange: 'Rzeczywisty Zasięg',
    energyPerTrip: 'Energia na podróż',
    tripsPerCharge: 'Podróże/Pełna Bateria',
    distancePerCharge: 'Odległość na ładowanie',
    batteryPerTrip: 'Bateria na podróż',
    consumptionVsOfficial: 'vs Oficjalne',
    seasonalVariation: 'Zmienność sezonowa',
    chargesPerWeek: 'Ładowań na tydzień',
    energyPerCharge: 'Energia/Ładowanie',
    chargingLosses: 'Straty ładowania',
    offPeakSavings: 'Oszcz. taryfa nocna',
    fullCycles: 'Pełne cykle',
    batteryHealth: 'Zdrowie Baterii',
    winterRange: 'Zasięg Zimowy',
    summerRange: 'Zasięg Letni',
    socUsedPerCycle: 'SOC Użyte/Cykl',
    potentialSavings: 'Potencjalne Oszczędności',
    vsOfficialRange: 'vs Oficjalny',
    chargingOptimization: 'Optymalizacja Ładowania'
  },

  // Insights tab
  insights: {
    shortTripsDesc: '{pct}% podróży jest krótszych niż {dist}. Krótkie trasy zużywają {diff}% więcej energii na {unit}. Rozważ łączenie sprawunków.',
    weekendTripperDesc: 'Sobotnie podróże średnio {satDist} vs {weekdayDist} w dni robocze. Dłuższe podróże są bardziej wydajne!',
    winterDrop: 'Wskazówki Zimowe',
    winterDropDesc: 'Zimowe zużycie jest {pct}% wyższe niż letnie ({winter} vs {summer}). Używaj ogrzewania foteli zamiast klimatyzacji.',
    sweetSpot: 'Twój optymalny punkt wydajności',
    sweetSpotDesc: 'Najlepsza wydajność przy {speed} ({cons}). To {pct}% lepiej niż twoja średnia.',
    optimalCharging: 'Optymalna częstotliwość ładowania',
    optimalChargingDesc: 'Średnio {trips} podróży na ładowanie jest zdrowe dla długowieczności baterii. Tak trzymaj!',
    frequentCharging: 'Częste ładowanie',
    frequentChargingDesc: 'Ładujesz po średnio {trips} podróżach. Rozważ rzadsze ładowanie dla zdrowia baterii.',
    efficiencyRating: 'Ocena wydajności',
    recommendations: 'Spersonalizowane Zalecenia',
    predictions: 'Prognozy i Przewidywania',
    notEnoughData: 'Za mało danych do prognoz. Dodaj więcej przejazdów (co najmniej 1 miesiąc), aby zobaczyć szacunki roczne i sezonowe.',
    projectedAnnualDistance: 'Dystans Roczny',
    projectedAnnualTrips: 'Podróże Roczne',
    projectedAnnualEnergy: 'Energia Roczna',
    projectedAnnualCost: 'Oszczędności Roczne',
    competitorComparison: 'Porównanie EV',
    dailyCommuter: 'Codzienny Dojazdowiec',
    dailyCommuterDesc: '{pct}% twoich podróży jest w typowych godzinach dojazdu (7-8, 17-19). Rozważ nagrzewanie kabiny podczas ładowania, aby oszczędzać energię.',
    shortTripsHighUsage: 'Duże użycie krótkich tras',
    weekendTripperTitle: 'Weekendowy Podróżnik',
    nextMonthForecast: 'Prognoza Następny Miesiąc',
    seasonalPrediction: 'Przewidywanie Sezonowe',
    summer: 'Lato',
    winter: 'Zima',
    // Recommendation strings
    vsPetrol: 'vs benzyna',
    chargingRecDaily: '80% codziennie, 100% na długie trasy',
    chargingRecPrecondition: 'Nagrzewać podczas ładowania',
    efficiencyRecCombine: 'Łączyć krótkie trasy',
    efficiencyRecEcoMode: 'Eco w mieście, normalny na autostradzie',
    winterRecSeats: 'Używać ogrzewania foteli/kierownicy',
    winterRecGarage: 'Parkować w garażu jeśli możliwe',
    winterRecPreheat: 'Nagrzewać podczas ładowania',
    efficiencyTarget: 'Cel: {target} (-5%)'
  },

  // Time view selector
  timeView: {
    day: 'Dzień',
    week: 'Tydzień',
    month: 'Miesiąc'
  },

  // Days of week
  days: {
    mon: 'Pon',
    tue: 'Wt',
    wed: 'Śr',
    thu: 'Czw',
    fri: 'Pt',
    sat: 'Sob',
    sun: 'Nie',
    monday: 'Poniedziałek',
    tuesday: 'Wtorek',
    wednesday: 'Środa',
    thursday: 'Czwartek',
    friday: 'Piątek',
    saturday: 'Sobota',
    sunday: 'Niedziela'
  },

  // Months
  months: {
    jan: 'Sty',
    feb: 'Lut',
    mar: 'Mar',
    apr: 'Kwi',
    may: 'Maj',
    jun: 'Cze',
    jul: 'Lip',
    aug: 'Sie',
    sep: 'Wrz',
    oct: 'Paź',
    nov: 'Lis',
    dec: 'Gru'
  },

  // Seasons
  seasons: {
    spring: 'Wiosna',
    summer: 'Lato',
    autumn: 'Jesień',
    winter: 'Zima'
  },

  // Footer
  footer: {
    tagline: 'Porsche EV Trips Insights • Lokalne • Prywatność • Pliki podróży pozostają na urządzeniu',
    developedBy: 'Stworzony przez'
  },

  // Unit systems
  unitSystems: {
    metric: 'Metryczny (km, L)',
    imperial_uk: 'Imperial UK (mi, mpg)',
    imperial_us: 'Imperial US (mi, mpg)'
  },

  // Chart labels
  charts: {
    distance: 'Dystans',
    trips: 'Podróże',
    consumption: 'Zużycie',
    savings: 'Oszczędności',
    efficiency: 'Wydajność',
    average: 'Średnia',
    total: 'Łącznie',
    best: 'Najlepsza',
    worst: 'Najgorsza'
  },

  // Trip types
  tripTypes: {
    micro: 'Mikro',
    short: 'Krótka',
    medium: 'Średnia',
    long: 'Długa',
    veryLong: 'Bardzo Długa'
  },

  // Benchmark / Comparison
  benchmark: {
    yourVehicle: 'Twój Pojazd',
    yourTaycan: 'Twój Taycan',
    yourTaycanCT: 'Twój Taycan Cross Turismo',
    yourTaycanST: 'Twój Taycan Sport Turismo',
    yourMacan: 'Twój Macan Electric',
    yourCayenne: 'Twój Cayenne Electric',
    yourEtronGT: 'Twój e-tron GT',
    yourPorsche: 'Twój Porsche',
    average: 'Średnia',
    avg: 'Śr',
    comparison: 'Porównanie',
    betterThan: 'lepiej niż',
    worseThan: 'gorzej niż',
    similar: 'Podobny do',
    avgTaycan: 'Śr. Taycan',
    avgPorsche: 'Śr. Porsche',
    avgWltp: 'Śr. WLTP'
  },

  // Driving profiles
  drivingProfiles: {
    urbanCommuter: 'Miejski Dojazdowiec',
    mixedUse: 'Użycie Mieszane',
    highwayCruiser: 'Autostradowiec',
    weekendDriver: 'Kierowca Weekendowy',
    efficientDriver: 'Wydajny Kierowca'
  },

  // My Car tab
  myCar: {
    noDataTitle: 'Brak połączonego pojazdu',
    noDataDesc: 'Połącz się z Porsche Connect, aby wyświetlić informacje o pojeździe.',
    connectButton: 'Połącz z Porsche',
    selectVehicle: 'Wybierz pojazd',
    vehiclePhotos: 'Zdjęcia pojazdu',
    lastKnownLocation: 'Ostatnia znana lokalizacja',
    locationUnavailable: 'Dane lokalizacji niedostępne',
    openInMaps: 'Otwórz w Mapach',
    heading: 'Kierunek',
    batteryLevel: 'Poziom baterii',
    estimatedRange: 'Szacowany zasięg',
    totalMileage: 'Całkowity przebieg',
    electricRange: 'Zasięg elektryczny',
    vehicleDetails: 'Szczegóły pojazdu',
    model: 'Model',
    year: 'Rok',
    generation: 'Generacja',
    steering: 'Kierownica',
    leftHandDrive: 'Kierownica po lewej',
    rightHandDrive: 'Kierownica po prawej',
    locked: 'Zablokowany',
    unlocked: 'Odblokowany',
    lastUpdated: 'Ostatnia aktualizacja',
    frontView: 'Widok z przodu',
    sideView: 'Widok z boku',
    rearView: 'Widok z tyłu',
    topView: 'Widok z góry',
    tirePressure: 'Ciśnienie w Oponach',
    tireFL: 'PL',
    tireFR: 'PP',
    tireRL: 'TL',
    tireRR: 'TP',
    charging: 'Ładowanie',
    chargingStatus: 'Ładowanie',
    notCharging: 'Nie ładuje',
    chargeTo: 'Do',
    doneAt: 'Zakończenie o {time}'
  }
};
