// Portuguese translations
export const pt = {
  // Language metadata
  _meta: {
    name: 'Portuguese',
    nativeName: 'Português',
    code: 'pt'
  },

  // Common
  common: {
    settings: 'Definições',
    cancel: 'Cancelar',
    close: 'Fechar',
    back: 'Voltar',
    yes: 'Sim',
    no: 'Não',
    error: 'Erro',
    success: 'Sucesso',
    loading: 'A carregar...',
    required: 'Obrigatório',
    optional: 'Opcional',
    trips: 'viagens',
    trip: 'viagem',
    retry: 'Tentar novamente'
  },

  // Header
  header: {
    title: 'Porsche EV Insights',
    subtitle: 'Análise de Viagens EV',
    localFirst: 'LOCAL',
    privacyFirst: 'PRIVACIDADE',
    help: 'AJUDA'
  },

  // Navigation tabs
  tabs: {
    overview: 'Visão Geral',
    patterns: 'Padrões',
    efficiency: 'Eficiência',
    costs: 'Custos',
    environmental: 'Ambiental',
    battery: 'Bateria',
    insights: 'Análises',
    myCar: 'O Meu Carro'
  },

  // Welcome screen
  welcome: {
    title: 'Bem-vindo ao Porsche EV Insights',
    description: 'Conecte-se ao Porsche Connect ou carregue os seus ficheiros CSV para analisar os seus padrões de condução.',
    connectButton: 'Conectar ao Porsche',
    connectDesc: 'Dados em tempo real do Porsche Connect',
    uploadButton: 'Carregar Ficheiros CSV',
    sampleButton: 'Experimentar Dados de Exemplo',
    privacyTitle: 'Privacidade Protegida',
    privacyText: 'Os seus ficheiros de viagem são processados localmente no navegador.'
  },

  // Porsche Connect integration
  porscheConnect: {
    title: 'Porsche Connect',
    subtitle: 'Dados em tempo real do seu veículo',
    checking: 'A verificar ligação...',
    loginDescription: 'Inicie sessão com o seu Porsche ID para sincronizar dados de viagens diretamente do seu veículo.',
    email: 'Porsche ID (Email)',
    password: 'Palavra-passe',
    login: 'Iniciar Sessão',
    loggingIn: 'A iniciar sessão...',
    privacyNote: 'As suas credenciais passam pelo servidor desta aplicação até à Porsche. A aplicação não as guarda.',
    errorTitle: 'Erro de Ligação',
    serverUnavailable: 'O servidor proxy Porsche Connect não está em execução. Por favor inicie-o para ativar a sincronização de dados.',
    serverInstructions: 'Execute "cd server && npm install && npm start" no terminal e tente novamente.',
    syncComplete: 'Sincronização Completa',
    syncMergeStats: 'Adicionadas {new} novas viagens ({duplicates} duplicadas ignoradas). Total: {total} viagens.',
    captchaDescription: 'A Porsche requer verificação. Por favor introduza o texto mostrado na imagem abaixo.',
    captchaLabel: 'Código de Verificação',
    captchaPlaceholder: 'Introduza o texto mostrado acima',
    verifyCaptcha: 'Verificar',
    verifying: 'A verificar...',
    // Auto-sync
    syncing: 'A sincronizar dados...',
    newDataSynced: 'Novas viagens sincronizadas!'
  },

  // Upload modal
  upload: {
    title: 'Carregar Dados EV',
    mergeTitle: 'Adicionar Mais Dados',
    audiZip: 'Audi e-tron GT ZIP',
    audiZipAlt: '(exportação myAudi)',
    audiZipDesc: 'Carregue o ficheiro ZIP ExportTrips da app myAudi',
    audiNoDataFile: 'Nenhum dado de viagem encontrado no ZIP. Esperado "Short-term memory.csv" ou "Long-term memory.csv".',
    audiParseError: 'Não foi possível processar os dados de viagem Audi. Por favor verifique o formato do ficheiro.',
    orPorsche: 'ou CSV Porsche',
    sinceStart: 'Desde o Início',
    sinceStartDesc: 'Viagens individuais',
    sinceCharge: 'Desde o Carregamento',
    sinceChargeDesc: 'Ciclos de carga',
    processButton: 'Processar Dados',
    mergeButton: 'Juntar Dados',
    tripsCount: '{count} viagens',
    cyclesCount: '{count} ciclos',
    modeReplace: 'Substituir',
    modeMerge: 'Juntar',
    replaceDesc: 'Substituir todos os dados existentes pelos novos ficheiros',
    mergeDesc: 'Adicionar novas viagens aos dados existentes (duplicados serão ignorados)',
    mergeComplete: 'Dados Juntados com Sucesso',
    mergeStats: 'Adicionadas {new} novas viagens ({duplicates} duplicados ignorados). Total: {total} viagens.'
  },

  // Settings page
  settings: {
    title: 'Definições',

    // Language & Units section
    languageAndUnits: 'Idioma e Unidades',
    languageLabel: 'Idioma de Exibição',
    unitSystem: 'Sistema de Unidades',
    currency: 'Moeda',
    fuelConsumption: 'Consumo de Combustível',
    electricConsumption: 'Consumo Elétrico',
    distanceUnit: 'Distância',
    speedUnit: 'Velocidade',
    pressureUnit: 'Pressão dos Pneus',

    // Cost settings section
    costSettings: 'Definições de Custo',
    electricityPrice: 'Eletricidade',
    petrolPrice: 'Gasolina',
    petrolConsumption: 'Consumo de Gasolina',

    // Vehicle settings section
    vehicleSettings: 'Definições do Veículo',
    vehicleModel: 'Modelo Porsche EV',
    selectVehicle: 'Selecione o seu veículo...',
    grossBattery: 'Bateria Bruta',
    usableBatterySpec: 'Bateria Útil',
    wltpRange: 'Autonomia WLTP',
    wltpConsumption: 'Consumo WLTP',
    epaRange: 'Autonomia EPA',
    epaMpge: 'Eficiência EPA',
    batteryCapacity: 'Capacidade Útil da Bateria (kWh)',
    batteryCapacityHelp: 'Preenchido automaticamente ao selecionar um veículo. Pode alterar manualmente se necessário.',

    // Vehicle notes
    vehicleNotesTitle: 'Notas sobre Especificações',
    noteWltp: 'Valores de autonomia baseados em dados oficiais do ciclo combinado WLTP',
    noteEpa: 'Autonomia e eficiência baseadas em dados oficiais do ciclo de teste EPA dos EUA',
    noteMpge: 'Milhas por galão equivalente (33,7 kWh = 1 galão de gasolina)',
    notePb: 'PB = Performance Battery (menor)',
    notePbPlus: 'PB+ = Performance Battery Plus (maior)',
    noteJ11: 'Modelos 2020-2024 (primeira geração)',
    noteJ12: 'Modelos 2025+ (atualização com ~35% mais autonomia)',

    // Data management section
    dataManagement: 'Gestão de Dados',
    uploadCsvFiles: 'Carregar Ficheiros CSV',
    clearAllData: 'Limpar Todos os Dados',

    // Porsche Connect section
    porscheConnect: 'Porsche Connect',
    porscheConnected: 'Ligado ao Porsche',
    porscheConnectDesc: 'Ligue-se aos servidores Porsche para sincronizar automaticamente os dados das suas viagens.',
    connectToPorsche: 'Ligar ao Porsche',
    syncData: 'Sincronizar Dados',
    porscheLogout: 'Desligar',

    // Backup & restore section
    backupRestore: 'Backup e Restauro',
    downloadBackup: 'Descarregar Backup',
    restoreBackup: 'Restaurar Backup',

    // Theme settings
    theme: 'Tema',
    themeAuto: 'Auto (Sistema)',
    themeLight: 'Claro',
    themeDark: 'Escuro',

    // Privacy notice
    privacyNoticeTitle: 'Dados Armazenados Localmente',
    privacyNoticeText: 'Os ficheiros de viagem que importa nunca saem do seu dispositivo e não há rastreamento. Se usar o separador do seu carro, os dados da Porsche passam pelo servidor desta aplicação. O servidor não os guarda.'
  },

  // Confirm modal
  confirm: {
    clearDataTitle: 'Limpar Todos os Dados?',
    clearDataMessage: 'Esta ação não pode ser desfeita. Todos os seus dados de viagem e definições serão permanentemente removidos deste dispositivo.',
    clearDataConfirm: 'Sim, Limpar Dados',
    backupRestored: 'Backup restaurado com sucesso!'
  },

  // Overview tab
  overview: {
    totalTrips: 'Total de Viagens',
    totalDistance: 'Distância Total',
    totalEnergy: 'Energia Total',
    avgConsumption: 'Consumo Médio',
    totalChargeCycles: 'Ciclos de Carga',
    tripsPerCharge: 'Viagens/Carga',
    shortTrips: 'Viagens Curtas',
    avgPerMonth: 'Média/Mês',
    distanceAndTrips: 'Distância e Viagens',
    tripTypeDistribution: 'Distribuição por Tipo de Viagem'
  },

  // Patterns tab
  patterns: {
    monthlyTrends: 'Tendências Mensais',
    weekdayVsWeekend: 'Dia de Semana vs Fim de Semana',
    avgDistancePerDay: 'Distância Média por Dia',
    distanceOverTime: 'Distância ao Longo do Tempo',
    tripsPerHour: 'Viagens por Hora',
    tripsAndDistance: 'Viagens e Distância por Dia'
  },

  // Efficiency tab
  efficiency: {
    bestEfficiency: 'Melhor Eficiência',
    worstEfficiency: 'Pior Eficiência',
    avgEfficiency: 'Eficiência Média',
    efficiencyTrend: 'Tendência de Eficiência',
    optimalSpeed: 'Velocidade Ótima',
    consumptionBySpeed: 'Consumo por Velocidade',
    consumptionByTripType: 'Consumo por Tipo de Viagem',
    consumptionTrend: 'Tendência de Consumo'
  },

  // Costs tab
  costs: {
    electricCost: 'Custo Elétrico',
    petrolCost: 'Equivalente Gasolina',
    savings: 'Poupança Total',
    savingsRate: 'Taxa de Poupança',
    fiveYearSavings: 'Poupança em 5 Anos',
    monthlyCost: 'Custo Mensal',
    electricVsPetrol: 'Elétrico vs Gasolina',
    savingsOverTime: 'Poupança ao Longo do Tempo',
    petrolEquivalent: 'Equivalente Gasolina'
  },

  // Environmental tab
  environmental: {
    co2Electric: 'CO₂ Elétrico',
    co2Petrol: 'CO₂ Gasolina',
    co2Saved: 'CO₂ Poupado',
    co2SavedLabel: 'CO₂ Poupado',
    treesEquivalent: 'Equivalente em Árvores',
    reductionPercentage: 'Redução',
    litersAvoided: 'Gasolina Evitada',
    emissionsComparison: 'Comparação de Emissões Mensais',
    carbonFootprint: 'Pegada de Carbono',
    tonsCo2: 'ton CO₂',
    vsElectric: 'vs gasolina',
    youProduced: 'Suas Emissões',
    petrolWouldProduce: 'Gasolina Emitiria',
    treesPerYear: 'árvores/ano',
    electricGrid: 'rede elétrica',
    ifPetrol: 'se gasolina'
  },

  // Battery tab
  battery: {
    realWorldRange: 'Autonomia Real',
    energyPerTrip: 'Energia por Viagem',
    tripsPerCharge: 'Viagens/Bateria Cheia',
    distancePerCharge: 'Distância por Carga',
    batteryPerTrip: 'Bateria por Viagem',
    consumptionVsOfficial: 'vs Oficial',
    seasonalVariation: 'Variação Sazonal',
    chargesPerWeek: 'Cargas por Semana',
    energyPerCharge: 'Energia/Carga',
    chargingLosses: 'Perdas de Carregamento',
    offPeakSavings: 'Poupança Fora de Pico',
    fullCycles: 'Ciclos Completos',
    batteryHealth: 'Saúde da Bateria',
    winterRange: 'Autonomia no Inverno',
    summerRange: 'Autonomia no Verão',
    socUsedPerCycle: 'SOC Usado/Ciclo',
    potentialSavings: 'Poupança Potencial',
    vsOfficialRange: 'vs Oficial',
    chargingOptimization: 'Otimização de Carregamento'
  },

  // Insights tab
  insights: {
    shortTripsDesc: '{pct}% das viagens são inferiores a {dist}. Viagens curtas usam {diff}% mais energia por {unit}. Considere combinar tarefas.',
    weekendTripperDesc: 'Viagens de sábado têm em média {satDist} vs {weekdayDist} em dias de semana. Viagens mais longas são mais eficientes!',
    winterDrop: 'Dicas de Inverno',
    winterDropDesc: 'O consumo de inverno é {pct}% superior ao verão ({winter} vs {summer}). Use aquecimento de bancos em vez de climatização.',
    sweetSpot: 'O Seu Ponto Ideal de Eficiência',
    sweetSpotDesc: 'Melhor eficiência a {speed} ({cons}). Isto é {pct}% melhor que a sua média.',
    optimalCharging: 'Frequência de Carregamento Ótima',
    optimalChargingDesc: 'Média de {trips} viagens por carga é saudável para longevidade da bateria. Continue assim!',
    frequentCharging: 'Carregamento Frequente',
    frequentChargingDesc: 'Carrega após {trips} viagens em média. Considere carregar menos frequentemente para saúde da bateria.',
    efficiencyRating: 'Classificação de Eficiência',
    recommendations: 'Recomendações Personalizadas',
    predictions: 'Projeções e Previsões',
    notEnoughData: 'Dados insuficientes para projeções. Adicione mais viagens (pelo menos 1 mês) para ver estimativas anuais e sazonais.',
    projectedAnnualDistance: 'Distância Anual',
    projectedAnnualTrips: 'Viagens Anuais',
    projectedAnnualEnergy: 'Energia Anual',
    projectedAnnualCost: 'Poupança Anual',
    competitorComparison: 'Comparação EV',
    dailyCommuter: 'Viajante Habitual',
    dailyCommuterDesc: '{pct}% das suas viagens são durante horários típicos de trabalho (7-8h, 17-19h). Considere pré-aquecer enquanto ligado para poupar energia.',
    shortTripsHighUsage: 'Uso Elevado de Viagens Curtas',
    weekendTripperTitle: 'Viajante de Fim de Semana',
    nextMonthForecast: 'Previsão Próximo Mês',
    seasonalPrediction: 'Previsão Sazonal',
    summer: 'Verão',
    winter: 'Inverno',
    // Recommendation strings
    vsPetrol: 'vs gasolina',
    chargingRecDaily: '80% diário, 100% para viagens longas',
    chargingRecPrecondition: 'Pré-aquecer enquanto ligado',
    efficiencyRecCombine: 'Combinar viagens curtas',
    efficiencyRecEcoMode: 'Eco na cidade, normal na autoestrada',
    winterRecSeats: 'Usar aquecimento dos bancos/volante',
    winterRecGarage: 'Estacionar na garagem se possível',
    winterRecPreheat: 'Pré-aquecer enquanto carrega',
    efficiencyTarget: 'Objetivo: {target} (-5%)'
  },

  // Time view selector
  timeView: {
    day: 'Dia',
    week: 'Semana',
    month: 'Mês'
  },

  // Days of week
  days: {
    mon: 'Seg',
    tue: 'Ter',
    wed: 'Qua',
    thu: 'Qui',
    fri: 'Sex',
    sat: 'Sáb',
    sun: 'Dom',
    monday: 'Segunda',
    tuesday: 'Terça',
    wednesday: 'Quarta',
    thursday: 'Quinta',
    friday: 'Sexta',
    saturday: 'Sábado',
    sunday: 'Domingo'
  },

  // Months
  months: {
    jan: 'Jan',
    feb: 'Fev',
    mar: 'Mar',
    apr: 'Abr',
    may: 'Mai',
    jun: 'Jun',
    jul: 'Jul',
    aug: 'Ago',
    sep: 'Set',
    oct: 'Out',
    nov: 'Nov',
    dec: 'Dez'
  },

  // Seasons
  seasons: {
    spring: 'Primavera',
    summer: 'Verão',
    autumn: 'Outono',
    winter: 'Inverno'
  },

  // Footer
  footer: {
    tagline: 'Porsche EV Trips Insights • Local-first • Privacy-first • Os ficheiros de viagem ficam no seu dispositivo',
    developedBy: 'Desenvolvido por'
  },

  // Unit systems
  unitSystems: {
    metric: 'Métrico (km, L)',
    imperial_uk: 'Imperial UK (mi, mpg)',
    imperial_us: 'Imperial US (mi, mpg)'
  },

  // Chart labels
  charts: {
    distance: 'Distância',
    trips: 'Viagens',
    consumption: 'Consumo',
    savings: 'Poupança',
    efficiency: 'Eficiência',
    average: 'Média',
    total: 'Total',
    best: 'Melhor',
    worst: 'Pior'
  },

  // Trip types
  tripTypes: {
    micro: 'Micro',
    short: 'Curta',
    medium: 'Média',
    long: 'Longa',
    veryLong: 'Muito Longa'
  },

  // Benchmark / Comparison
  benchmark: {
    yourVehicle: 'O Seu Veículo',
    yourTaycan: 'O Seu Taycan',
    yourTaycanCT: 'O Seu Taycan Cross Turismo',
    yourTaycanST: 'O Seu Taycan Sport Turismo',
    yourMacan: 'O Seu Macan Electric',
    yourCayenne: 'O Seu Cayenne Electric',
    yourEtronGT: 'O Seu e-tron GT',
    yourPorsche: 'O Seu Porsche',
    average: 'Média',
    avg: 'Méd',
    comparison: 'Comparação',
    betterThan: 'melhor que',
    worseThan: 'pior que',
    similar: 'Semelhante a',
    avgTaycan: 'Taycan Méd',
    avgPorsche: 'Porsche Méd',
    avgWltp: 'WLTP méd'
  },

  // Driving profiles
  drivingProfiles: {
    urbanCommuter: 'Pendular Urbano',
    mixedUse: 'Utilização Mista',
    highwayCruiser: 'Viajante de Autoestrada',
    weekendDriver: 'Condutor de Fim de Semana',
    efficientDriver: 'Condutor Eficiente'
  },

  // My Car tab
  myCar: {
    noDataTitle: 'Nenhum Veículo Conectado',
    selectVehicle: 'Selecionar Veículo',
    noDataDesc: 'Conecte ao Porsche Connect para ver as informações do seu veículo.',
    connectButton: 'Conectar ao Porsche',
    vehiclePhotos: 'Fotos do Veículo',
    lastKnownLocation: 'Última Localização Conhecida',
    locationUnavailable: 'Dados de localização indisponíveis',
    openInMaps: 'Abrir no Mapa',
    heading: 'Direção',
    batteryLevel: 'Nível da Bateria',
    estimatedRange: 'Autonomia Estimada',
    totalMileage: 'Quilometragem Total',
    electricRange: 'Autonomia Elétrica',
    vehicleDetails: 'Detalhes do Veículo',
    model: 'Modelo',
    year: 'Ano',
    generation: 'Geração',
    steering: 'Volante',
    leftHandDrive: 'Volante à Esquerda',
    rightHandDrive: 'Volante à Direita',
    locked: 'Trancado',
    unlocked: 'Destrancado',
    lastUpdated: 'Última atualização',
    frontView: 'Vista Frontal',
    sideView: 'Vista Lateral',
    rearView: 'Vista Traseira',
    topView: 'Vista Superior',
    tirePressure: 'Pressão dos Pneus',
    tireFL: 'DE',
    tireFR: 'DD',
    tireRL: 'TE',
    tireRR: 'TD',
    charging: 'Carregamento',
    chargingStatus: 'A carregar',
    notCharging: 'Não a carregar',
    chargeTo: 'Até',
    doneAt: 'Concluído às {time}'
  }
};
