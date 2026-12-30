// Chinese (Simplified) translations
export const zh = {
  // Language metadata
  _meta: {
    name: 'Chinese (Simplified)',
    nativeName: '简体中文',
    code: 'zh'
  },

  // Common
  common: {
    sampleTariff: '示例使用了一个示例谷电电价。',
    tripsWithoutConsumption: '没有能耗数据的行程：{n}。它们不计入能量、费用和 CO₂。',
    settings: '设置',
    cancel: '取消',
    close: '关闭',
    yes: '是',
    no: '否',
    error: '错误',
    success: '成功',
    loading: '加载中...',
    required: '必填',
    optional: '可选',
    trips: '行程',
    trip: '行程'
  },

  // Header
  header: {
    title: '保时捷EV洞察',
    subtitle: '电动车行程分析',
    localFirst: '本地优先',
    privacyFirst: '隐私优先',
    help: '帮助'
  },

  // Navigation tabs
  tabs: {
    overview: '概览',
    patterns: '模式',
    efficiency: '效率',
    costs: '成本',
    environmental: '环境',
    battery: '电池',
    insights: '洞察',
    myCar: '我的车'
  },

  // Welcome screen
  welcome: {
    title: '欢迎使用保时捷EV洞察',
    description: '上传您的保时捷互联CSV导出文件以分析您的驾驶模式。',
    uploadButton: '上传您的数据',
    sampleButton: '试用示例数据',
    privacyTitle: '隐私保护',
    privacyText: '您的行程文件在浏览器中本地处理。'
  },

  // Upload modal
  upload: {
    title: '上传电动车数据',
    mergeTitle: '添加更多数据',
    audiZip: '奥迪e-tron GT ZIP',
    audiZipAlt: '(myAudi导出)',
    audiZipDesc: '上传myAudi应用的ExportTrips ZIP文件',
    audiNoDataFile: 'ZIP中未找到行程数据。期望"Short-term memory.csv"或"Long-term memory.csv"。',
    audiParseError: '无法处理奥迪行程数据。请检查文件格式。',
    orPorsche: '或保时捷CSV',
    sinceStart: '自启动以来',
    sinceStartDesc: '单次行程',
    sinceCharge: '自充电以来',
    sinceChargeDesc: '充电周期',
    processButton: '处理数据',
    mergeButton: '合并数据',
    tripsCount: '{count}次行程',
    cyclesCount: '{count}个周期',
    modeReplace: '替换',
    modeMerge: '合并',
    mergeDesc: '将新行程添加到现有数据（重复项将被跳过）',
    mergeComplete: '数据合并成功',
    mergeStats: '已添加{new}次新行程（跳过{duplicates}个重复项）。总计：{total}次行程。'
  },

  // Porsche Connect
  porscheConnect: {
    title: 'Porsche Connect',
    subtitle: '来自您车辆的实时数据',
    checking: '正在检查连接...',
    loginDescription: '使用您的 Porsche ID 登录，直接从您的车辆同步行程数据。',
    email: 'Porsche ID（电子邮件）',
    password: '密码',
    login: '登录',
    loggingIn: '正在登录...',
    privacyNote: '您的登录信息会经过本应用的服务器发送给保时捷。本应用不会存储这些信息。',
    errorTitle: '连接错误',
    serverUnavailable: 'Porsche Connect 代理服务器未运行。请启动它以启用实时数据同步。',
    serverInstructions: '在终端中运行 "cd server && npm install && npm start"，然后重试。',
    syncComplete: '同步完成',
    syncMergeStats: '已添加 {new} 次新行程（跳过 {duplicates} 个重复项）。总计：{total} 次行程。',
    captchaDescription: '保时捷需要验证。请输入图片中显示的文字。',
    captchaLabel: '验证码',
    captchaPlaceholder: '输入上方显示的文字',
    verifyCaptcha: '验证',
    verifying: '验证中...',
    syncing: '正在同步行程数据...',
    newDataSynced: '新行程已同步！'
  },

  // Settings page
  settings: {
    gridSource: '来源：Ember，2025 年年均值',
    gridCo2: '电网 CO₂ (g/kWh)',
    customCountry: '自定义',
    country: '电网',
    environment: '环境',
    offPeakPrice: '谷电价格',
    offPeakEnd: '结束',
    offPeakStart: '开始',
    offPeakTariff: '谷电电价',
    chargingEfficiency: '充电效率 (%)',
    batteryPlaceholder: '可用 kWh',
    title: '设置',

    // Language & Units section
    languageAndUnits: '语言和单位',
    languageLabel: '显示语言',
    unitSystem: '单位制',
    currency: '货币',
    fuelConsumption: '燃油消耗',
    electricConsumption: '电能消耗',
    distanceUnit: '距离',
    speedUnit: '速度',
    pressureUnit: '轮胎压力',

    // Cost settings section
    costSettings: '成本设置',
    electricityPrice: '电费',
    petrolPrice: '汽油',
    petrolConsumption: '汽油消耗',

    // Vehicle settings section
    vehicleSettings: '车辆设置',
    vehicleModel: '保时捷电动车型号',
    selectVehicle: '选择您的车辆...',
    grossBattery: '电池总容量',
    usableBatterySpec: '可用电池容量',
    wltpRange: 'WLTP续航',
    wltpConsumption: 'WLTP能耗',
    epaRange: 'EPA续航',
    epaMpge: 'EPA能效',
    batteryCapacity: '可用电池容量 (kWh)',
    batteryCapacityHelp: '选择车辆时自动填充。如需要可手动修改。',

    // Vehicle notes
    vehicleNotesTitle: '车辆规格说明',
    noteWltp: '续航数据基于官方WLTP综合工况数据',
    noteEpa: '续航和能效基于美国EPA官方测试循环数据',
    noteMpge: '每加仑英里当量（33.7 kWh = 1加仑汽油）',
    notePb: 'PB = Performance Battery（小容量）',
    notePbPlus: 'PB+ = Performance Battery Plus（大容量）',
    noteJ11: '2020-2024款车型（第一代）',
    noteJ12: '2025+款车型（中期改款，续航提升约35%）',

    // Data management section
    dataManagement: '数据管理',
    uploadCsvFiles: '上传CSV文件',
    clearAllData: '清除所有数据',

    // Porsche Connect section
    porscheConnect: 'Porsche Connect',
    porscheConnected: '已连接到保时捷',
    porscheConnectDesc: '连接到保时捷服务器以自动同步您的行程数据。',
    connectToPorsche: '连接到保时捷',
    syncData: '同步行程数据',
    porscheLogout: '断开连接',

    // Backup & restore section
    backupRestore: '备份与恢复',
    downloadBackup: '下载备份',
    restoreBackup: '恢复备份',

    // Theme settings
    theme: '主题',
    themeAuto: '自动（系统）',
    themeLight: '浅色',
    themeDark: '深色',

    // Privacy notice
    privacyNoticeTitle: '数据本地存储',
    privacyNoticeText: '您导入的行程文件永不离开您的设备，也没有追踪。如果您使用车辆页面，来自保时捷的数据会经过本应用的服务器。服务器不会存储这些数据。'
  },

  // Confirm modal
  confirm: {
    clearDataTitle: '清除所有数据？',
    clearDataMessage: '此操作无法撤销。您的所有行程数据和设置将从此设备永久删除。',
    clearDataConfirm: '是的，清除数据',
    backupRestored: '备份恢复成功！'
  },

  // Overview tab
  overview: {
    vsPrevious30: '与之前 30 天相比',
    toDate: '截至 {date}',
    last30Days: '最近 30 天',
    totalTrips: '总行程',
    totalDistance: '总距离',
    totalEnergy: '总能耗',
    avgConsumption: '平均能耗',
    totalChargeCycles: '充电周期',
    tripsPerCharge: '每次充电行程',
    shortTrips: '短途行程',
    avgPerMonth: '月均',
    distanceAndTrips: '距离和行程',
    tripTypeDistribution: '行程类型分布'
  },

  // Patterns tab
  patterns: {
    weekdayVsWeekend: '工作日 vs 周末',
    avgTripDistanceByWeekday: '按星期的平均单次行程距离',
    distanceOverTime: '距离随时间变化',
    tripsPerHour: '每小时行程',
    tripsAndDistance: '每日行程和距离'
  },

  // Efficiency tab
  efficiency: {
    consumptionBySeason: '按季节能耗',
    bestEfficiency: '最佳效率',
    worstEfficiency: '最差效率',
    avgEfficiency: '平均效率',
    consumptionBySpeed: '按速度能耗',
    consumptionByTripType: '按行程类型能耗',
    consumptionTrend: '能耗趋势'
  },

  // Costs tab
  costs: {
    assumptions: '电：电网 {price}/kWh，充电效率 {efficiency}%。汽油：{petrolPrice}，{petrolConsumption}。',
    offPeakExplanation: '估算时，对同时具备这两项数据的交流充电使用您设置的电价，包括在外充电。假设从记录的开始时间起连续充电，中途没有暂停。',
    offPeakSessions: '交流充电：{n} 次，自 {date} 起',
    potentialSaving: '可节省',
    allOffPeakCost: '全部谷电时',
    estimatedCost: '估算费用',
    offPeakShare: '谷电占比',
    offPeakEstimate: '谷电估算',
    electricCost: '电费',
    petrolCost: '汽油等价',
    savings: '总节省',
    savingsRate: '节省率',
    fiveYearSavings: '5年节省',
    monthlyCost: '月度成本',
    electricVsPetrol: '电动 vs 汽油',
    savingsOverTime: '节省随时间变化',
    petrolEquivalent: '汽油等价'
  },

  // Environmental tab
  environmental: {
    assumptions: '电：{grid} g/kWh（{source}），充电效率 {efficiency}%。汽油：{petrol} kg/L，含燃料生产（{petrolSource}）。',
    co2Electric: 'CO₂（电动）',
    co2Petrol: 'CO₂（汽油）',
    co2Saved: '节省CO₂',
    co2SavedLabel: 'CO₂节省',
    treesEquivalent: '等效树木',
    reductionPercentage: '减少',
    litersAvoided: '避免汽油',
    emissionsComparison: '月度CO₂对比',
    carbonFootprint: '碳足迹',
    tonsCo2: '吨CO₂',
    vsElectric: 'vs 汽油',
    youProduced: '您的排放',
    petrolWouldProduce: '汽油排放',
    treesPerYear: '树/年',
    electricGrid: '电网',
    ifPetrol: '如果汽油'
  },

  // Battery tab
  battery: {
    chargeHistory: '充电记录',
    chargeSummary: '充电概览',
    chargeCurve: '充电功率随时间的变化',
    chargePower: '充电功率',
    chargeLevel: '电池电量',
    startLevel: '开始电量',
    endLevel: '结束电量',
    averagePower: '平均功率',
    peakPower: '峰值功率',
    plugIn: '插入充电枪',
    chargeStart: '开始充电',
    chargeEnd: '结束充电',
    plugOut: '拔出充电枪',
    chargeDuration: '实际充电时长',
    noChargeChart: '本次充电未提供功率或电池电量数据。',
    inferredSessions: '没有类型的充电（功率不超过 22 kW，计为交流充电）：{n}',
    sessionEnergyNote: '每次充电的电量按平均功率乘以实际充电时长计算。',
    reportedEnergyNote: '方括号内为保时捷报告的总电量。',
    reportedEnergyTip: '该总电量来自保时捷 API，可能有误。它可能高于按所报告的功率和充电时长所能达到的电量。',
    capacitiesDriven: '次电池容量的行驶',
    estimated: '估算',
    since: '自 {date} 起',
    acSessions: '交流充电次数',
    typicalSession: '典型交流充电',
    charging: '充电',
    rangeBySeason: '按季节续航',
    chooseModelForRange: '选择车型以估算续航',
    chooseModelForOfficial: '选择车型以与官方数值比较',
    realWorldRange: '实际续航',
    energyPerTrip: '每次行程能耗',
    distancePerCharge: '每次充电距离',
    batteryPerTrip: '每次行程电量',
    consumptionVsOfficial: '与官方对比',
    chargesPerWeek: '每周充电次数',
    energyPerCharge: '每次充电能量',
    chargingLosses: '充电损耗',
    fullCycles: '完整周期',
    winterRange: '冬季续航',
    summerRange: '夏季续航',
    socUsedPerCycle: '每周期SOC使用',
    vsOfficialRange: 'vs 官方',
  },

  // Insights tab
  insights: {
    shortTripsHow: '比较 {short} 以内的行程与 {short} 及以上的行程。每组的能耗为总能量除以总里程。每组需要 5 次行程和 {min} 有能耗数据。相差 10% 或以上时显示。',
    winterRangeHow: '续航 = 可用电池 ÷ 该季节的能耗。夏季为 6 至 8 月，冬季为 12 至 2 月，南半球相反。每个季节需要 5 次行程和 {min} 有能耗数据。冬季至少低 10% 时显示。',
    trendHow: '截至最后一次行程的 90 天能耗与之前 90 天相比，均为能量 ÷ 里程。需要 180 个记录天数，且每个时段有 {min} 有能耗数据。变化 5% 或以上时显示。',
    weekendHow: '周六和周日的平均单次行程里程与周一至周五相比。每边需要 5 次行程。一边至少是另一边的 1.5 倍时显示。',
    longTripsHow: '所有 {long} 及以上且有能耗数据的行程的能量 ÷ 里程。需要 3 次这样的行程。续航为可用电池除以该能耗。',
    sweetSpotHow: '按平均速度将行程分组，取能耗最低的一组。每组需要 5 次行程和 {min} 有能耗数据。低于您的总体平均值时显示。',
    dailyCommuterHow: '有时间记录的行程中，在 7:00–9:00 或 17:00–20:00 之间结束的比例。超过 30% 时显示。',
    chargingSessionsHow: '来自您 Porsche 账户的交流充电，以及没有类型且功率不超过 22 kW 的充电。典型充电为能量的中位数。谷电：假设每次充电从开始时起以恒定功率持续其净充电时间；落在您时段内的 kWh 计为谷电。需要 3 次充电。',
    drivingProfileHow: '根据您的平均单次行程里程：{urban} 以内为{urbanName}，{mixed} 以内为{mixedName}，否则为{highwayName}。',
    consumptionVsOfficialHow: '您的平均能耗（有能耗数据的行程的能量 ÷ 里程）与您车型的官方 {label} 能耗相比。',
    predictionsHow: '记录天数从第一次到最后一次行程，不含超过 30 天的空档。一年 = 您的总量 ÷ 记录天数 × 365。能量使用您的平均能耗，电网用电加上充电损耗，费用和节省使用您的价格。未来 30 天来自最近 90 天。',
    shortHistoryNote: '已记录天数：{days}。少于 30 天时，预测的可靠性较低。',
    coverageNote: '平均能耗来自已记录里程的 {pct}。',
    fiveYearNote: '假设价格和驾驶习惯不变',
    next30Days: '未来 30 天',
    gridElectricity: '电网用电',
    drivingEnergy: '行驶能量',
    projectedAnnualElectricCost: '年度电费',
    adviceRoofBox: '不用时拆下车顶箱和行李架。',
    adviceTyres: '保持胎压为车门标签上的数值。',
    adviceSeatHeating: '天冷时使用座椅和方向盘加热。',
    advicePrecondition: '在插着充电线时预调节。',
    advice80: '日常充到 80%，长途前充到 100%。',
    generalAdviceNote: '通用建议，并非基于您的数据。',
    generalAdvice: '通用建议',
    tipChargingTimer: '把充电定时设在谷电时段。',
    tipSeatHeating: '先用座椅和方向盘加热，再用车厢暖风。',
    tipPrecondition: '在插着充电线时预调节车辆。',
    tipCombineShortTrips: '把短途行程合并成一次。',
    offPeakShareDesc: '您约 {share} 的交流充电在谷电时段。全部在谷电时段约可节省 {saving}。',
    chargingSessionsDesc: '一次典型的交流充电补充 {energy}。',
    chargingSessions: '交流充电',
    longTripsRangeDesc: '超过 {dist} 的行程平均能耗为 {cons}，估算续航 {range}。',
    longTripsDesc: '超过 {dist} 的行程平均能耗为 {cons}。',
    longTrips: '长途行程',
    weekendShorter: '工作日行程是周末行程的 {x} 倍长（{weekday} 对 {weekend}）。',
    weekendLonger: '周末行程是工作日行程的 {x} 倍长（{weekend} 对 {weekday}）。',
    weekendTrips: '周末行程',
    trendRose: '截至 {date} 的 90 天能耗比之前 90 天上升了 {pct}。',
    trendFell: '截至 {date} 的 90 天能耗比之前 90 天下降了 {pct}。',
    trend: '能耗趋势',
    winterRangeDesc: '您的估算续航从夏季的 {summer} 降到冬季的 {winter}。',
    winterRange: '冬季续航',
    shortTripsLess: '{dist} 以内的行程每{unit}少用 {pct} 的能量（{a} 对 {b}）。',
    shortTripsMore: '{dist} 以内的行程每{unit}多用 {pct} 的能量（{a} 对 {b}）。',
    shortTrips: '短途行程',
    consumptionVsOfficial: '您的能耗与 {label} 相比：{pct}',
    sweetSpot: '您的效率甜蜜点',
    sweetSpotDesc: '平均速度为 {speed} 的行程最节能：{cons}。',
    predictions: '预测与展望',
    notEnoughData: '数据不足，无法预测。请添加更多行程（至少 30 天）。',
    projectedAnnualDistance: '年度距离',
    projectedAnnualTrips: '年度行程',
    projectedAnnualCost: '年度节省',
    dailyCommuter: '日常通勤者',
    dailyCommuterDesc: '有时间记录的行程中，{pct} 在 7:00–9:00 或 17:00–20:00 之间结束。',
    vsPetrol: 'vs 汽油',
  },

  // Time view selector
  timeView: {
    day: '日',
    week: '周',
    month: '月'
  },

  // Days of week
  days: {
    mon: '周一',
    tue: '周二',
    wed: '周三',
    thu: '周四',
    fri: '周五',
    sat: '周六',
    sun: '周日',
    monday: '星期一',
    tuesday: '星期二',
    wednesday: '星期三',
    thursday: '星期四',
    friday: '星期五',
    saturday: '星期六',
    sunday: '星期日'
  },

  // Months
  months: {
    jan: '1月',
    feb: '2月',
    mar: '3月',
    apr: '4月',
    may: '5月',
    jun: '6月',
    jul: '7月',
    aug: '8月',
    sep: '9月',
    oct: '10月',
    nov: '11月',
    dec: '12月'
  },

  // Seasons
  seasons: {
    spring: '春季',
    summer: '夏季',
    autumn: '秋季',
    winter: '冬季'
  },

  // Footer
  footer: {
    tagline: '保时捷EV行程洞察 • 本地优先 • 隐私优先 • 行程文件保留在您的设备上',
    developedBy: '开发者'
  },

  // Unit systems
  unitSystems: {
    metric: '公制 (km, L)',
    imperial_uk: '英制UK (mi, mpg)',
    imperial_us: '英制US (mi, mpg)'
  },

  // Chart labels
  charts: {
    distance: '距离',
    trips: '行程',
    consumption: '能耗',
    savings: '节省',
    average: '平均',
    total: '总计',
    best: '最佳',
    worst: '最差'
  },

  // Trip types
  tripTypes: {
    micro: '微型',
    short: '短途',
    medium: '中途',
    long: '长途',
    veryLong: '超长途'
  },

  // Driving profiles
  drivingProfiles: {
    urbanCommuter: '城市通勤',
    mixedUse: '混合使用',
    highwayCruiser: '高速巡航',
    weekendDriver: '周末驾驶',
    efficientDriver: '高效驾驶'
  },

  // My Car tab
  myCar: {
    noDataTitle: '未连接车辆',
    noDataDesc: '连接到Porsche Connect以查看您的车辆信息。',
    connectButton: '连接到保时捷',
    selectVehicle: '选择车辆',
    vehiclePhotos: '车辆照片',
    lastKnownLocation: '最后已知位置',
    locationUnavailable: '位置数据不可用',
    openInMaps: '在地图中打开',
    heading: '朝向',
    batteryLevel: '电池电量',
    estimatedRange: '预计续航',
    totalMileage: '总里程',
    electricRange: '电动续航',
    vehicleDetails: '车辆详情',
    model: '型号',
    year: '年份',
    generation: '代系',
    steering: '方向盘',
    leftHandDrive: '左舵',
    rightHandDrive: '右舵',
    locked: '已锁定',
    unlocked: '已解锁',
    lastUpdated: '最后更新',
    frontView: '前视图',
    sideView: '侧视图',
    rearView: '后视图',
    topView: '俯视图',
    tirePressure: '轮胎气压',
    tireFL: '左前',
    tireFR: '右前',
    tireRL: '左后',
    tireRR: '右后',
    charging: '充电',
    chargingStatus: '充电中',
    notCharging: '未充电',
    chargeTo: '至',
    doneAt: '完成时间 {time}'
  }
};
