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
    sampleTariff: 'O exemplo usa uma tarifa de vazio fictícia.',
    tripsWithoutConsumption: 'Viagens sem dados de consumo: {n}. Ficam fora da energia, do custo e do CO₂.',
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
    mergeDesc: 'Adicionar novas viagens aos dados existentes (duplicados serão ignorados)',
    mergeComplete: 'Dados Juntados com Sucesso',
    mergeStats: 'Adicionadas {new} novas viagens ({duplicates} duplicados ignorados). Total: {total} viagens.'
  },

  // Settings page
  settings: {
    gridSource: 'Fonte: Ember, média anual de 2025',
    gridCo2: 'CO₂ da rede (g/kWh)',
    customCountry: 'Personalizado',
    country: 'Rede elétrica',
    environment: 'Ambiente',
    offPeakPrice: 'Preço de vazio',
    offPeakEnd: 'Fim',
    offPeakStart: 'Início',
    offPeakTariff: 'Tarifa de vazio',
    chargingEfficiency: 'Eficiência de carregamento (%)',
    batteryPlaceholder: 'kWh úteis',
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
    vsPrevious30: 'Variação face aos 30 dias anteriores',
    toDate: 'até {date}',
    last30Days: 'Últimos 30 dias',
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
    weekdayVsWeekend: 'Dia de Semana vs Fim de Semana',
    avgTripDistanceByWeekday: 'Distância média por viagem por dia da semana',
    distanceOverTime: 'Distância ao Longo do Tempo',
    tripsPerHour: 'Viagens por Hora',
    tripsAndDistance: 'Viagens e Distância por Dia'
  },

  // Efficiency tab
  efficiency: {
    consumptionBySeason: 'Consumo por estação',
    bestEfficiency: 'Melhor Eficiência',
    worstEfficiency: 'Pior Eficiência',
    avgEfficiency: 'Eficiência Média',
    consumptionBySpeed: 'Consumo por Velocidade',
    consumptionByTripType: 'Consumo por Tipo de Viagem',
    consumptionTrend: 'Tendência de Consumo'
  },

  // Costs tab
  costs: {
    assumptions: 'Eletricidade: {price}/kWh da rede, eficiência de carregamento {efficiency}%. Gasolina: {petrolPrice}, {petrolConsumption}.',
    offPeakExplanation: 'A estimativa aplica a sua tarifa aos carregamentos AC com ambos os dados, mesmo fora de casa. Assume-se que o carregamento decorreu sem pausas desde a hora de início indicada.',
    offPeakSessions: 'Carregamentos AC: {n}, desde {date}',
    potentialSaving: 'Poupança possível',
    allOffPeakCost: 'Tudo em vazio',
    estimatedCost: 'Custo estimado',
    offPeakShare: 'Parte em vazio',
    offPeakEstimate: 'Estimativa de vazio',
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
    assumptions: 'Eletricidade: {grid} g/kWh ({source}), eficiência de carregamento {efficiency}%. Gasolina: {petrol} kg/L incluindo a produção do combustível ({petrolSource}).',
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
    chargeHistory: 'Histórico de carregamentos',
    chargeSummary: 'Resumo da sessão',
    chargeCurve: 'Potência de carregamento ao longo do tempo',
    chargePower: 'Potência de carregamento',
    chargeLevel: 'Nível da bateria',
    startLevel: 'Nível inicial',
    endLevel: 'Nível final',
    averagePower: 'Potência média',
    peakPower: 'Potência de pico',
    plugIn: 'Ligação do cabo',
    chargeStart: 'Início do carregamento',
    chargeEnd: 'Fim do carregamento',
    plugOut: 'Desligação do cabo',
    chargeDuration: 'Tempo de carregamento',
    noChargeChart: 'Não foram recebidos dados de potência nem do nível da bateria para esta sessão.',
    inferredSessions: 'Carregamentos sem tipo, contados como AC porque a potência foi no máximo 22 kW: {n}.',
    sessionEnergyNote: 'A energia de cada sessão é a potência média multiplicada pelo tempo efetivo de carregamento.',
    reportedEnergyNote: 'O total indicado pela Porsche aparece entre parênteses retos.',
    reportedEnergyTip: 'Este total vem da API da Porsche e pode estar errado. Pode ser superior ao que a potência e o tempo de carregamento indicados permitem.',
    capacitiesDriven: 'capacidades de bateria percorridas',
    estimated: 'estimado',
    since: 'desde {date}',
    acSessions: 'Carregamentos AC',
    typicalSession: 'Carregamento AC típico',
    charging: 'Carregamento',
    rangeBySeason: 'Autonomia por estação',
    chooseModelForRange: 'Escolha o seu modelo para estimar a autonomia',
    chooseModelForOfficial: 'Escolha o seu modelo para comparar com os valores oficiais',
    realWorldRange: 'Autonomia Real',
    energyPerTrip: 'Energia por Viagem',
    distancePerCharge: 'Distância por Carga',
    batteryPerTrip: 'Bateria por Viagem',
    consumptionVsOfficial: 'vs Oficial',
    chargesPerWeek: 'Cargas por Semana',
    energyPerCharge: 'Energia/Carga',
    chargingLosses: 'Perdas de Carregamento',
    fullCycles: 'Ciclos Completos',
    winterRange: 'Autonomia no Inverno',
    summerRange: 'Autonomia no Verão',
    socUsedPerCycle: 'SOC Usado/Ciclo',
    vsOfficialRange: 'vs Oficial',
  },

  // Insights tab
  insights: {
    shortTripsHow: 'Compara as viagens com menos de {short} com as de {short} ou mais. O consumo de cada grupo é a sua energia total a dividir pela sua distância total. Cada grupo precisa de 5 viagens e {min} com consumo. Aparece com uma diferença de 10% ou mais.',
    winterRangeHow: 'Autonomia = bateria útil ÷ consumo da estação. O verão vai de junho a agosto e o inverno de dezembro a fevereiro, ao contrário a sul do equador. Cada estação precisa de 5 viagens e {min} com consumo. Aparece se o inverno for pelo menos 10% mais baixo.',
    trendHow: 'O consumo dos 90 dias até à última viagem face aos 90 dias anteriores, cada um como energia ÷ distância. Precisa de 180 dias registados e {min} com consumo em cada período. Aparece com uma variação de 5% ou mais.',
    weekendHow: 'A distância média por viagem ao sábado e domingo face a segunda a sexta. Precisa de 5 viagens de cada lado. Aparece se um lado for pelo menos 1,5 vezes o outro.',
    longTripsHow: 'Energia ÷ distância de todas as viagens de {long} ou mais com consumo. Precisa de 3 viagens assim. A autonomia divide a bateria útil por esse consumo.',
    sweetSpotHow: 'Agrupa as viagens pela velocidade média e escolhe o grupo com o menor consumo. Um grupo precisa de 5 viagens e {min} com consumo. Aparece se estiver abaixo da sua média geral.',
    dailyCommuterHow: 'A parte das viagens com hora conhecida que terminam entre as 7:00 e as 9:00 ou entre as 17:00 e as 20:00. Aparece acima de 30%.',
    chargingSessionsHow: 'Dos carregamentos AC da sua conta Porsche e dos carregamentos sem tipo até 22 kW. O carregamento típico é a mediana da energia. Vazio: assume-se que cada carregamento decorre a potência constante desde o início durante o seu tempo líquido; os seus kWh dentro do período contam como vazio. Precisa de 3 carregamentos.',
    drivingProfileHow: 'Pela sua distância média por viagem: menos de {urban} {urbanName}, menos de {mixed} {mixedName}, caso contrário {highwayName}.',
    consumptionVsOfficialHow: 'O seu consumo médio (energia ÷ distância das viagens com consumo) face ao consumo oficial {label} do seu modelo.',
    predictionsHow: 'Os dias registados vão da primeira à última viagem, sem os intervalos de mais de 30 dias. Um ano = os seus totais ÷ dias registados × 365. A energia usa o seu consumo médio, a eletricidade da rede soma as perdas de carregamento, e o custo e a poupança usam os seus preços. Os próximos 30 dias vêm dos últimos 90 dias.',
    shortHistoryNote: 'Dias registados: {days}. Com menos de 30 dias, as projeções são menos fiáveis.',
    coverageNote: 'Consumo médio a partir de {pct} da distância registada.',
    fiveYearNote: 'Se os preços e a condução se mantiverem',
    next30Days: 'Próximos 30 dias',
    gridElectricity: 'Eletricidade da rede',
    drivingEnergy: 'Energia de condução',
    projectedAnnualElectricCost: 'Custo anual de eletricidade',
    adviceRoofBox: 'Retire a mala e as barras de tejadilho quando não as usa.',
    adviceTyres: 'Mantenha a pressão dos pneus no valor da etiqueta da porta.',
    adviceSeatHeating: 'Com frio, use o aquecimento dos bancos e do volante.',
    advicePrecondition: 'Pré-climatize enquanto o carro está ligado à tomada.',
    advice80: 'Carregue até 80% no dia a dia e até 100% antes de viagens longas.',
    generalAdviceNote: 'Conselhos gerais, não baseados nos seus dados.',
    generalAdvice: 'Conselhos gerais',
    tipChargingTimer: 'Programe o carregamento para o período de vazio.',
    tipSeatHeating: 'Use o aquecimento dos bancos e do volante antes do aquecimento do habitáculo.',
    tipPrecondition: 'Pré-climatize o carro enquanto está ligado à tomada.',
    tipCombineShortTrips: 'Junte as viagens curtas numa só.',
    offPeakShareDesc: 'Cerca de {share} do seu carregamento AC foi em vazio. Tudo em vazio teria poupado cerca de {saving}.',
    chargingSessionsDesc: 'Um carregamento AC típico acrescenta {energy}.',
    chargingSessions: 'Carregamento AC',
    longTripsRangeDesc: 'As viagens com mais de {dist} gastam em média {cons}, uma autonomia estimada de {range}.',
    longTripsDesc: 'As viagens com mais de {dist} gastam em média {cons}.',
    longTrips: 'Viagens longas',
    weekendShorter: 'As viagens nos dias úteis são {x} vezes mais longas do que ao fim de semana ({weekday} vs {weekend}).',
    weekendLonger: 'As viagens ao fim de semana são {x} vezes mais longas do que nos dias úteis ({weekend} vs {weekday}).',
    weekendTrips: 'Viagens ao fim de semana',
    trendRose: 'O consumo subiu {pct} nos 90 dias até {date}, face aos 90 dias anteriores.',
    trendFell: 'O consumo desceu {pct} nos 90 dias até {date}, face aos 90 dias anteriores.',
    trend: 'Tendência de consumo',
    winterRangeDesc: 'A sua autonomia estimada desce de {summer} no verão para {winter} no inverno.',
    winterRange: 'Autonomia no inverno',
    shortTripsLess: 'As viagens com menos de {dist} gastam menos {pct} de energia por {unit} ({a} vs {b}).',
    shortTripsMore: 'As viagens com menos de {dist} gastam mais {pct} de energia por {unit} ({a} vs {b}).',
    shortTrips: 'Viagens curtas',
    consumptionVsOfficial: 'O seu consumo face a {label}: {pct}',
    sweetSpot: 'O Seu Ponto Ideal de Eficiência',
    sweetSpotDesc: 'As viagens com velocidade média de {speed} são as mais eficientes: {cons}.',
    predictions: 'Projeções e Previsões',
    notEnoughData: 'Dados insuficientes para projeções. Adicione mais viagens (pelo menos 30 dias).',
    projectedAnnualDistance: 'Distância Anual',
    projectedAnnualTrips: 'Viagens Anuais',
    projectedAnnualCost: 'Poupança Anual',
    dailyCommuter: 'Viajante Habitual',
    dailyCommuterDesc: '{pct} das suas viagens com hora conhecida terminam entre as 7:00 e as 9:00 ou entre as 17:00 e as 20:00.',
    vsPetrol: 'vs gasolina',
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
