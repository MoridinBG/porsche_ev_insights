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
    sampleTariff: 'Przykład używa przykładowej taryfy nocnej.',
    tripsWithoutConsumption: 'Przejazdy bez danych o zużyciu: {n}. Nie są liczone w energii, kosztach i CO₂.',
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
    gridSource: 'Źródło: Ember, średnia roczna 2025',
    gridCo2: 'CO₂ sieci (g/kWh)',
    customCountry: 'Własna wartość',
    country: 'Sieć energetyczna',
    environment: 'Środowisko',
    offPeakPrice: 'Cena w taryfie nocnej',
    offPeakEnd: 'Koniec',
    offPeakStart: 'Początek',
    offPeakTariff: 'Taryfa nocna',
    chargingEfficiency: 'Sprawność ładowania (%)',
    batteryPlaceholder: 'Użyteczne kWh',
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
    vsPrevious30: 'Zmiana względem poprzednich 30 dni',
    toDate: 'do {date}',
    last30Days: 'Ostatnie 30 dni',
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
    weekdayVsWeekend: 'Dni robocze vs Weekend',
    avgTripDistanceByWeekday: 'Średni dystans podróży wg dnia tygodnia',
    distanceOverTime: 'Odległość w czasie',
    tripsPerHour: 'Podróże na Godzinę',
    tripsAndDistance: 'Podróże i Dystans na Dzień'
  },

  // Efficiency tab
  efficiency: {
    consumptionBySeason: 'Zużycie wg pory roku',
    bestEfficiency: 'Najlepsza Wydajność',
    worstEfficiency: 'Najgorsza Wydajność',
    avgEfficiency: 'Średnia Wydajność',
    consumptionBySpeed: 'Zużycie wg Prędkości',
    consumptionByTripType: 'Zużycie wg Typu Podróży',
    consumptionTrend: 'Trend Zużycia'
  },

  // Costs tab
  costs: {
    assumptions: 'Prąd: {price}/kWh z sieci, sprawność ładowania {efficiency}%. Benzyna: {petrolPrice}, {petrolConsumption}.',
    offPeakExplanation: 'Szacunek uwzględnia Twoją taryfę dla sesji AC z obiema wartościami, także poza domem. Zakładamy, że ładowanie trwało bez przerw od podanej godziny rozpoczęcia.',
    offPeakSessions: 'Ładowania AC: {n}, od {date}',
    potentialSaving: 'Możliwa oszczędność',
    allOffPeakCost: 'Całość w taryfie nocnej',
    estimatedCost: 'Szacowany koszt',
    offPeakShare: 'Udział taryfy nocnej',
    offPeakEstimate: 'Szacunek taryfy nocnej',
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
    assumptions: 'Prąd: {grid} g/kWh ({source}), sprawność ładowania {efficiency}%. Benzyna: {petrol} kg/l wraz z produkcją paliwa ({petrolSource}).',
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
    chargeHistory: 'Historia ładowania',
    chargeSummary: 'Podsumowanie sesji',
    chargeCurve: 'Moc ładowania w czasie',
    chargePower: 'Moc ładowania',
    chargeLevel: 'Poziom naładowania',
    startLevel: 'Poziom początkowy',
    endLevel: 'Poziom końcowy',
    averagePower: 'Średnia moc',
    peakPower: 'Moc szczytowa',
    plugIn: 'Podłączenie',
    chargeStart: 'Początek ładowania',
    chargeEnd: 'Koniec ładowania',
    plugOut: 'Odłączenie',
    chargeDuration: 'Czas ładowania',
    noChargeChart: 'Brak danych o mocy lub poziomie naładowania akumulatora dla tej sesji.',
    inferredSessions: 'Ładowania bez typu, liczone jako AC, bo ich moc wynosiła najwyżej 22 kW: {n}.',
    sessionEnergyNote: 'Energia sesji to średnia moc pomnożona przez czas ładowania netto.',
    reportedEnergyNote: 'W nawiasach kwadratowych podano wartość zgłoszoną przez Porsche.',
    reportedEnergyTip: 'Ta wartość pochodzi z API Porsche i może być błędna. Może być wyższa, niż pozwalają na to zgłoszona moc i czas ładowania.',
    capacitiesDriven: 'przejechanych pojemności baterii',
    estimated: 'szacunek',
    since: 'od {date}',
    acSessions: 'Ładowania AC',
    typicalSession: 'Typowe ładowanie AC',
    charging: 'Ładowanie',
    rangeBySeason: 'Zasięg wg pory roku',
    chooseModelForRange: 'Wybierz model, aby oszacować zasięg',
    chooseModelForOfficial: 'Wybierz model, aby porównać z wartościami oficjalnymi',
    realWorldRange: 'Rzeczywisty Zasięg',
    energyPerTrip: 'Energia na podróż',
    distancePerCharge: 'Odległość na ładowanie',
    batteryPerTrip: 'Bateria na podróż',
    consumptionVsOfficial: 'vs Oficjalne',
    chargesPerWeek: 'Ładowań na tydzień',
    energyPerCharge: 'Energia/Ładowanie',
    chargingLosses: 'Straty ładowania',
    fullCycles: 'Pełne cykle',
    winterRange: 'Zasięg Zimowy',
    summerRange: 'Zasięg Letni',
    socUsedPerCycle: 'SOC Użyte/Cykl',
    vsOfficialRange: 'vs Oficjalny',
  },

  // Insights tab
  insights: {
    shortTripsHow: 'Porównuje przejazdy krótsze niż {short} z przejazdami od {short}. Zużycie każdej grupy to jej łączna energia podzielona przez łączny dystans. Każda grupa potrzebuje 5 przejazdów i {min} z danymi o zużyciu. Pojawia się przy różnicy od 10%.',
    winterRangeHow: 'Zasięg = użyteczna bateria ÷ zużycie w danej porze roku. Lato to czerwiec–sierpień, zima grudzień–luty, na południe od równika odwrotnie. Każda pora roku potrzebuje 5 przejazdów i {min} z danymi o zużyciu. Pojawia się, gdy zimą zasięg jest niższy o co najmniej 10%.',
    trendHow: 'Zużycie z 90 dni do ostatniego przejazdu wobec 90 dni wcześniej, każde jako energia ÷ dystans. Wymaga 180 zapisanych dni i {min} z danymi o zużyciu w każdym okresie. Pojawia się przy zmianie od 5%.',
    weekendHow: 'Średni dystans przejazdu w sobotę i niedzielę wobec dni od poniedziałku do piątku. Wymaga 5 przejazdów po każdej stronie. Pojawia się, gdy jedna strona to co najmniej 1,5 raza druga.',
    longTripsHow: 'Energia ÷ dystans wszystkich przejazdów od {long} z danymi o zużyciu. Wymaga 3 takich przejazdów. Zasięg dzieli użyteczną baterię przez to zużycie.',
    sweetSpotHow: 'Dzieli przejazdy na grupy według średniej prędkości i wybiera grupę o najniższym zużyciu. Grupa potrzebuje 5 przejazdów i {min} z danymi o zużyciu. Pojawia się, gdy jest poniżej Twojej ogólnej średniej.',
    dailyCommuterHow: 'Udział przejazdów o znanej godzinie, które kończą się między 7:00 a 9:00 lub między 17:00 a 20:00. Pojawia się powyżej 30%.',
    chargingSessionsHow: 'Z ładowań AC Twojego konta Porsche oraz ładowań bez typu o mocy do 22 kW. Typowe ładowanie to mediana energii. Taryfa nocna: zakładamy, że każde ładowanie trwa ze stałą mocą od początku przez swój czas netto; jego kWh w Twoim przedziale liczą się jako nocne. Wymaga 3 ładowań.',
    drivingProfileHow: 'Na podstawie średniego dystansu przejazdu: poniżej {urban} {urbanName}, poniżej {mixed} {mixedName}, w innym razie {highwayName}.',
    consumptionVsOfficialHow: 'Twoje średnie zużycie (energia ÷ dystans przejazdów z danymi o zużyciu) wobec oficjalnego zużycia {label} Twojego modelu.',
    predictionsHow: 'Zapisane dni to czas od pierwszego do ostatniego przejazdu, bez przerw dłuższych niż 30 dni. Rok = Twoje sumy ÷ zapisane dni × 365. Energia korzysta ze średniego zużycia, prąd z sieci dolicza straty ładowania, a koszt i oszczędność korzystają z Twoich cen. Następne 30 dni wynikają z ostatnich 90 dni.',
    shortHistoryNote: 'Zapisane dni: {days}. Przy mniej niż 30 dniach prognozy są mniej wiarygodne.',
    coverageNote: 'Średnie zużycie z {pct} zapisanego dystansu.',
    fiveYearNote: 'Przy tych samych cenach i stylu jazdy',
    next30Days: 'Następne 30 dni',
    gridElectricity: 'Prąd z sieci',
    drivingEnergy: 'Energia jazdy',
    projectedAnnualElectricCost: 'Roczny koszt prądu',
    adviceRoofBox: 'Zdejmuj box i bagażnik dachowy, gdy ich nie używasz.',
    adviceTyres: 'Utrzymuj ciśnienie w oponach zgodnie z naklejką na drzwiach.',
    adviceSeatHeating: 'W chłodne dni używaj podgrzewania foteli i kierownicy.',
    advicePrecondition: 'Klimatyzuj, gdy auto jest podłączone.',
    advice80: 'Na co dzień ładuj do 80%, a przed długą trasą do 100%.',
    generalAdviceNote: 'Ogólne porady, nie na podstawie Twoich danych.',
    generalAdvice: 'Ogólne porady',
    tipChargingTimer: 'Ustaw harmonogram ładowania na godziny taryfy nocnej.',
    tipSeatHeating: 'Używaj podgrzewania foteli i kierownicy przed ogrzewaniem kabiny.',
    tipPrecondition: 'Klimatyzuj auto, gdy jest podłączone do ładowarki.',
    tipCombineShortTrips: 'Łącz krótkie przejazdy w jeden.',
    offPeakShareDesc: 'Około {share} ładowania AC odbyło się w taryfie nocnej. Całość w tej taryfie dałaby około {saving} oszczędności.',
    chargingSessionsDesc: 'Typowe ładowanie AC dodaje {energy}.',
    chargingSessions: 'Ładowanie AC',
    longTripsRangeDesc: 'Przejazdy dłuższe niż {dist} zużywają średnio {cons}, co daje szacowany zasięg {range}.',
    longTripsDesc: 'Przejazdy dłuższe niż {dist} zużywają średnio {cons}.',
    longTrips: 'Długie przejazdy',
    weekendShorter: 'Przejazdy w dni robocze są {x} razy dłuższe niż w weekend ({weekday} wobec {weekend}).',
    weekendLonger: 'Przejazdy w weekend są {x} razy dłuższe niż w dni robocze ({weekend} wobec {weekday}).',
    weekendTrips: 'Przejazdy w weekend',
    trendRose: 'Zużycie wzrosło o {pct} w 90 dniach do {date} w porównaniu z poprzednimi 90 dniami.',
    trendFell: 'Zużycie spadło o {pct} w 90 dniach do {date} w porównaniu z poprzednimi 90 dniami.',
    trend: 'Trend zużycia',
    winterRangeDesc: 'Szacowany zasięg spada z {summer} latem do {winter} zimą.',
    winterRange: 'Zasięg zimą',
    shortTripsLess: 'Przejazdy krótsze niż {dist} zużywają o {pct} mniej energii na {unit} ({a} wobec {b}).',
    shortTripsMore: 'Przejazdy krótsze niż {dist} zużywają o {pct} więcej energii na {unit} ({a} wobec {b}).',
    shortTrips: 'Krótkie przejazdy',
    consumptionVsOfficial: 'Twoje zużycie względem {label}: {pct}',
    sweetSpot: 'Twój optymalny punkt wydajności',
    sweetSpotDesc: 'Przejazdy ze średnią prędkością {speed} są najoszczędniejsze: {cons}.',
    predictions: 'Prognozy i Przewidywania',
    notEnoughData: 'Za mało danych do prognoz. Dodaj więcej przejazdów (co najmniej 30 dni).',
    projectedAnnualDistance: 'Dystans Roczny',
    projectedAnnualTrips: 'Podróże Roczne',
    projectedAnnualCost: 'Oszczędności Roczne',
    dailyCommuter: 'Codzienny Dojazdowiec',
    dailyCommuterDesc: '{pct} przejazdów o znanej godzinie kończy się między 7:00 a 9:00 lub między 17:00 a 20:00.',
    vsPetrol: 'vs benzyna',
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
