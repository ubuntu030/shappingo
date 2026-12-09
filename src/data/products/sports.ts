import { Product } from '../../types';

export const SPORTS_PRODUCTS: Product[] = [
  {
    id: 'sprt-01',
    sku: 'SHP-SP-001',
    categoryId: 'sports',
    brand: 'IronCore',
    title: {
      'zh-TW': 'IronCore 單手快調 24kg 智慧可調式啞鈴 (單支含底座)',
      'en-US': 'IronCore Quick-Dial 52.5 lb (24kg) Adjustable Dumbbell with Tray',
    },
    subtitle: {
      'zh-TW': '15段重量一秒切換 (2.5–24kg)・取代15對傳統啞鈴・居家重訓首選',
      'en-US': '15 Weight Settings in 1 Second (5–52.5 lbs) • Space-Saving Home Gym',
    },
    description: {
      'zh-TW': '讓小坪數公寓也能擁有完整重訓室。只需單手旋轉防滑滾花握把上的撥盤，即可在 2.5 公斤至 24 公斤之間切換 15 種重量，省下 85% 居家空間。',
      'en-US': 'Turn any corner into a complete strength station. Rotate the knurled steel dial to select 15 increments from 5 to 52.5 lbs (2.5–24kg), replacing an entire dumbbell rack.',
    },
    highlights: {
      'zh-TW': [
        '15 段重量快速調整：2.5 / 3.5 / 4.5 / 5.5 / 7 / 9 / 11.5 / 14 / 16 / 18 / 20.5 / 22.5 / 24 kg',
        '雙重安全鎖定機構，離座自動鎖死槓片不晃動',
        '包膠靜音槓片設計，不傷木質地板與磁磚',
      ],
      'en-US': [
        '15 rapid weight increments from 2.5kg up to 24kg',
        'Dual-lock safety mechanism prevents plate rattle mid-set',
        'Thermoplastic-coated plates protect hardwood floors',
      ],
    },
    specs: [
      { key: { 'zh-TW': '重量範圍', 'en-US': 'Weight Range' }, value: { 'zh-TW': '2.5 kg – 24 kg (單支)', 'en-US': '5 – 52.5 lbs (2.5 – 24kg)' } },
      { key: { 'zh-TW': '佔地尺寸', 'en-US': 'Footprint' }, value: { 'zh-TW': '42 × 21 × 23 cm', 'en-US': '42 × 21 × 23 cm' } },
    ],
    priceUsd: 165.0,
    originalPriceUsd: 210.0,
    images: [
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'crimson', label: { 'zh-TW': '競技紅黑', 'en-US': 'Crimson Slate' }, hex: '#DC2626' },
      { id: 'obsidian', label: { 'zh-TW': '全黑重裝', 'en-US': 'All-Black' }, hex: '#0F172A' },
    ],
    optionLabel: { 'zh-TW': '購買組合', 'en-US': 'Bundle' },
    options: [
      { id: 'single', label: { 'zh-TW': '單支裝 (含專用底座)', 'en-US': 'Single Dumbbell + Tray' }, priceDeltaUsd: 0 },
      { id: 'pair', label: { 'zh-TW': '成對雙支裝 (最划算)', 'en-US': 'Matched Pair (2x + Trays)' }, priceDeltaUsd: 145 },
    ],
    rating: 4.9,
    reviewCount: 1340,
    ratingBreakdown: { 5: 86, 4: 10, 3: 2, 2: 1, 1: 1 },
    inStock: 16,
    isPrime: true,
    isBestSeller: true,
    isChoice: true,
    reviews: [
      {
        id: 'rev-s01-1',
        author: 'Dennis Huang',
        rating: 5,
        title: { 'zh-TW': '換重量超滑順不卡頓，直接省下去健身房時間', 'en-US': 'Smooth dial clicks — best home gym investment I made' },
        body: {
          'zh-TW': '買了成對組，做胸推跟深蹲非常穩固，體積比想像中小很多，放書桌旁剛剛好。',
          'en-US': 'Bought the pair. Solid lockup on heavy presses and takes up almost no corner space.',
        },
        date: '2026-11-26',
        verifiedPurchase: true,
        helpfulCount: 33,
      },
    ],
  },
  {
    id: 'sprt-02',
    sku: 'SHP-SP-002',
    categoryId: 'sports',
    brand: 'ZenFlow',
    title: {
      'zh-TW': 'ZenFlow 6mm 天然樹膠防滑加寬瑜珈墊 (附背帶)',
      'en-US': 'ZenFlow 6mm Natural Tree Rubber Non-Slip Yoga Mat with Strap',
    },
    subtitle: {
      'zh-TW': '濕止滑 PU 表層・無毒零 PVC・185×68cm 寬敞伸展空間',
      'en-US': 'Wet-Grip PU Topcoat • Eco Natural Rubber • Extra-Wide 185×68cm',
    },
    description: {
      'zh-TW': '專為流瑜珈、皮拉提斯與高強度核心訓練設計。即使流汗也能牢牢抓地不打滑，6mm 黃金厚度完美緩衝膝蓋與手腕關節壓力。',
      'en-US': 'Engineered for vinyasa, hot yoga, and core workouts. Open-cell PU top layer increases grip as you sweat, backed by 6mm dense natural rubber cushioning.',
    },
    highlights: {
      'zh-TW': [
        '乾濕雙效超強止滑紋理，下犬式穩如泰山',
        '雷射雕刻體位輔助線，精準對齊手腳位置',
        '通過 SGS 無毒檢測，不含塑化劑與刺激性氣味',
      ],
      'en-US': [
        'Laser-etched alignment lines help dial in posture symmetry',
        'Superior wet/dry traction prevents slipping in downward dog',
        'Zero PVC, zero toxic phthalates, and includes cotton carry strap',
      ],
    },
    specs: [
      { key: { 'zh-TW': '展開尺寸', 'en-US': 'Dimensions' }, value: { 'zh-TW': '185 × 68 × 0.6 cm', 'en-US': '185 × 68 × 0.6 cm' } },
      { key: { 'zh-TW': '材質', 'en-US': 'Material' }, value: { 'zh-TW': 'PU 親膚面 + 天然橡膠底', 'en-US': 'PU Top + Natural Tree Rubber' } },
    ],
    priceUsd: 59.0,
    originalPriceUsd: 79.0,
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'sage', label: { 'zh-TW': '鼠尾草綠', 'en-US': 'Sage Forest' }, hex: '#4D7C0F' },
      { id: 'slate', label: { 'zh-TW': '靜謐灰藍', 'en-US': 'Slate Blue' }, hex: '#334155' },
    ],
    rating: 4.8,
    reviewCount: 780,
    ratingBreakdown: { 5: 82, 4: 13, 3: 3, 2: 1, 1: 1 },
    inStock: 37,
    isPrime: true,
    lightningDeal: { claimedPercent: 71, endsInMinutes: 195 },
    reviews: [
      {
        id: 'rev-s02-1',
        author: 'Chloe Liu',
        rating: 5,
        title: { 'zh-TW': '止滑度跟知名大牌一樣好，價格卻只要一半', 'en-US': 'Same pro wet-grip performance at half the boutique price' },
        body: {
          'zh-TW': '攤開馬上就平貼地板不會捲邊，68cm 加寬做棒式跟側伸展舒服很多！',
          'en-US': 'Lays completely flat right out of the box and the extra width feels luxurious.',
        },
        date: '2026-11-19',
        verifiedPurchase: true,
        helpfulCount: 21,
      },
    ],
  },
  {
    id: 'sprt-03',
    sku: 'SHP-SP-003',
    categoryId: 'sports',
    brand: 'TrailPeak',
    title: {
      'zh-TW': 'TrailPeak Aero 2人超輕量防風防水登山露營帳篷',
      'en-US': 'TrailPeak Aero 2-Person Ultralight Waterproof Backpacking Tent',
    },
    subtitle: {
      'zh-TW': '僅重 1.75kg・7001 航太鋁合金營柱・PU3000mm 防暴雨外帳',
      'en-US': '1.75kg Trail Weight • 7001 Alloy Poles • 3000mm Waterproof Rainfly',
    },
    description: {
      'zh-TW': '專為百岳縱走與機車露營打造的三季雙人帳。自立式十字交叉鋁合金結構五分鐘即可完成搭設，雙門雙前庭設計方便兩人各自進出與擺放登山包。',
      'en-US': 'Freestanding 3-season backcountry tent built for alpine ridgelines and weekend camping. Dual doors and twin vestibules store boots and packs out of the rain.',
    },
    highlights: {
      'zh-TW': [
        '含外帳、內帳、營柱與地布總重僅 1.75kg，收納長度僅 42cm',
        '20D 雙線抗撕裂矽膠塗層尼龍布，耐水壓高達 3000mm',
        '全網紗透氣內帳，晴朗夜晚可直接觀星',
      ],
      'en-US': [
        'Ultralight 1.75kg packaged weight packs down to 42 × 15cm',
        '20D ripstop silicone-coated nylon rated to 3000mm hydrostatic head',
        'No-see-um mesh ceiling delivers panoramic stargazing and airflow',
      ],
    },
    specs: [
      { key: { 'zh-TW': '人數 / 重量', 'en-US': 'Capacity / Weight' }, value: { 'zh-TW': '2 人 / 1.75 kg', 'en-US': '2-Person / 1.75 kg' } },
      { key: { 'zh-TW': '搭設尺寸', 'en-US': 'Floor Size' }, value: { 'zh-TW': '215 × 135 × 110 cm', 'en-US': '215 × 135 × 110 cm' } },
    ],
    priceUsd: 179.0,
    originalPriceUsd: 229.0,
    images: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'amber', label: { 'zh-TW': '日出峽谷橘', 'en-US': 'Canyon Amber' }, hex: '#EA580C' },
      { id: 'moss', label: { 'zh-TW': '高山苔原綠', 'en-US': 'Alpine Moss' }, hex: '#15803D' },
    ],
    rating: 4.7,
    reviewCount: 415,
    ratingBreakdown: { 5: 76, 4: 15, 3: 6, 2: 2, 1: 1 },
    inStock: 12,
    isPrime: true,
    reviews: [
      {
        id: 'rev-s03-1',
        author: 'Ryan Chiang',
        rating: 5,
        title: { 'zh-TW': '合歡山強風夜裡表現非常穩，防結露不錯', 'en-US': 'Held rock solid in 40mph alpine gusts' },
        body: {
          'zh-TW': '第一次搭大概花不到五分鐘，雙側開門半夜上廁所不會吵醒隊友。',
          'en-US': 'Pitched in under 5 minutes at dusk and twin doors keep midnight exits quiet.',
        },
        date: '2026-11-05',
        verifiedPurchase: true,
        helpfulCount: 16,
      },
    ],
  },
  {
    id: 'sprt-04',
    sku: 'SHP-SP-004',
    categoryId: 'sports',
    brand: 'HydroPeak',
    title: {
      'zh-TW': 'HydroPeak 950ml 雙層真空不鏽鋼保冰保溫運動隨行壺',
      'en-US': 'HydroPeak 32oz (950ml) Insulated Stainless Steel Sports Flask',
    },
    subtitle: {
      'zh-TW': '24小時保冰 / 12小時保溫・18/8 醫療級不鏽鋼・防漏吸管與提把',
      'en-US': '24h Ice Cold / 12h Hot • 18/8 Pro-Grade Steel • Leakproof Chug Lid',
    },
    description: {
      'zh-TW': '戶外健行、健身房補水與辦公室日常必備。粉末霧面烤漆防刮防手滑，大口徑瓶口可輕鬆放入冰塊並徹底清洗。',
      'en-US': 'Powder-coated for a sweat-free grip from gym floors to mountain trails. Wide mouth fits full ice cubes easily and cleans in seconds.',
    },
    highlights: {
      'zh-TW': [
        'TempLock 雙層真空銅鍍內壁，保冰長達 24 小時不冒汗',
        '不含 BPA 食品級提把蓋，附贈防撞矽膠底套',
        '950ml 黃金大容量，減少頻繁裝水困擾',
      ],
      'en-US': [
        'Double-wall copper-lined vacuum insulation keeps drinks icy for 24h',
        'BPA-free leakproof carry cap plus matching protective silicone boot',
        'Generous 32oz (950ml) capacity minimizes mid-workout refills',
      ],
    },
    specs: [
      { key: { 'zh-TW': '容量', 'en-US': 'Volume' }, value: { 'zh-TW': '950 ml (32 oz)', 'en-US': '32 oz (950 ml)' } },
      { key: { 'zh-TW': '材質', 'en-US': 'Material' }, value: { 'zh-TW': '18/8 (304) 食品級不鏽鋼', 'en-US': '18/8 Food-Grade Stainless Steel' } },
    ],
    priceUsd: 34.0,
    originalPriceUsd: 45.0,
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'cobalt', label: { 'zh-TW': '深海鈷藍', 'en-US': 'Cobalt Blue' }, hex: '#0284C7' },
      { id: 'sand', label: { 'zh-TW': '沙漠岩灰', 'en-US': 'Desert Stone' }, hex: '#94A3B8' },
      { id: 'forest', label: { 'zh-TW': '松林深綠', 'en-US': 'Pine Green' }, hex: '#14532D' },
    ],
    rating: 4.9,
    reviewCount: 3120,
    ratingBreakdown: { 5: 89, 4: 8, 3: 2, 2: 1, 1: 0 },
    inStock: 120,
    isPrime: true,
    isBestSeller: true,
    reviews: [
      {
        id: 'rev-s04-1',
        author: 'Tina Wu',
        rating: 5,
        title: { 'zh-TW': '冰塊放隔天早上居然還沒融化', 'en-US': 'Ice cubes still rattling 20 hours later' },
        body: {
          'zh-TW': '附送底座矽膠套很貼心，放桌上不會敲出聲音，霧面漆質感很好。',
          'en-US': 'Silicone boot stops noisy clanks on my desk and zero condensation on the outside.',
        },
        date: '2026-12-01',
        verifiedPurchase: true,
        helpfulCount: 12,
      },
    ],
  },
];
