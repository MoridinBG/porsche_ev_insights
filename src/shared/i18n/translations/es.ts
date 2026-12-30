// Spanish translations
export const es = {
  // Language metadata
  _meta: {
    name: 'Spanish',
    nativeName: 'Español',
    code: 'es'
  },

  // Common
  common: {
    sampleTariff: 'El ejemplo usa una tarifa valle de ejemplo.',
    tripsWithoutConsumption: 'Viajes sin datos de consumo: {n}. Quedan fuera de la energía, el coste y el CO₂.',
    settings: 'Configuración',
    cancel: 'Cancelar',
    close: 'Cerrar',
    yes: 'Sí',
    no: 'No',
    error: 'Error',
    success: 'Éxito',
    loading: 'Cargando...',
    required: 'Requerido',
    optional: 'Opcional',
    trips: 'viajes',
    trip: 'viaje'
  },

  // Header
  header: {
    title: 'Porsche EV Insights',
    subtitle: 'Análisis de Viajes EV',
    localFirst: 'LOCAL',
    privacyFirst: 'PRIVACIDAD',
    help: 'AYUDA'
  },

  // Navigation tabs
  tabs: {
    overview: 'Resumen',
    patterns: 'Patrones',
    efficiency: 'Eficiencia',
    costs: 'Costos',
    environmental: 'Ambiental',
    battery: 'Batería',
    insights: 'Análisis',
    myCar: 'Mi Coche'
  },

  // Welcome screen
  welcome: {
    title: 'Bienvenido a Porsche EV Insights',
    description: 'Sube tus exportaciones CSV de Porsche Connect para analizar tus patrones de conducción.',
    uploadButton: 'Subir tus datos',
    sampleButton: 'Probar datos de ejemplo',
    privacyTitle: 'Privacidad protegida',
    privacyText: 'Tus archivos de viaje se procesan localmente en tu navegador.'
  },

  // Upload modal
  upload: {
    title: 'Subir datos EV',
    mergeTitle: 'Añadir más datos',
    audiZip: 'Audi e-tron GT ZIP',
    audiZipAlt: '(exportación myAudi)',
    audiZipDesc: 'Sube el archivo ZIP ExportTrips de la app myAudi',
    audiNoDataFile: 'No se encontraron datos de viaje en el ZIP. Se esperaba "Short-term memory.csv" o "Long-term memory.csv".',
    audiParseError: 'No se pudieron procesar los datos de viaje de Audi. Por favor verifica el formato del archivo.',
    orPorsche: 'o CSV Porsche',
    sinceStart: 'Desde el inicio',
    sinceStartDesc: 'Viajes individuales',
    sinceCharge: 'Desde la carga',
    sinceChargeDesc: 'Ciclos de carga',
    processButton: 'Procesar datos',
    mergeButton: 'Fusionar datos',
    tripsCount: '{count} viajes',
    cyclesCount: '{count} ciclos',
    modeReplace: 'Reemplazar',
    modeMerge: 'Fusionar',
    mergeDesc: 'Añadir nuevos viajes a los datos existentes (se omitirán duplicados)',
    mergeComplete: 'Datos fusionados correctamente',
    mergeStats: 'Se añadieron {new} viajes nuevos ({duplicates} duplicados omitidos). Total: {total} viajes.'
  },

  // Porsche Connect
  porscheConnect: {
    title: 'Porsche Connect',
    subtitle: 'Datos en vivo de tu vehículo',
    checking: 'Comprobando conexión...',
    loginDescription: 'Inicia sesión con tu Porsche ID para sincronizar datos de viaje directamente desde tu vehículo.',
    email: 'Porsche ID (Email)',
    password: 'Contraseña',
    login: 'Iniciar sesión',
    loggingIn: 'Iniciando sesión...',
    privacyNote: 'Tus credenciales pasan por el servidor de esta aplicación hacia Porsche. La aplicación no las almacena.',
    errorTitle: 'Error de conexión',
    serverUnavailable: 'El servidor proxy de Porsche Connect no está ejecutándose. Por favor inícialo para habilitar la sincronización de datos en vivo.',
    serverInstructions: 'Ejecuta "cd server && npm install && npm start" en tu terminal, luego intenta de nuevo.',
    syncComplete: 'Sincronización completada',
    syncMergeStats: 'Añadidos {new} nuevos viajes ({duplicates} duplicados omitidos). Total: {total} viajes.',
    captchaDescription: 'Porsche requiere verificación. Por favor introduce el texto mostrado en la imagen.',
    captchaLabel: 'Código de verificación',
    captchaPlaceholder: 'Introduce el texto mostrado arriba',
    verifyCaptcha: 'Verificar',
    verifying: 'Verificando...',
    syncing: 'Sincronizando datos de viaje...',
    newDataSynced: '¡Nuevos viajes sincronizados!'
  },

  // Settings page
  settings: {
    gridSource: 'Fuente: Ember, media anual de 2025',
    gridCo2: 'CO₂ de la red (g/kWh)',
    customCountry: 'Personalizado',
    country: 'Red eléctrica',
    environment: 'Medio ambiente',
    offPeakPrice: 'Precio valle',
    offPeakEnd: 'Fin',
    offPeakStart: 'Inicio',
    offPeakTariff: 'Tarifa valle',
    chargingEfficiency: 'Eficiencia de carga (%)',
    batteryPlaceholder: 'kWh útiles',
    title: 'Configuración',

    // Language & Units section
    languageAndUnits: 'Idioma y unidades',
    languageLabel: 'Idioma de visualización',
    unitSystem: 'Sistema de unidades',
    currency: 'Moneda',
    fuelConsumption: 'Consumo de combustible',
    electricConsumption: 'Consumo eléctrico',
    distanceUnit: 'Distancia',
    speedUnit: 'Velocidad',
    pressureUnit: 'Presión de neumáticos',

    // Cost settings section
    costSettings: 'Configuración de costos',
    electricityPrice: 'Electricidad',
    petrolPrice: 'Gasolina',
    petrolConsumption: 'Consumo de gasolina',

    // Vehicle settings section
    vehicleSettings: 'Configuración del vehículo',
    vehicleModel: 'Modelo Porsche EV',
    selectVehicle: 'Selecciona tu vehículo...',
    grossBattery: 'Batería Bruta',
    usableBatterySpec: 'Batería Útil',
    wltpRange: 'Autonomía WLTP',
    wltpConsumption: 'Consumo WLTP',
    epaRange: 'Autonomía EPA',
    epaMpge: 'Eficiencia EPA',
    batteryCapacity: 'Capacidad de batería útil (kWh)',
    batteryCapacityHelp: 'Se rellena automáticamente al seleccionar un vehículo. Puedes modificarlo manualmente.',

    // Vehicle notes
    vehicleNotesTitle: 'Notas sobre especificaciones',
    noteWltp: 'Los valores de autonomía se basan en datos oficiales del ciclo combinado WLTP',
    noteEpa: 'Autonomía y eficiencia basadas en datos oficiales del ciclo de prueba EPA de EE.UU.',
    noteMpge: 'Millas por galón equivalente (33,7 kWh = 1 galón de gasolina)',
    notePb: 'PB = Performance Battery (menor)',
    notePbPlus: 'PB+ = Performance Battery Plus (mayor)',
    noteJ11: 'Modelos 2020-2024 (primera generación)',
    noteJ12: 'Modelos 2025+ (actualización con ~35% más autonomía)',

    // Data management section
    dataManagement: 'Gestión de datos',
    uploadCsvFiles: 'Subir archivos CSV',
    clearAllData: 'Borrar todos los datos',

    // Porsche Connect section
    porscheConnect: 'Porsche Connect',
    porscheConnected: 'Conectado a Porsche',
    porscheConnectDesc: 'Conéctate a los servidores de Porsche para sincronizar automáticamente tus datos de viaje.',
    connectToPorsche: 'Conectar con Porsche',
    syncData: 'Sincronizar datos de viaje',
    porscheLogout: 'Desconectar',

    // Backup & restore section
    backupRestore: 'Copia de seguridad y restauración',
    downloadBackup: 'Descargar copia',
    restoreBackup: 'Restaurar copia',

    // Theme settings
    theme: 'Tema',
    themeAuto: 'Auto (Sistema)',
    themeLight: 'Claro',
    themeDark: 'Oscuro',

    // Privacy notice
    privacyNoticeTitle: 'Datos almacenados localmente',
    privacyNoticeText: 'Los archivos de viaje que importas nunca salen de tu dispositivo y no hay rastreo. Si usas la pestaña de tu coche, los datos de Porsche pasan por el servidor de esta aplicación. El servidor no los almacena.'
  },

  // Confirm modal
  confirm: {
    clearDataTitle: '¿Borrar todos los datos?',
    clearDataMessage: 'Esta acción no se puede deshacer. Todos tus datos de viaje y configuración serán eliminados permanentemente de este dispositivo.',
    clearDataConfirm: 'Sí, borrar datos',
    backupRestored: '¡Copia restaurada exitosamente!'
  },

  // Overview tab
  overview: {
    vsPrevious30: 'Cambio respecto a los 30 días anteriores',
    toDate: 'hasta el {date}',
    last30Days: 'Últimos 30 días',
    totalTrips: 'Total de viajes',
    totalDistance: 'Distancia total',
    totalEnergy: 'Energía total',
    avgConsumption: 'Consumo promedio',
    totalChargeCycles: 'Ciclos de carga',
    tripsPerCharge: 'Viajes/Carga',
    shortTrips: 'Viajes Cortos',
    avgPerMonth: 'Prom/Mes',
    distanceAndTrips: 'Distancia y Viajes',
    tripTypeDistribution: 'Distribución por Tipo de Viaje'
  },

  // Patterns tab
  patterns: {
    weekdayVsWeekend: 'Semana vs Fin de semana',
    avgTripDistanceByWeekday: 'Distancia media por viaje según el día',
    distanceOverTime: 'Distancia en el tiempo',
    tripsPerHour: 'Viajes por Hora',
    tripsAndDistance: 'Viajes y Distancia por Día'
  },

  // Efficiency tab
  efficiency: {
    consumptionBySeason: 'Consumo por estación',
    bestEfficiency: 'Mejor Eficiencia',
    worstEfficiency: 'Peor Eficiencia',
    avgEfficiency: 'Eficiencia Promedio',
    consumptionBySpeed: 'Consumo por Velocidad',
    consumptionByTripType: 'Consumo por Tipo de Viaje',
    consumptionTrend: 'Tendencia de Consumo'
  },

  // Costs tab
  costs: {
    assumptions: 'Electricidad: {price}/kWh de la red, eficiencia de carga {efficiency} %. Gasolina: {petrolPrice}, {petrolConsumption}.',
    offPeakExplanation: 'Se aplica su tarifa a las cargas AC con ambos datos, incluso fuera de casa. Se supone que la carga se realizó sin pausas desde el inicio indicado.',
    offPeakSessions: 'Cargas AC: {n}, desde el {date}',
    potentialSaving: 'Ahorro posible',
    allOffPeakCost: 'Todo en horario valle',
    estimatedCost: 'Coste estimado',
    offPeakShare: 'Parte en horario valle',
    offPeakEstimate: 'Estimación de tarifa valle',
    electricCost: 'Costo eléctrico',
    petrolCost: 'Equivalente gasolina',
    savings: 'Ahorro total',
    savingsRate: 'Tasa de ahorro',
    fiveYearSavings: 'Ahorro en 5 años',
    monthlyCost: 'Costo Mensual',
    electricVsPetrol: 'Eléctrico vs Gasolina',
    savingsOverTime: 'Ahorro en el Tiempo',
    petrolEquivalent: 'Equivalente Gasolina'
  },

  // Environmental tab
  environmental: {
    assumptions: 'Electricidad: {grid} g/kWh ({source}), eficiencia de carga {efficiency} %. Gasolina: {petrol} kg/L con la producción del combustible ({petrolSource}).',
    co2Electric: 'CO₂ Eléctrico',
    co2Petrol: 'CO₂ Gasolina',
    co2Saved: 'CO₂ ahorrado',
    co2SavedLabel: 'CO₂ Ahorrado',
    treesEquivalent: 'Equivalente en árboles',
    reductionPercentage: 'Reducción',
    litersAvoided: 'Gasolina evitada',
    emissionsComparison: 'Comparación de Emisiones Mensuales',
    carbonFootprint: 'Huella de Carbono',
    tonsCo2: 'ton CO₂',
    vsElectric: 'vs gasolina',
    youProduced: 'Tus Emisiones',
    petrolWouldProduce: 'Gasolina Emitiría',
    treesPerYear: 'árboles/año',
    electricGrid: 'red eléctrica',
    ifPetrol: 'si gasolina'
  },

  // Battery tab
  battery: {
    chargeHistory: 'Historial de carga',
    chargeSummary: 'Resumen de la sesión',
    chargeCurve: 'Potencia de carga a lo largo del tiempo',
    chargePower: 'Potencia de carga',
    chargeLevel: 'Nivel de batería',
    startLevel: 'Nivel inicial',
    endLevel: 'Nivel final',
    averagePower: 'Potencia media',
    peakPower: 'Potencia máxima',
    plugIn: 'Conexión',
    chargeStart: 'Inicio de la carga',
    chargeEnd: 'Fin de la carga',
    plugOut: 'Desconexión',
    chargeDuration: 'Tiempo de carga',
    noChargeChart: 'No se recibieron datos de potencia ni de nivel de batería para esta sesión.',
    inferredSessions: 'Cargas sin tipo, contadas como AC porque su potencia fue de 22 kW como máximo: {n}.',
    sessionEnergyNote: 'La energía de cada sesión se calcula multiplicando la potencia media por el tiempo de carga efectivo.',
    reportedEnergyNote: 'Entre corchetes se muestra el total indicado por Porsche.',
    reportedEnergyTip: 'Este total procede de la API de Porsche y puede ser incorrecto. Puede superar lo que permiten la potencia y el tiempo de carga indicados.',
    capacitiesDriven: 'capacidades de batería recorridas',
    estimated: 'estimado',
    since: 'desde el {date}',
    acSessions: 'Cargas AC',
    typicalSession: 'Carga AC típica',
    charging: 'Carga',
    rangeBySeason: 'Autonomía por estación',
    chooseModelForRange: 'Elija su modelo para estimar la autonomía',
    chooseModelForOfficial: 'Elija su modelo para comparar con los valores oficiales',
    realWorldRange: 'Autonomía Real',
    energyPerTrip: 'Energía por viaje',
    distancePerCharge: 'Distancia por carga',
    batteryPerTrip: 'Batería por viaje',
    consumptionVsOfficial: 'vs Oficial',
    chargesPerWeek: 'Cargas por semana',
    energyPerCharge: 'Energía/Carga',
    chargingLosses: 'Pérdidas de carga',
    fullCycles: 'Ciclos completos',
    winterRange: 'Autonomía Invierno',
    summerRange: 'Autonomía Verano',
    socUsedPerCycle: 'SOC Usado/Ciclo',
    vsOfficialRange: 'vs Oficial',
  },

  // Insights tab
  insights: {
    shortTripsHow: 'Compara los viajes de menos de {short} con los de {short} o más. El consumo de cada grupo es su energía total dividida por su distancia total. Cada grupo necesita 5 viajes y {min} con consumo. Aparece con una diferencia del 10 % o más.',
    winterRangeHow: 'Autonomía = batería útil ÷ consumo de la estación. El verano va de junio a agosto y el invierno de diciembre a febrero, al revés al sur del ecuador. Cada estación necesita 5 viajes y {min} con consumo. Aparece si el invierno queda al menos un 10 % por debajo.',
    trendHow: 'El consumo de los 90 días hasta el último viaje frente a los 90 días anteriores, cada uno como energía ÷ distancia. Necesita 180 días registrados y {min} con consumo en cada periodo. Aparece con un cambio del 5 % o más.',
    weekendHow: 'La distancia media por viaje el sábado y el domingo frente a lunes a viernes. Necesita 5 viajes en cada lado. Aparece si un lado es al menos 1,5 veces el otro.',
    longTripsHow: 'Energía ÷ distancia de todos los viajes de {long} o más con consumo. Necesita 3 viajes así. La autonomía divide la batería útil entre ese consumo.',
    sweetSpotHow: 'Agrupa los viajes por su velocidad media y toma el grupo con el menor consumo. Un grupo necesita 5 viajes y {min} con consumo. Aparece si está por debajo de su media general.',
    dailyCommuterHow: 'La parte de los viajes con hora conocida que terminan entre las 7:00 y las 9:00 o entre las 17:00 y las 20:00. Aparece por encima del 30 %.',
    chargingSessionsHow: 'De las cargas AC de su cuenta Porsche y de las cargas sin tipo de 22 kW como máximo. La carga típica es la mediana de la energía. Tarifa valle: se supone que cada carga se hace a potencia constante desde su inicio durante su tiempo neto; sus kWh dentro de su franja cuentan como valle. Necesita 3 cargas.',
    drivingProfileHow: 'Según su distancia media por viaje: menos de {urban} {urbanName}, menos de {mixed} {mixedName}, si no {highwayName}.',
    consumptionVsOfficialHow: 'Su consumo medio (energía ÷ distancia de los viajes con consumo) frente al consumo oficial {label} de su modelo.',
    predictionsHow: 'Los días registrados van del primer al último viaje, sin los huecos de más de 30 días. Un año = sus totales ÷ días registrados × 365. La energía usa su consumo medio, la electricidad de la red añade las pérdidas de carga, y el coste y el ahorro usan sus precios. Los próximos 30 días salen de los últimos 90 días.',
    shortHistoryNote: 'Días registrados: {days}. Con menos de 30 días, las proyecciones son menos fiables.',
    coverageNote: 'Consumo medio a partir del {pct} de la distancia registrada.',
    fiveYearNote: 'Si los precios y la conducción no cambian',
    next30Days: 'Próximos 30 días',
    gridElectricity: 'Electricidad de la red',
    drivingEnergy: 'Energía de conducción',
    projectedAnnualElectricCost: 'Coste anual de electricidad',
    adviceRoofBox: 'Quite el cofre y las barras de techo cuando no los use.',
    adviceTyres: 'Mantenga la presión de los neumáticos en el valor de la etiqueta de la puerta.',
    adviceSeatHeating: 'Con frío, use la calefacción del asiento y del volante.',
    advicePrecondition: 'Preacondicione mientras el coche está enchufado.',
    advice80: 'Cargue al 80 % en el día a día y al 100 % antes de viajes largos.',
    generalAdviceNote: 'Consejos generales, no basados en sus datos.',
    generalAdvice: 'Consejos generales',
    tipChargingTimer: 'Programe la carga para el horario valle.',
    tipSeatHeating: 'Use la calefacción del asiento y del volante antes que la del habitáculo.',
    tipPrecondition: 'Preacondicione el coche mientras está enchufado.',
    tipCombineShortTrips: 'Junte los viajes cortos en uno solo.',
    offPeakShareDesc: 'Alrededor del {share} de su carga AC fue en horario valle. Todo en valle le habría ahorrado unos {saving}.',
    chargingSessionsDesc: 'Una carga AC típica añade {energy}.',
    chargingSessions: 'Carga AC',
    longTripsRangeDesc: 'Los viajes de más de {dist} consumen de media {cons}, una autonomía estimada de {range}.',
    longTripsDesc: 'Los viajes de más de {dist} consumen de media {cons}.',
    longTrips: 'Viajes largos',
    weekendShorter: 'Los viajes de entre semana son {x} veces más largos que los del fin de semana ({weekday} frente a {weekend}).',
    weekendLonger: 'Los viajes del fin de semana son {x} veces más largos que los de entre semana ({weekend} frente a {weekday}).',
    weekendTrips: 'Viajes de fin de semana',
    trendRose: 'El consumo subió un {pct} en los 90 días hasta el {date}, frente a los 90 días anteriores.',
    trendFell: 'El consumo bajó un {pct} en los 90 días hasta el {date}, frente a los 90 días anteriores.',
    trend: 'Tendencia de consumo',
    winterRangeDesc: 'Su autonomía estimada baja de {summer} en verano a {winter} en invierno.',
    winterRange: 'Autonomía en invierno',
    shortTripsLess: 'Los viajes de menos de {dist} usan un {pct} menos de energía por {unit} ({a} frente a {b}).',
    shortTripsMore: 'Los viajes de menos de {dist} usan un {pct} más de energía por {unit} ({a} frente a {b}).',
    shortTrips: 'Viajes cortos',
    consumptionVsOfficial: 'Su consumo frente a {label}: {pct}',
    sweetSpot: 'Tu punto óptimo de eficiencia',
    sweetSpotDesc: 'Los viajes con una velocidad media de {speed} son los más eficientes: {cons}.',
    predictions: 'Proyecciones y Pronósticos',
    notEnoughData: 'No hay datos suficientes para las proyecciones. Añada más viajes (al menos 30 días).',
    projectedAnnualDistance: 'Distancia Anual',
    projectedAnnualTrips: 'Viajes Anuales',
    projectedAnnualCost: 'Ahorro Anual',
    dailyCommuter: 'Viajero Diario',
    dailyCommuterDesc: 'El {pct} de sus viajes con hora conocida termina entre las 7:00 y las 9:00 o entre las 17:00 y las 20:00.',
    vsPetrol: 'vs gasolina',
  },

  // Time view selector
  timeView: {
    day: 'Día',
    week: 'Semana',
    month: 'Mes'
  },

  // Days of week
  days: {
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mié',
    thu: 'Jue',
    fri: 'Vie',
    sat: 'Sáb',
    sun: 'Dom',
    monday: 'Lunes',
    tuesday: 'Martes',
    wednesday: 'Miércoles',
    thursday: 'Jueves',
    friday: 'Viernes',
    saturday: 'Sábado',
    sunday: 'Domingo'
  },

  // Months
  months: {
    jan: 'Ene',
    feb: 'Feb',
    mar: 'Mar',
    apr: 'Abr',
    may: 'May',
    jun: 'Jun',
    jul: 'Jul',
    aug: 'Ago',
    sep: 'Sep',
    oct: 'Oct',
    nov: 'Nov',
    dec: 'Dic'
  },

  // Seasons
  seasons: {
    spring: 'Primavera',
    summer: 'Verano',
    autumn: 'Otoño',
    winter: 'Invierno'
  },

  // Footer
  footer: {
    tagline: 'Porsche EV Trips Insights • Local • Privacidad • Los archivos de viaje permanecen en tu dispositivo',
    developedBy: 'Desarrollado por'
  },

  // Unit systems
  unitSystems: {
    metric: 'Métrico (km, L)',
    imperial_uk: 'Imperial UK (mi, mpg)',
    imperial_us: 'Imperial US (mi, mpg)'
  },

  // Chart labels
  charts: {
    distance: 'Distancia',
    trips: 'Viajes',
    consumption: 'Consumo',
    savings: 'Ahorro',
    average: 'Promedio',
    total: 'Total',
    best: 'Mejor',
    worst: 'Peor'
  },

  // Trip types
  tripTypes: {
    micro: 'Micro',
    short: 'Corto',
    medium: 'Medio',
    long: 'Largo',
    veryLong: 'Muy Largo'
  },

  // Driving profiles
  drivingProfiles: {
    urbanCommuter: 'Viajero Urbano',
    mixedUse: 'Uso Mixto',
    highwayCruiser: 'Viajero de Autopista',
    weekendDriver: 'Conductor de Fin de Semana',
    efficientDriver: 'Conductor Eficiente'
  },

  // My Car tab
  myCar: {
    noDataTitle: 'Ningún vehículo conectado',
    noDataDesc: 'Conéctate a Porsche Connect para ver la información de tu vehículo.',
    connectButton: 'Conectar a Porsche',
    selectVehicle: 'Seleccionar vehículo',
    vehiclePhotos: 'Fotos del vehículo',
    lastKnownLocation: 'Última ubicación conocida',
    locationUnavailable: 'Datos de ubicación no disponibles',
    openInMaps: 'Abrir en Mapas',
    heading: 'Dirección',
    batteryLevel: 'Nivel de batería',
    estimatedRange: 'Autonomía estimada',
    totalMileage: 'Kilometraje total',
    electricRange: 'Autonomía eléctrica',
    vehicleDetails: 'Detalles del vehículo',
    model: 'Modelo',
    year: 'Año',
    generation: 'Generación',
    steering: 'Dirección',
    leftHandDrive: 'Volante a la izquierda',
    rightHandDrive: 'Volante a la derecha',
    locked: 'Bloqueado',
    unlocked: 'Desbloqueado',
    lastUpdated: 'Última actualización',
    frontView: 'Vista frontal',
    sideView: 'Vista lateral',
    rearView: 'Vista trasera',
    topView: 'Vista superior',
    tirePressure: 'Presión de Neumáticos',
    tireFL: 'DI',
    tireFR: 'DD',
    tireRL: 'TI',
    tireRR: 'TD',
    charging: 'Carga',
    chargingStatus: 'Cargando',
    notCharging: 'No cargando',
    chargeTo: 'A',
    doneAt: 'Listo a las {time}'
  }
};
