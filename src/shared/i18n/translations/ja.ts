// Japanese translations
export const ja = {
  // Language metadata
  _meta: {
    name: 'Japanese',
    nativeName: '日本語',
    code: 'ja'
  },

  // Common
  common: {
    settings: '設定',
    cancel: 'キャンセル',
    close: '閉じる',
    yes: 'はい',
    no: 'いいえ',
    error: 'エラー',
    success: '成功',
    loading: '読み込み中...',
    required: '必須',
    optional: 'オプション',
    trips: 'トリップ',
    trip: 'トリップ'
  },

  // Header
  header: {
    title: 'ポルシェEVインサイト',
    subtitle: 'EVトリップ分析',
    localFirst: 'ローカル優先',
    privacyFirst: 'プライバシー優先',
    help: 'ヘルプ'
  },

  // Navigation tabs
  tabs: {
    overview: '概要',
    patterns: 'パターン',
    efficiency: '効率',
    costs: 'コスト',
    environmental: '環境',
    battery: 'バッテリー',
    insights: 'インサイト',
    myCar: 'マイカー'
  },

  // Welcome screen
  welcome: {
    title: 'ポルシェEVインサイトへようこそ',
    description: 'ポルシェコネクトのCSVエクスポートをアップロードして、運転パターンを分析します。',
    uploadButton: 'データをアップロード',
    sampleButton: 'サンプルデータを試す',
    privacyTitle: 'プライバシー保護',
    privacyText: 'トリップファイルはブラウザ内でローカル処理されます。'
  },

  // Upload modal
  upload: {
    title: 'EVデータをアップロード',
    mergeTitle: 'データを追加',
    audiZip: 'アウディe-tron GT ZIP',
    audiZipAlt: '(myAudiエクスポート)',
    audiZipDesc: 'myAudiアプリからExportTrips ZIPファイルをアップロード',
    audiNoDataFile: 'ZIPにトリップデータが見つかりません。"Short-term memory.csv"または"Long-term memory.csv"が必要です。',
    audiParseError: 'アウディのトリップデータを処理できません。ファイル形式を確認してください。',
    orPorsche: 'またはポルシェCSV',
    sinceStart: '開始から',
    sinceStartDesc: '個別トリップ',
    sinceCharge: '充電から',
    sinceChargeDesc: '充電サイクル',
    processButton: 'データを処理',
    mergeButton: 'データを統合',
    tripsCount: '{count}トリップ',
    cyclesCount: '{count}サイクル',
    modeReplace: '置換',
    modeMerge: '統合',
    replaceDesc: '既存のデータをすべて新しいファイルで置き換える',
    mergeDesc: '既存のデータに新しいトリップを追加（重複はスキップ）',
    mergeComplete: 'データの統合が完了しました',
    mergeStats: '{new}件の新しいトリップを追加（{duplicates}件の重複をスキップ）。合計：{total}トリップ。'
  },

  // Porsche Connect
  porscheConnect: {
    title: 'Porsche Connect',
    subtitle: '車両からのライブデータ',
    checking: '接続を確認中...',
    loginDescription: 'Porsche IDでサインインして、車両から直接トリップデータを同期します。',
    email: 'Porsche ID（メール）',
    password: 'パスワード',
    login: 'サインイン',
    loggingIn: 'サインイン中...',
    privacyNote: 'ログイン情報はこのアプリのサーバーを経由してPorscheに送信されます。アプリは保存しません。',
    errorTitle: '接続エラー',
    serverUnavailable: 'Porsche Connectプロキシサーバーが実行されていません。ライブデータ同期を有効にするには起動してください。',
    serverInstructions: 'ターミナルで "cd server && npm install && npm start" を実行してから、再試行してください。',
    syncComplete: '同期完了',
    syncMergeStats: '{new}件の新しいトリップを追加（{duplicates}件の重複をスキップ）。合計: {total}件。',
    captchaDescription: 'Porscheは認証を必要としています。画像に表示されているテキストを入力してください。',
    captchaLabel: '認証コード',
    captchaPlaceholder: '上に表示されているテキストを入力',
    verifyCaptcha: '認証',
    verifying: '認証中...',
    syncing: 'トリップデータを同期中...',
    newDataSynced: '新しいトリップを同期しました！'
  },

  // Settings page
  settings: {
    title: '設定',

    // Language & Units section
    languageAndUnits: '言語と単位',
    languageLabel: '表示言語',
    unitSystem: '単位系',
    currency: '通貨',
    fuelConsumption: '燃費',
    electricConsumption: '電費',
    distanceUnit: '距離',
    speedUnit: '速度',
    pressureUnit: 'タイヤ空気圧',

    // Cost settings section
    costSettings: 'コスト設定',
    electricityPrice: '電気',
    petrolPrice: 'ガソリン',
    petrolConsumption: 'ガソリン消費',

    // Vehicle settings section
    vehicleSettings: '車両設定',
    vehicleModel: 'ポルシェEVモデル',
    selectVehicle: '車両を選択...',
    grossBattery: '総バッテリー容量',
    usableBatterySpec: '使用可能容量',
    wltpRange: 'WLTP航続距離',
    wltpConsumption: 'WLTP消費',
    epaRange: 'EPA航続距離',
    epaMpge: 'EPA効率',
    batteryCapacity: '使用可能バッテリー容量 (kWh)',
    batteryCapacityHelp: '車両選択時に自動入力。手動で変更可能。',

    // Vehicle notes
    vehicleNotesTitle: '車両仕様に関する注記',
    noteWltp: '航続距離は公式WLTPコンバインドサイクルデータに基づく',
    noteEpa: '航続距離と効率は米国EPA公式テストサイクルデータに基づく',
    noteMpge: 'マイル/ガロン相当（33.7 kWh = ガソリン1ガロン）',
    notePb: 'PB = Performance Battery（小型）',
    notePbPlus: 'PB+ = Performance Battery Plus（大型）',
    noteJ11: '2020-2024年モデル（第1世代）',
    noteJ12: '2025年以降モデル（マイナーチェンジで約35%航続距離向上）',

    // Data management section
    dataManagement: 'データ管理',
    uploadCsvFiles: 'CSVファイルをアップロード',
    clearAllData: 'すべてのデータを消去',

    // Porsche Connect section
    porscheConnect: 'Porsche Connect',
    porscheConnected: 'Porscheに接続済み',
    porscheConnectDesc: 'Porscheサーバーに接続して、トリップデータを自動的に同期します。',
    connectToPorsche: 'Porscheに接続',
    syncData: 'トリップデータを同期',
    porscheLogout: '切断',

    // Backup & restore section
    backupRestore: 'バックアップと復元',
    downloadBackup: 'バックアップをダウンロード',
    restoreBackup: 'バックアップを復元',

    // Theme settings
    theme: 'テーマ',
    themeAuto: '自動（システム）',
    themeLight: 'ライト',
    themeDark: 'ダーク',

    // Privacy notice
    privacyNoticeTitle: 'データはローカル保存',
    privacyNoticeText: 'インポートしたトリップファイルがデバイスから離れることはなく、追跡もありません。車両タブを使用する場合、Porscheからのデータはこのアプリのサーバーを経由します。サーバーはデータを保存しません。'
  },

  // Confirm modal
  confirm: {
    clearDataTitle: 'すべてのデータを消去しますか？',
    clearDataMessage: 'この操作は取り消せません。すべてのトリップデータと設定がこのデバイスから永久に削除されます。',
    clearDataConfirm: 'はい、データを消去',
    backupRestored: 'バックアップが正常に復元されました！'
  },

  // Overview tab
  overview: {
    totalTrips: '総トリップ数',
    totalDistance: '総走行距離',
    totalEnergy: '総エネルギー',
    avgConsumption: '平均消費',
    totalChargeCycles: '充電サイクル',
    tripsPerCharge: 'トリップ/充電',
    shortTrips: '短距離トリップ',
    avgPerMonth: '月平均',
    distanceAndTrips: '距離とトリップ',
    tripTypeDistribution: 'トリップタイプ分布'
  },

  // Patterns tab
  patterns: {
    monthlyTrends: '月別傾向',
    weekdayVsWeekend: '平日 vs 週末',
    avgDistancePerDay: '1日あたり平均距離',
    distanceOverTime: '時間経過に伴う距離',
    tripsPerHour: '時間あたりトリップ',
    tripsAndDistance: '日別トリップと距離'
  },

  // Efficiency tab
  efficiency: {
    bestEfficiency: '最高効率',
    worstEfficiency: '最低効率',
    avgEfficiency: '平均効率',
    efficiencyTrend: '効率トレンド',
    optimalSpeed: '最適速度',
    consumptionBySpeed: '速度別消費',
    consumptionByTripType: 'トリップタイプ別消費',
    consumptionTrend: '消費トレンド'
  },

  // Costs tab
  costs: {
    electricCost: '電気代',
    petrolCost: 'ガソリン相当',
    savings: '総節約額',
    savingsRate: '節約率',
    fiveYearSavings: '5年間の節約',
    monthlyCost: '月間コスト',
    electricVsPetrol: '電気 vs ガソリン',
    savingsOverTime: '時間経過に伴う節約',
    petrolEquivalent: 'ガソリン相当'
  },

  // Environmental tab
  environmental: {
    co2Electric: 'CO₂（電気）',
    co2Petrol: 'CO₂（ガソリン）',
    co2Saved: 'CO₂削減量',
    co2SavedLabel: 'CO₂削減',
    treesEquivalent: '樹木換算',
    reductionPercentage: '削減率',
    litersAvoided: '節約ガソリン',
    emissionsComparison: '月間CO₂比較',
    carbonFootprint: 'カーボンフットプリント',
    tonsCo2: 't CO₂',
    vsElectric: 'vs ガソリン',
    youProduced: 'あなたの排出量',
    petrolWouldProduce: 'ガソリン排出量',
    treesPerYear: '本/年',
    electricGrid: '電力網',
    ifPetrol: 'ガソリンの場合'
  },

  // Battery tab
  battery: {
    realWorldRange: '実際の航続距離',
    energyPerTrip: 'トリップあたりエネルギー',
    tripsPerCharge: '満充電時トリップ数',
    distancePerCharge: '充電あたり距離',
    batteryPerTrip: 'トリップあたりバッテリー',
    consumptionVsOfficial: '公式値との比較',
    seasonalVariation: '季節変動',
    chargesPerWeek: '週あたり充電回数',
    energyPerCharge: '充電あたりエネルギー',
    chargingLosses: '充電ロス',
    offPeakSavings: '夜間電力節約',
    fullCycles: 'フルサイクル',
    batteryHealth: 'バッテリーの健康状態',
    winterRange: '冬季航続距離',
    summerRange: '夏季航続距離',
    socUsedPerCycle: 'サイクルあたりSOC使用',
    potentialSavings: '潜在的節約',
    vsOfficialRange: 'vs 公式',
    chargingOptimization: '充電の最適化'
  },

  // Insights tab
  insights: {
    shortTripsDesc: 'トリップの{pct}%が{dist}未満です。短距離トリップは{unit}あたり{diff}%多くエネルギーを消費します。用事をまとめることを検討してください。',
    weekendTripperDesc: '土曜日のトリップは平均{satDist}、平日は{weekdayDist}です。長距離トリップの方が効率的です！',
    winterDrop: '冬季のヒント',
    winterDropDesc: '冬の消費は夏より{pct}%高くなります（{winter}対{summer}）。エアコンよりシートヒーターを使いましょう。',
    sweetSpot: '効率のスイートスポット',
    sweetSpotDesc: '{speed}で最高効率（{cons}）。平均より{pct}%良好です。',
    optimalCharging: '最適な充電頻度',
    optimalChargingDesc: '充電あたり平均{trips}トリップはバッテリー寿命に良好です。この調子で！',
    frequentCharging: '頻繁な充電',
    frequentChargingDesc: '平均{trips}トリップ後に充電しています。バッテリーの健康のため、充電頻度を減らすことを検討してください。',
    efficiencyRating: '効率評価',
    recommendations: 'パーソナライズされた推奨',
    predictions: '予測と予想',
    notEnoughData: '投影を表示するにはデータが不足しています。年間・季節の推定値を表示するには、さらにトリップデータ（少なくとも1か月分）を追加してください。',
    projectedAnnualDistance: '年間距離',
    projectedAnnualTrips: '年間トリップ',
    projectedAnnualEnergy: '年間エネルギー',
    projectedAnnualCost: '年間節約',
    competitorComparison: 'EV比較',
    dailyCommuter: '日常通勤者',
    dailyCommuterDesc: 'トリップの{pct}%が典型的な通勤時間帯（7-8時、17-19時）です。充電中のプレコンディショニングでエネルギーを節約できます。',
    shortTripsHighUsage: '短距離トリップ使用率が高い',
    weekendTripperTitle: '週末ドライバー',
    nextMonthForecast: '来月の予測',
    seasonalPrediction: '季節予測',
    summer: '夏',
    winter: '冬',
    // Recommendation strings
    vsPetrol: 'vs ガソリン',
    chargingRecDaily: '日常80%、長距離100%',
    chargingRecPrecondition: '充電中にプレコンディショニング',
    efficiencyRecCombine: '短距離トリップをまとめる',
    efficiencyRecEcoMode: '市街地はEco、高速は通常モード',
    winterRecSeats: 'シート/ステアリングヒーター使用',
    winterRecGarage: '可能ならガレージに駐車',
    winterRecPreheat: '充電中に予熱',
    efficiencyTarget: '目標: {target} (-5%)'
  },

  // Time view selector
  timeView: {
    day: '日',
    week: '週',
    month: '月'
  },

  // Days of week
  days: {
    mon: '月',
    tue: '火',
    wed: '水',
    thu: '木',
    fri: '金',
    sat: '土',
    sun: '日',
    monday: '月曜日',
    tuesday: '火曜日',
    wednesday: '水曜日',
    thursday: '木曜日',
    friday: '金曜日',
    saturday: '土曜日',
    sunday: '日曜日'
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
    spring: '春',
    summer: '夏',
    autumn: '秋',
    winter: '冬'
  },

  // Footer
  footer: {
    tagline: 'ポルシェEVトリップインサイト • ローカル優先 • プライバシー優先 • トリップファイルはデバイスに残ります',
    developedBy: '開発者'
  },

  // Unit systems
  unitSystems: {
    metric: 'メートル法 (km, L)',
    imperial_uk: 'ヤードポンド法UK (mi, mpg)',
    imperial_us: 'ヤードポンド法US (mi, mpg)'
  },

  // Chart labels
  charts: {
    distance: '距離',
    trips: 'トリップ',
    consumption: '消費',
    savings: '節約',
    efficiency: '効率',
    average: '平均',
    total: '合計',
    best: '最高',
    worst: '最低'
  },

  // Trip types
  tripTypes: {
    micro: 'マイクロ',
    short: '短距離',
    medium: '中距離',
    long: '長距離',
    veryLong: '超長距離'
  },

  // Benchmark / Comparison
  benchmark: {
    yourVehicle: 'あなたの車両',
    yourTaycan: 'あなたのTaycan',
    yourTaycanCT: 'あなたのTaycan Cross Turismo',
    yourTaycanST: 'あなたのTaycan Sport Turismo',
    yourMacan: 'あなたのMacan Electric',
    yourCayenne: 'あなたのCayenne Electric',
    yourEtronGT: 'あなたのe-tron GT',
    yourPorsche: 'あなたのポルシェ',
    average: '平均',
    avg: '平均',
    comparison: '比較',
    betterThan: '優れている',
    worseThan: '超えている',
    similar: '同等',
    avgTaycan: 'Taycan平均',
    avgPorsche: 'ポルシェ平均',
    avgWltp: 'WLTP平均'
  },

  // Driving profiles
  drivingProfiles: {
    urbanCommuter: '都市通勤',
    mixedUse: '混合利用',
    highwayCruiser: '高速道路',
    weekendDriver: '週末ドライバー',
    efficientDriver: '効率的ドライバー'
  },

  // My Car tab
  myCar: {
    noDataTitle: '車両が接続されていません',
    noDataDesc: 'Porsche Connectに接続して、車両情報を表示してください。',
    connectButton: 'ポルシェに接続',
    selectVehicle: '車両を選択',
    vehiclePhotos: '車両写真',
    lastKnownLocation: '最後の既知の位置',
    locationUnavailable: '位置データが利用できません',
    openInMaps: 'マップで開く',
    heading: '方位',
    batteryLevel: 'バッテリー残量',
    estimatedRange: '推定航続距離',
    totalMileage: '総走行距離',
    electricRange: '電気航続距離',
    vehicleDetails: '車両詳細',
    model: 'モデル',
    year: '年式',
    generation: '世代',
    steering: 'ステアリング',
    leftHandDrive: '左ハンドル',
    rightHandDrive: '右ハンドル',
    locked: 'ロック済み',
    unlocked: 'アンロック済み',
    lastUpdated: '最終更新',
    frontView: 'フロントビュー',
    sideView: 'サイドビュー',
    rearView: 'リアビュー',
    topView: 'トップビュー',
    tirePressure: 'タイヤ空気圧',
    tireFL: '左前',
    tireFR: '右前',
    tireRL: '左後',
    tireRR: '右後',
    charging: '充電',
    chargingStatus: '充電中',
    notCharging: '充電していません',
    chargeTo: 'まで',
    doneAt: '完了 {time}'
  }
};
