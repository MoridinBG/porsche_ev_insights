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
    sampleTariff: 'サンプルでは例として夜間料金を使っています。',
    tripsWithoutConsumption: '消費データのないトリップ: {n}。エネルギー、コスト、CO₂の計算から除外されます。',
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
    gridSource: '出典: Ember、2025年の年間平均',
    gridCo2: '電力のCO₂ (g/kWh)',
    customCountry: 'カスタム',
    country: '電力網',
    environment: '環境',
    offPeakPrice: '夜間単価',
    offPeakEnd: '終了',
    offPeakStart: '開始',
    offPeakTariff: '夜間料金',
    chargingEfficiency: '充電効率 (%)',
    batteryPlaceholder: '使用可能kWh',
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
    vsPrevious30: 'その前の30日との比較',
    toDate: '{date}まで',
    last30Days: '直近30日',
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
    weekdayVsWeekend: '平日 vs 週末',
    avgTripDistanceByWeekday: '曜日別の平均走行距離（1回あたり）',
    distanceOverTime: '時間経過に伴う距離',
    tripsPerHour: '時間あたりトリップ',
    tripsAndDistance: '日別トリップと距離'
  },

  // Efficiency tab
  efficiency: {
    consumptionBySeason: '季節別の電費',
    bestEfficiency: '最高効率',
    worstEfficiency: '最低効率',
    avgEfficiency: '平均効率',
    consumptionBySpeed: '速度別消費',
    consumptionByTripType: 'トリップタイプ別消費',
    consumptionTrend: '消費トレンド'
  },

  // Costs tab
  costs: {
    assumptions: '電気: 系統から{price}/kWh、充電効率 {efficiency}%。ガソリン: {petrolPrice}、{petrolConsumption}。',
    offPeakExplanation: '両方のデータがあるAC充電に、自宅以外での充電も含めて設定した電気料金を適用します。報告された開始時刻から中断せず充電したと仮定します。',
    offPeakSessions: 'AC充電: {n}回、{date}以降',
    potentialSaving: '節約できる額',
    allOffPeakCost: 'すべて夜間の場合',
    estimatedCost: '推定コスト',
    offPeakShare: '夜間の割合',
    offPeakEstimate: '夜間料金の見積もり',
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
    assumptions: '電気: {grid} g/kWh ({source})、充電効率 {efficiency}%。ガソリン: 燃料製造を含め{petrol} kg/L ({petrolSource})。',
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
    chargeHistory: '充電履歴',
    chargeSummary: '充電の概要',
    chargeCurve: '充電電力の推移',
    chargePower: '充電電力',
    chargeLevel: 'バッテリー残量',
    startLevel: '開始時の残量',
    endLevel: '終了時の残量',
    averagePower: '平均電力',
    peakPower: '最大電力',
    plugIn: 'プラグ接続',
    chargeStart: '充電開始',
    chargeEnd: '充電終了',
    plugOut: 'プラグ取り外し',
    chargeDuration: '実充電時間',
    noChargeChart: 'この充電の電力やバッテリー残量のデータはありません。',
    inferredSessions: '種類のない充電（電力が22 kW以下のためACとして計上）: {n}',
    sessionEnergyNote: '充電電力量は平均電力に実充電時間を掛けて算出します。',
    reportedEnergyNote: '角括弧内はPorscheが報告した合計値です。',
    reportedEnergyTip: 'この合計値はPorsche APIから取得したもので、正しくない場合があります。報告された電力と充電時間から考えられる値を上回ることがあります。',
    capacitiesDriven: 'バッテリー容量分を走行',
    estimated: '推定',
    since: '{date}以降',
    acSessions: 'AC充電',
    typicalSession: '典型的なAC充電',
    charging: '充電',
    rangeBySeason: '季節別の航続距離',
    chooseModelForRange: '航続距離を推定するにはモデルを選んでください',
    chooseModelForOfficial: '公式値と比べるにはモデルを選んでください',
    realWorldRange: '実際の航続距離',
    energyPerTrip: 'トリップあたりエネルギー',
    distancePerCharge: '充電あたり距離',
    batteryPerTrip: 'トリップあたりバッテリー',
    consumptionVsOfficial: '公式値との比較',
    chargesPerWeek: '週あたり充電回数',
    energyPerCharge: '充電あたりエネルギー',
    chargingLosses: '充電ロス',
    fullCycles: 'フルサイクル',
    winterRange: '冬季航続距離',
    summerRange: '夏季航続距離',
    socUsedPerCycle: 'サイクルあたりSOC使用',
    vsOfficialRange: 'vs 公式',
  },

  // Insights tab
  insights: {
    shortTripsHow: '{short}未満のトリップと{short}以上のトリップを比べます。各グループの電費は総エネルギー÷総距離です。各グループに電費のある5トリップと{min}が必要です。10%以上の差があると表示します。',
    winterRangeHow: '航続距離 = 使用可能バッテリー ÷ その季節の電費。夏は6〜8月、冬は12〜2月で、南半球では逆になります。各季節に電費のある5トリップと{min}が必要です。冬が10%以上低いと表示します。',
    trendHow: '最後のトリップまでの90日間の電費と、その前の90日間の電費を比べます（それぞれエネルギー÷距離）。記録180日と、各期間に電費のある{min}が必要です。5%以上の変化で表示します。',
    weekendHow: '土日と月〜金の1トリップあたりの平均距離を比べます。それぞれに5トリップが必要です。一方が他方の1.5倍以上で表示します。',
    longTripsHow: '電費のある{long}以上の全トリップのエネルギー÷距離です。そのようなトリップが3件必要です。航続距離は使用可能バッテリーをこの電費で割ったものです。',
    sweetSpotHow: 'トリップを平均速度でグループ分けし、電費が最も低いグループを選びます。各グループに電費のある5トリップと{min}が必要です。全体平均より低いと表示します。',
    dailyCommuterHow: '時刻のわかるトリップのうち、7:00〜9:00または17:00〜20:00に終わったものの割合です。30%を超えると表示します。',
    chargingSessionsHow: 'Porscheアカウントの AC充電と、種類がなく22 kW以下の充電から計算します。典型的な充電はエネルギーの中央値です。夜間料金: 各充電は開始時刻から正味の充電時間だけ一定の電力で続いたものとし、時間帯内のkWhを夜間分とします。3回の充電が必要です。',
    drivingProfileHow: '1トリップの平均距離から決めます: {urban}未満は{urbanName}、{mixed}未満は{mixedName}、それ以外は{highwayName}。',
    consumptionVsOfficialHow: 'あなたの平均電費（電費のあるトリップのエネルギー÷距離）と、モデルの公式{label}電費との比較です。',
    predictionsHow: '記録日数は最初から最後のトリップまでで、30日を超える空白は除きます。1年 = 合計 ÷ 記録日数 × 365。エネルギーは平均電費から、系統電力は充電損失を加えて、費用と節約はあなたの価格で計算します。今後30日は直近90日から求めます。',
    shortHistoryNote: '記録された日数: {days}。30日未満では予測の信頼性が下がります。',
    coverageNote: '平均電費は記録した距離の{pct}から計算しています。',
    fiveYearNote: '価格と走り方が変わらない場合',
    next30Days: '今後30日',
    gridElectricity: '系統からの電力',
    drivingEnergy: '走行エネルギー',
    projectedAnnualElectricCost: '年間電気代',
    adviceRoofBox: '使わないときはルーフボックスやキャリアを外しましょう。',
    adviceTyres: 'タイヤの空気圧はドアのラベルの値に保ちましょう。',
    adviceSeatHeating: '寒いときはシートヒーターとステアリングヒーターを使いましょう。',
    advicePrecondition: '充電中にプレコンディショニングしましょう。',
    advice80: '普段は80%まで、長距離の前は100%まで充電しましょう。',
    generalAdviceNote: 'あなたのデータに基づかない一般的なアドバイスです。',
    generalAdvice: '一般的なアドバイス',
    tipChargingTimer: '夜間の時間帯に充電タイマーを設定しましょう。',
    tipSeatHeating: '車内暖房より先にシートヒーターとステアリングヒーターを使いましょう。',
    tipPrecondition: '充電ケーブルをつないだままプレコンディショニングしましょう。',
    tipCombineShortTrips: '短いトリップは一度にまとめましょう。',
    offPeakShareDesc: 'AC充電の約{share}が夜間でした。すべて夜間なら約{saving}節約できました。',
    chargingSessionsDesc: '典型的なAC充電で{energy}を充電します。',
    chargingSessions: 'AC充電',
    longTripsRangeDesc: '{dist}を超えるトリップの平均は{cons}で、推定航続距離は{range}です。',
    longTripsDesc: '{dist}を超えるトリップの平均は{cons}です。',
    longTrips: '長距離トリップ',
    weekendShorter: '平日のトリップは週末の{x}倍の長さです（{weekday} 対 {weekend}）。',
    weekendLonger: '週末のトリップは平日の{x}倍の長さです（{weekend} 対 {weekday}）。',
    weekendTrips: '週末のトリップ',
    trendRose: '{date}までの90日間の電費は、その前の90日間より{pct}上がりました。',
    trendFell: '{date}までの90日間の電費は、その前の90日間より{pct}下がりました。',
    trend: '電費の傾向',
    winterRangeDesc: '推定航続距離は夏の{summer}から冬の{winter}に下がります。',
    winterRange: '冬の航続距離',
    shortTripsLess: '{dist}未満のトリップは{unit}あたりのエネルギーが{pct}少なくなります（{a} 対 {b}）。',
    shortTripsMore: '{dist}未満のトリップは{unit}あたりのエネルギーが{pct}多くなります（{a} 対 {b}）。',
    shortTrips: '短距離トリップ',
    consumptionVsOfficial: '{label}と比べた電費: {pct}',
    sweetSpot: '効率のスイートスポット',
    sweetSpotDesc: '平均速度{speed}のトリップが最も効率的です: {cons}。',
    predictions: '予測と予想',
    notEnoughData: '予測にはデータが足りません。トリップを追加してください（30日以上）。',
    projectedAnnualDistance: '年間距離',
    projectedAnnualTrips: '年間トリップ',
    projectedAnnualCost: '年間節約',
    dailyCommuter: '日常通勤者',
    dailyCommuterDesc: '時刻のわかるトリップの{pct}が7:00〜9:00または17:00〜20:00に終わっています。',
    vsPetrol: 'vs ガソリン',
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
