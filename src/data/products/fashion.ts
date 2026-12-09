import { Product } from '../../types';

export const FASHION_PRODUCTS: Product[] = [
  {
    id: 'fash-01',
    sku: 'SHP-FA-001',
    categoryId: 'fashion',
    brand: 'UrbanPack',
    title: {
      'zh-TW': 'UrbanPack 1680D 防潑水商務通勤擴充後背包 (22L-28L)',
      'en-US': 'UrbanPack 1680D Ballistic Water-Resistant Expandable Commuter Backpack',
    },
    subtitle: {
      'zh-TW': '16吋獨立防撞筆電倉・隱藏式防盜護照袋・行李箱拉桿帶',
      'en-US': '16" Suspended Laptop Vault • Hidden RFID Pocket • Luggage Pass-Through',
    },
    description: {
      'zh-TW': '專為數位遊牧民族與跨國商務人士設計。採用 1680D 彈道尼龍搭配 YKK 防水壓膠拉鍊，日常為俐落 22L 通勤包，拉開擴充層瞬間變身 28L 登機短途旅行袋。',
      'en-US': 'Engineered for digital nomads and daily commuters. Crafted from weather-resistant 1680D ballistic nylon with YKK AquaGuard zippers, expanding effortlessly from 22L to 28L for weekend flights.',
    },
    highlights: {
      'zh-TW': [
        '懸吊式加厚絨毛筆電保護層，可安全收納 16 吋 MacBook Pro 與平板',
        '180 度全開主隔層搭配蜂巢減壓背墊，負重依然透氣貼合',
        '隱藏式側邊伸縮水壺袋與外接 USB-C 行動電源充電埠',
      ],
      'en-US': [
        'Suspended fleece-lined vault fits up to 16" MacBook Pro + tablet',
        'Clamshell main compartment opens 180° for suitcase-style packing',
        'Breathable molded EVA back panel and pass-through luggage strap',
      ],
    },
    specs: [
      { key: { 'zh-TW': '材質', 'en-US': 'Material' }, value: { 'zh-TW': '1680D 彈道防潑水尼龍', 'en-US': '1680D Ballistic Nylon' } },
      { key: { 'zh-TW': '重量容量', 'en-US': 'Weight / Volume' }, value: { 'zh-TW': '1.08 kg / 22L–28L', 'en-US': '1.08 kg / 22L–28L' } },
    ],
    priceUsd: 98.0,
    originalPriceUsd: 129.0,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'obsidian', label: { 'zh-TW': '極夜黑', 'en-US': 'Obsidian Black' }, hex: '#0F172A' },
      { id: 'olive', label: { 'zh-TW': '軍風橄欖綠', 'en-US': 'Tactical Olive' }, hex: '#3F6212' },
    ],
    rating: 4.8,
    reviewCount: 1680,
    ratingBreakdown: { 5: 83, 4: 12, 3: 3, 2: 1, 1: 1 },
    inStock: 47,
    isPrime: true,
    isBestSeller: true,
    isChoice: true,
    reviews: [
      {
        id: 'rev-f01-1',
        author: 'Eric Wang',
        rating: 5,
        title: { 'zh-TW': '三天兩夜出差一包搞定，下雨完全沒滲水', 'en-US': 'Handled a 3-day business trip and heavy rain effortlessly' },
        body: {
          'zh-TW': '隔層超級多但外型很簡約挺拔，放地上自己站得住不軟塌！',
          'en-US': 'Stands upright on its own, swallows a 16-inch laptop plus 3 days of clothes, and looks sharp in meetings.',
        },
        date: '2026-11-27',
        verifiedPurchase: true,
        helpfulCount: 33,
      },
    ],
  },
  {
    id: 'fash-02',
    sku: 'SHP-FA-002',
    categoryId: 'fashion',
    brand: 'ChronosMinimal',
    title: {
      'zh-TW': 'ChronosMinimal 包浩斯極簡藍寶石玻璃不鏽鋼腕錶 (40mm)',
      'en-US': 'ChronosMinimal Bauhaus Sapphire Glass Stainless Watch (40mm)',
    },
    subtitle: {
      'zh-TW': '防刮藍寶石鏡面・日本 Miyota 機芯・免工具快拆錶帶',
      'en-US': 'Sapphire Crystal • Japanese Miyota Movement • Quick-Release Strap',
    },
    description: {
      'zh-TW': '承襲德意志包浩斯幾何設計語彙。6.8mm 超薄 316L 醫療級不鏽鋼錶殼搭配高透防刮藍寶石玻璃，無論西裝正裝或週末休閒襯衫都能輕鬆駕馭。',
      'en-US': 'Inspired by classic Bauhaus proportions. A 6.8mm ultra-slim 316L stainless steel case with scratch-proof sapphire crystal transitions seamlessly from boardroom to weekend.',
    },
    highlights: {
      'zh-TW': [
        '高硬度藍寶石水晶鏡面搭配防眩光鍍膜',
        '316L 精鋼錶殼，5ATM 日常生活防水（洗手淋雨無虞）',
        '附贈義大利植鞣頭層牛皮錶帶與米蘭編織鋼帶雙組合',
      ],
      'en-US': [
        'Anti-reflective sapphire crystal glass resists everyday scratches',
        '5ATM water-resistant 316L surgical stainless steel case',
        'Tool-free quick-release spring bars for swapping straps in seconds',
      ],
    },
    specs: [
      { key: { 'zh-TW': '錶徑 / 厚度', 'en-US': 'Dimensions' }, value: { 'zh-TW': '40mm / 6.8mm 超薄', 'en-US': '40mm / 6.8mm Ultra-Slim' } },
      { key: { 'zh-TW': '機芯', 'en-US': 'Movement' }, value: { 'zh-TW': '日本 Citizen Miyota 精準石英', 'en-US': 'Japanese Miyota Quartz' } },
    ],
    priceUsd: 128.0,
    originalPriceUsd: 165.0,
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'silver_tan', label: { 'zh-TW': '銀殼 / 焦糖棕皮帶', 'en-US': 'Silver / Cognac Leather' }, hex: '#B45309' },
      { id: 'black_mesh', label: { 'zh-TW': '曜石黑 / 米蘭鋼帶', 'en-US': 'Matte Black / Steel Mesh' }, hex: '#1E293B' },
    ],
    rating: 4.7,
    reviewCount: 540,
    ratingBreakdown: { 5: 78, 4: 14, 3: 5, 2: 2, 1: 1 },
    inStock: 21,
    isPrime: true,
    lightningDeal: { claimedPercent: 52, endsInMinutes: 300 },
    reviews: [
      {
        id: 'rev-f02-1',
        author: 'Howard Yang',
        rating: 5,
        title: { 'zh-TW': '實品質感極佳，超薄錶身不卡襯衫袖口', 'en-US': 'Slides cleanly under dress cuffs; gorgeous minimalist dial' },
        body: {
          'zh-TW': '焦糖棕皮帶戴兩天就非常貼合手腕，簡約耐看完全不撞錶。',
          'en-US': 'The cognac leather softened within days and the sapphire glass catches light cleanly.',
        },
        date: '2026-11-16',
        verifiedPurchase: true,
        helpfulCount: 16,
      },
    ],
  },
  {
    id: 'fash-03',
    sku: 'SHP-FA-003',
    categoryId: 'fashion',
    brand: 'NordKnit',
    title: {
      'zh-TW': 'NordKnit 100% 澳洲美麗諾羊毛極簡針織衫 (可機洗)',
      'en-US': 'NordKnit 100% Australian Merino Wool Crewneck Sweater (Machine Washable)',
    },
    subtitle: {
      'zh-TW': '17.5 微米超細纖維・親膚不刺癢・恆溫透氣抗異味',
      'en-US': '17.5-Micron Superfine Wool • Zero Itch • Thermoregulating',
    },
    description: {
      'zh-TW': '嚴選 17.5 微米超細澳洲美麗諾羊毛編織而成，觸感如喀什米爾般柔軟。天然透氣纖維能隨室溫自動調節體感溫度，並經防縮處理可直接洗衣機柔洗。',
      'en-US': 'Spun from 17.5-micron superfine Australian merino wool for cashmere-like softness without the itch. Naturally odor-resistant, breathable, and pre-shrunk for machine washing.',
    },
    highlights: {
      'zh-TW': [
        '100% RWS 永續認證美麗諾羊毛，單穿貼身完全不扎皮膚',
        '天然調溫與抗皺特性，出差塞行李箱拿出來直接穿依然平整',
        '羅紋袖口與下擺強化編織，久穿不易鬆垮變形',
      ],
      'en-US': [
        'RWS-certified 100% superfine merino wool feels soft against bare skin',
        'Naturally wrinkle-resistant and breathable from crisp mornings to warm offices',
        'Reinforced ribbed collar and cuffs retain shape wash after wash',
      ],
    },
    specs: [
      { key: { 'zh-TW': '成分', 'en-US': 'Fabric' }, value: { 'zh-TW': '100% 超細美麗諾羊毛 (12針)', 'en-US': '100% Extra-Fine Merino Wool (12GG)' } },
      { key: { 'zh-TW': '洗滌保養', 'en-US': 'Care' }, value: { 'zh-TW': '套洗衣袋冷水柔洗 / 平放陰乾', 'en-US': 'Cold Gentle Machine Wash / Dry Flat' } },
    ],
    priceUsd: 79.0,
    originalPriceUsd: 105.0,
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'oatmeal', label: { 'zh-TW': '燕麥米', 'en-US': 'Oatmeal' }, hex: '#E5DEC9' },
      { id: 'charcoal', label: { 'zh-TW': '炭墨灰', 'en-US': 'Charcoal' }, hex: '#334155' },
      { id: 'forest', label: { 'zh-TW': '深森綠', 'en-US': 'Forest Green' }, hex: '#14532D' },
    ],
    optionLabel: { 'zh-TW': '尺碼', 'en-US': 'Size' },
    options: [
      { id: 'm', label: { 'zh-TW': 'M (胸圍 102cm)', 'en-US': 'Medium (M)' }, priceDeltaUsd: 0 },
      { id: 'l', label: { 'zh-TW': 'L (胸圍 108cm)', 'en-US': 'Large (L)' }, priceDeltaUsd: 0 },
      { id: 'xl', label: { 'zh-TW': 'XL (胸圍 114cm)', 'en-US': 'X-Large (XL)' }, priceDeltaUsd: 0 },
    ],
    rating: 4.8,
    reviewCount: 410,
    ratingBreakdown: { 5: 80, 4: 15, 3: 4, 2: 1, 1: 0 },
    inStock: 31,
    isPrime: true,
    reviews: [
      {
        id: 'rev-f03-1',
        author: 'Rachel Lin',
        rating: 5,
        title: { 'zh-TW': '超級親膚暖和又輕薄，直接包色兩件', 'en-US': 'Featherlight warmth with zero itch — bought two colors' },
        body: {
          'zh-TW': '冬天裡面只要穿一件素T加上這件就很暖，進捷運車廂也不會悶熱流汗。',
          'en-US': 'Warms right up outdoors without overheating indoors on the train.',
        },
        date: '2026-11-28',
        verifiedPurchase: true,
        helpfulCount: 11,
      },
    ],
  },
  {
    id: 'fash-04',
    sku: 'SHP-FA-004',
    categoryId: 'fashion',
    brand: 'AeroWalk',
    title: {
      'zh-TW': 'AeroWalk CloudKnit 飛織極輕緩震全天候休閒跑鞋',
      'en-US': 'AeroWalk CloudKnit Ultralight Cushion Everyday Sneakers',
    },
    subtitle: {
      'zh-TW': '單腳僅 215g・透氣一體成型飛織鞋面・雙密度回彈中底',
      'en-US': '215g Featherweight • Seamless Knit Upper • Dual-Density Cushioning',
    },
    description: {
      'zh-TW': '專為日行萬步的城市旅人與慢跑愛好者打造。透氣飛織網面緊密貼合足背不磨腳，搭配高回彈氮氣發泡中底與防滑橡膠大底，長時間站立或旅行走整天依然輕盈。',
      'en-US': 'Made for 20,000-step city days and casual 5Ks. A breathable 3D-knit sock upper hugs your foot over nitrogen-infused dual-density foam for cloud-like energy return.',
    },
    highlights: {
      'zh-TW': [
        '超輕量化設計（單隻 US 9 僅重 215 公克），行走零負擔',
        '可拆式 OrthoLite 抗菌除臭鞋墊，整雙可放入洗衣袋清洗',
        '後跟反光織帶設計，夜間路跑提升安全性',
      ],
      'en-US': [
        'Featherweight 215g (US 9) minimizes fatigue during long travel days',
        'Removable breathable OrthoLite insole; machine-washable gentle cycle',
        '360° heel stability clip with reflective night visibility tabs',
      ],
    },
    specs: [
      { key: { 'zh-TW': '單腳重量', 'en-US': 'Weight' }, value: { 'zh-TW': '215 g (US 9)', 'en-US': '215 g (7.6 oz)' } },
      { key: { 'zh-TW': '足跟差', 'en-US': 'Heel Drop' }, value: { 'zh-TW': '8 mm', 'en-US': '8 mm' } },
    ],
    priceUsd: 89.0,
    originalPriceUsd: 115.0,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'crimson', label: { 'zh-TW': '曜紅黑', 'en-US': 'Crimson Black' }, hex: '#DC2626' },
      { id: 'cloud_white', label: { 'zh-TW': '雲朵純白', 'en-US': 'Cloud White' }, hex: '#E2E8F0' },
    ],
    optionLabel: { 'zh-TW': '鞋碼 (US)', 'en-US': 'US Shoe Size' },
    options: [
      { id: 'us8', label: { 'zh-TW': 'US 8 (26.0 cm)', 'en-US': 'US 8 / EU 41' }, priceDeltaUsd: 0 },
      { id: 'us9', label: { 'zh-TW': 'US 9 (27.0 cm)', 'en-US': 'US 9 / EU 42' }, priceDeltaUsd: 0 },
      { id: 'us10', label: { 'zh-TW': 'US 10 (28.0 cm)', 'en-US': 'US 10 / EU 43' }, priceDeltaUsd: 0 },
    ],
    rating: 4.6,
    reviewCount: 1290,
    ratingBreakdown: { 5: 73, 4: 17, 3: 6, 2: 2, 1: 2 },
    inStock: 38,
    isPrime: true,
    reviews: [
      {
        id: 'rev-f04-1',
        author: 'Leo Fang',
        rating: 5,
        title: { 'zh-TW': '帶去日本自由行每天走兩萬步完全不腳痛', 'en-US': 'Walked 15 miles a day in Tokyo with zero blisters' },
        body: {
          'zh-TW': '穿起來包覆感超好又很透氣，腳底緩震非常有彈性！',
          'en-US': 'Super breathable knit and plush heel cushioning out of the box.',
        },
        date: '2026-11-23',
        verifiedPurchase: true,
        helpfulCount: 24,
      },
    ],
  },
];
