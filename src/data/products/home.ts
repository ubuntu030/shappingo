import { Product } from '../../types';

export const HOME_PRODUCTS: Product[] = [
  {
    id: 'home-01',
    sku: 'SHP-HM-001',
    categoryId: 'home',
    brand: 'CremaCraft',
    title: {
      'zh-TW': 'CremaCraft Barista 15Bar 義式半自動磨豆濃縮咖啡機',
      'en-US': 'CremaCraft Barista 15-Bar Espresso Machine with Conical Burr Grinder',
    },
    subtitle: {
      'zh-TW': 'PID 精準控溫・內建 16 段錐形磨豆機・專業級綿密奶泡蒸氣管',
      'en-US': 'PID Temperature Control • 16-Setting Conical Grinder • Commercial Steam Wand',
    },
    description: {
      'zh-TW': '把精品咖啡館帶進自家廚房。一體式錐形磨豆與 15 Bar 義大利高壓幫浦結合低壓預浸泡技術，讓每一杯濃縮都能萃取出厚實金黃 Crema 油脂。',
      'en-US': 'Bring third-wave café quality to your kitchen counter. An integrated 16-setting conical burr grinder pairs with a 15-bar Italian pump and digital PID control for rich, velvety crema.',
    },
    highlights: {
      'zh-TW': [
        'PID 數位恆溫系統，精準穩定維持 93°C 黃金萃取水溫',
        '58mm 商用級不鏽鋼沖煮把手與即時萃取壓力錶',
        '360° 萬向強勁蒸汽管，輕鬆打出絲滑拿鐵微奶泡',
        '2.0 公升可拆式大水箱，附濾水芯與自動除垢提醒',
      ],
      'en-US': [
        'Digital PID temperature control maintains optimal 93°C extraction stability',
        '58mm commercial-style stainless steel portafilter with live pressure gauge',
        '360° stainless steam wand creates café-grade microfoam for latte art',
        'Removable 2.0L water tank with integrated charcoal filter',
      ],
    },
    specs: [
      { key: { 'zh-TW': '幫浦壓力', 'en-US': 'Pump Pressure' }, value: { 'zh-TW': '15 Bar 義大利 Ulka 幫浦', 'en-US': '15-Bar Italian Ulka Pump' } },
      { key: { 'zh-TW': '磨豆段落', 'en-US': 'Grind Settings' }, value: { 'zh-TW': '16 段精密錐形鋼刀', 'en-US': '16-Setting Conical Burr' } },
      { key: { 'zh-TW': '額定功率', 'en-US': 'Power' }, value: { 'zh-TW': '1450 W (110V/60Hz)', 'en-US': '1450 W' } },
    ],
    priceUsd: 429.0,
    originalPriceUsd: 549.0,
    images: [
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'steel', label: { 'zh-TW': '髮絲紋不鏽鋼', 'en-US': 'Brushed Stainless' }, hex: '#94A3B8' },
      { id: 'matte_black', label: { 'zh-TW': '極簡消光黑', 'en-US': 'Matte Truffle Black' }, hex: '#1E293B' },
    ],
    rating: 4.9,
    reviewCount: 1840,
    ratingBreakdown: { 5: 87, 4: 9, 3: 2, 2: 1, 1: 1 },
    inStock: 12,
    isPrime: true,
    isBestSeller: true,
    isChoice: true,
    reviews: [
      {
        id: 'rev-h01-1',
        author: 'Daniel Chou',
        rating: 5,
        title: { 'zh-TW': '每天早上省下 150 元拿鐵錢，油脂超厚！', 'en-US': 'Paid for itself in three months — rich espresso crema' },
        body: {
          'zh-TW': '壓力錶讓新手很容易調整磨豆粗細，蒸氣奶泡打起來細緻度跟咖啡店沒兩樣。',
          'en-US': 'The pressure gauge takes all guesswork out of dialing in beans, and the steam wand is super responsive.',
        },
        date: '2026-11-29',
        verifiedPurchase: true,
        helpfulCount: 52,
      },
    ],
  },
  {
    id: 'home-02',
    sku: 'SHP-HM-002',
    categoryId: 'home',
    brand: 'PureAir',
    title: {
      'zh-TW': 'PureAir H13 True HEPA 智慧雷射偵測空氣清淨機 (適用18坪)',
      'en-US': 'PureAir H13 True HEPA Smart Laser Air Purifier (Up to 600 sq ft)',
    },
    subtitle: {
      'zh-TW': '99.97% 過濾 PM2.5 與過敏原・21dB 超靜音睡眠・App 遠端監控',
      'en-US': 'Captures 99.97% PM2.5 & Allergens • 21dB Sleep Mode • App Control',
    },
    description: {
      'zh-TW': '針對都市過敏體質與毛孩家庭設計。360 度環狀進氣結合醫用級 H13 HEPA 複合活性碳濾網，12 分鐘即可完成全室空氣循環，夜間睡眠模式近乎無聲。',
      'en-US': 'Built for allergy relief and pet owners. 360° vortex intake draws air through medical-grade H13 HEPA and activated carbon layers, refreshing large bedrooms in 12 minutes.',
    },
    highlights: {
      'zh-TW': [
        '高精度雷射微粒感測器，自動切換風速並以四色燈號顯示空氣品質',
        '360° 三合一 H13 HEPA + 蜂巢活性碳濾網，有效去除煙味與寵物異味',
        '21dB 睡眠模式可完全關閉面板燈光，淺眠族安心入睡',
      ],
      'en-US': [
        'Laser PM2.5 sensor dynamically adjusts fan speed in Auto mode',
        'True H13 HEPA + pelletized carbon captures 99.97% of 0.3µm dust, pollen, and odors',
        'Whisper-quiet 21dB sleep mode with lights-out display option',
      ],
    },
    specs: [
      { key: { 'zh-TW': 'CADR 潔淨風量', 'en-US': 'CADR' }, value: { 'zh-TW': '410 m³/h (適用 15–18 坪)', 'en-US': '410 m³/h (Up to 600 sq ft)' } },
      { key: { 'zh-TW': '運作音量', 'en-US': 'Noise Level' }, value: { 'zh-TW': '21 – 48 dB', 'en-US': '21 – 48 dB' } },
    ],
    priceUsd: 159.0,
    originalPriceUsd: 199.0,
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'white', label: { 'zh-TW': '北歐純淨白', 'en-US': 'Nordic White' }, hex: '#F8FAFC' },
      { id: 'grey', label: { 'zh-TW': '莫蘭迪霧灰', 'en-US': 'Mist Grey' }, hex: '#64748B' },
    ],
    rating: 4.8,
    reviewCount: 2150,
    ratingBreakdown: { 5: 84, 4: 11, 3: 3, 2: 1, 1: 1 },
    inStock: 41,
    isPrime: true,
    lightningDeal: { claimedPercent: 84, endsInMinutes: 140 },
    reviews: [
      {
        id: 'rev-h02-1',
        author: 'Emily Hsu',
        rating: 5,
        title: { 'zh-TW': '養兩隻貓終於早上不會一直打噴嚏了', 'en-US': 'Cleared up my morning pet allergies within two days' },
        body: {
          'zh-TW': '自動模式偵測到炒菜油煙會馬上加速，睡眠模式完全聽不到馬達聲！',
          'en-US': 'Auto sensor ramps up immediately when cooking and sleep mode is genuinely silent.',
        },
        date: '2026-11-21',
        verifiedPurchase: true,
        helpfulCount: 38,
      },
    ],
  },
  {
    id: 'home-03',
    sku: 'SHP-HM-003',
    categoryId: 'home',
    brand: 'NordicLight',
    title: {
      'zh-TW': 'NordicLight 非對稱螢幕掛燈 + 無線桌邊調光旋鈕',
      'en-US': 'NordicLight Asymmetric Monitor Light Bar with Wireless Puck Controller',
    },
    subtitle: {
      'zh-TW': '零螢幕反光光學・Ra97 高顯色・前後雙補光設計',
      'en-US': 'Zero Screen Glare Optics • CRI Ra97 • Dual Front/Back Ambient Light',
    },
    description: {
      'zh-TW': '專為夜間工程師、剪輯師與電競桌面打造的專業照明系統。精準非對稱光路只照亮鍵盤與文件，絕不直射眼睛或螢幕，後方柔和背光更可降低明暗對比疲勞。',
      'en-US': 'Precision asymmetric optics illuminate only your keyboard and desk—never your monitor glass. Includes a weighted wireless rotary puck for smooth brightness and 2700K–6500K dimming.',
    },
    highlights: {
      'zh-TW': [
        '前向非對稱光學 + 後向柔光牆面補光，大幅減緩夜間視覺疲勞',
        '無線鋁合金重力旋鈕，輕轉調光、按壓切換色溫 (2700K–6500K)',
        '專利配重夾具相容平面與 1000R 曲面螢幕，不佔任何桌面空間',
      ],
      'en-US': [
        'Asymmetric front beam + soft rear bias backlight reduces eye strain',
        'Weighted anodized wireless dial controls brightness & 2700K–6500K color temp',
        'Counterweight mount fits flat and curved monitors (0.5–6 cm thick)',
      ],
    },
    specs: [
      { key: { 'zh-TW': '顯色指數', 'en-US': 'CRI' }, value: { 'zh-TW': 'Ra ≥ 97 (無頻閃護眼)', 'en-US': 'Ra ≥ 97 Flicker-Free' } },
      { key: { 'zh-TW': '供電介面', 'en-US': 'Power' }, value: { 'zh-TW': 'USB-C 5V / 1.5A', 'en-US': 'USB-C 5V / 1.5A' } },
    ],
    priceUsd: 69.0,
    originalPriceUsd: 89.0,
    images: [
      'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'space_grey', label: { 'zh-TW': '太空深灰', 'en-US': 'Space Grey' }, hex: '#334155' },
    ],
    rating: 4.9,
    reviewCount: 1540,
    ratingBreakdown: { 5: 89, 4: 8, 3: 2, 2: 1, 1: 0 },
    inStock: 52,
    isPrime: true,
    isBestSeller: true,
    reviews: [
      {
        id: 'rev-h03-1',
        author: 'Alex Chen',
        rating: 5,
        title: { 'zh-TW': '無線旋鈕手感極佳，桌面質感直接提升', 'en-US': 'Weighted wireless dial feels awesome; zero screen glare' },
        body: {
          'zh-TW': '鏡面螢幕完全不會反光，晚上寫網頁搭配後方背光眼睛輕鬆非常多。',
          'en-US': 'Zero reflections on my glossy 4K monitor and the rear bias light looks super clean.',
        },
        date: '2026-12-03',
        verifiedPurchase: true,
        helpfulCount: 28,
      },
    ],
  },
  {
    id: 'home-04',
    sku: 'SHP-HM-004',
    categoryId: 'home',
    brand: 'ErgoSeat',
    title: {
      'zh-TW': 'ErgoSeat Pro 4D 扶手動態追腰透氣網布人體工學椅',
      'en-US': 'ErgoSeat Pro Dynamic Lumbar Breathable Mesh Ergonomic Office Chair',
    },
    subtitle: {
      'zh-TW': '雙背動態護腰・135° 後仰鎖定附腳靠・TUV 四級防爆氣壓棒',
      'en-US': 'Adaptive Dual-Back Lumbar • 135° Recline + Footrest • Class-4 Gas Lift',
    },
    description: {
      'zh-TW': '專為每日久坐 8 小時以上的遠端工作者設計。分離式雙背動態腰托能隨坐姿自動微調支撐角度，搭配進口高彈植絨透氣網布，久坐夏季依然乾爽不悶熱。',
      'en-US': 'Engineered for 8+ hour desk sessions. Features an adaptive dual-back lumbar zone that follows your spine, 4D adjustable armrests, and breathable high-tension Korean mesh.',
    },
    highlights: {
      'zh-TW': [
        '4D 連動扶手（高低/前後/左右/旋轉），打字與用滑鼠手肘不懸空',
        '座深前後可調 5cm + 隱藏式抽拉午休腳靠，隨時切換工作與放鬆模式',
        '靜音 PU 軟質滑輪，保護木地板不留刮痕',
      ],
      'en-US': [
        '4D armrests keep wrists aligned across typing and mouse work',
        '5cm sliding seat depth adjustment plus retractable afternoon nap footrest',
        'Floor-safe quiet PU casters roll smoothly on hardwood and tile',
      ],
    },
    specs: [
      { key: { 'zh-TW': '最大承重', 'en-US': 'Weight Capacity' }, value: { 'zh-TW': '136 kg (SGS 認證)', 'en-US': '300 lbs (136 kg)' } },
      { key: { 'zh-TW': '保固年限', 'en-US': 'Warranty' }, value: { 'zh-TW': '全椅機構 5 年保固', 'en-US': '5-Year Structural Warranty' } },
    ],
    priceUsd: 289.0,
    originalPriceUsd: 369.0,
    images: [
      'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'onyx', label: { 'zh-TW': '曜石黑網', 'en-US': 'Onyx Black Mesh' }, hex: '#0F172A' },
      { id: 'frost', label: { 'zh-TW': '極地銀灰', 'en-US': 'Frost Silver Grey' }, hex: '#94A3B8' },
    ],
    rating: 4.7,
    reviewCount: 740,
    ratingBreakdown: { 5: 77, 4: 15, 3: 5, 2: 2, 1: 1 },
    inStock: 9,
    isPrime: false,
    reviews: [
      {
        id: 'rev-h04-1',
        author: 'Brian Ho',
        rating: 5,
        title: { 'zh-TW': '腰部支撐非常有感，組裝 15 分鐘就完成', 'en-US': 'Lower back pain gone after a week; 15-min assembly' },
        body: {
          'zh-TW': '網布彈性很夠不會塌陷，午休把腳靠拉出來躺著小睡超舒服。',
          'en-US': 'Mesh tension feels supportive and the pull-out footrest is great for lunch breaks.',
        },
        date: '2026-11-15',
        verifiedPurchase: true,
        helpfulCount: 14,
      },
    ],
  },
];
