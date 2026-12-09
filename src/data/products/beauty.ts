import { Product } from '../../types';

export const BEAUTY_PRODUCTS: Product[] = [
  {
    id: 'beau-01',
    sku: 'SHP-BT-001',
    categoryId: 'beauty',
    brand: 'LuminaSkin',
    title: {
      'zh-TW': 'LuminaSkin 15% 高穩定維他命C + 阿魏酸光采亮白精華液 (30ml)',
      'en-US': 'LuminaSkin 15% Vitamin C + Ferulic Acid Brightening Serum (30ml)',
    },
    subtitle: {
      'zh-TW': '無香精無酒精溫和配方・抗暗沉撫平細紋・深色避光滴管瓶',
      'en-US': 'Fragrance-Free • Antioxidant Radiance Boost • UV-Shielded Dropper',
    },
    description: {
      'zh-TW': '結合 15% 左旋維他命 C、0.5% 阿魏酸與維生素 E 的黃金抗氧化鐵三角，質地清爽好吸收不黏膩，早C保養步驟快速提亮蠟黃膚色，強化日間防護力。',
      'en-US': 'Formulated with a synergistic trio of 15% L-ascorbic acid, 0.5% ferulic acid, and vitamin E. Absorbs weightlessly to visibly brighten dullness and boost daytime antioxidant defense.',
    },
    highlights: {
      'zh-TW': [
        '經皮膚科醫師敏感肌測試，無人工香精、Paraben 防腐劑與酒精',
        'pH 3.3 黃金活性酸鹼值，確保成分高滲透吸收',
        '琥珀色避光玻璃滴管瓶身，減緩氧化維持新鮮活性',
      ],
      'en-US': [
        'Dermatologist-tested for sensitive skin; zero fragrance, alcohol, or parabens',
        'Optimal pH 3.3 formulation maximizes L-ascorbic acid stability',
        'Amber UV-protective glass bottle preserves potency to the last drop',
      ],
    },
    specs: [
      { key: { 'zh-TW': '容量', 'en-US': 'Volume' }, value: { 'zh-TW': '30 ml / 1.0 fl oz', 'en-US': '30 ml / 1.0 fl oz' } },
      { key: { 'zh-TW': '適用膚質', 'en-US': 'Skin Type' }, value: { 'zh-TW': '全膚質適用 (含敏弱肌)', 'en-US': 'All Skin Types including Sensitive' } },
    ],
    priceUsd: 48.0,
    originalPriceUsd: 62.0,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    ],
    optionLabel: { 'zh-TW': '容量規格', 'en-US': 'Bottle Size' },
    options: [
      { id: '30ml', label: { 'zh-TW': '30 ml 標準瓶', 'en-US': '30 ml Standard' }, priceDeltaUsd: 0 },
      { id: '50ml', label: { 'zh-TW': '50 ml 加大容量版', 'en-US': '50 ml Value Size' }, priceDeltaUsd: 24 },
    ],
    rating: 4.8,
    reviewCount: 2340,
    ratingBreakdown: { 5: 82, 4: 12, 3: 4, 2: 1, 1: 1 },
    inStock: 60,
    isPrime: true,
    isBestSeller: true,
    isChoice: true,
    reviews: [
      {
        id: 'rev-bt01-1',
        author: 'Chloe Liu',
        rating: 5,
        title: { 'zh-TW': '擦完兩週透亮非常有感，妝前用完全不搓泥', 'en-US': 'Visible glow in two weeks and layers cleanly under sunscreen' },
        body: {
          'zh-TW': '質地像水一樣秒吸收，後續擦防曬跟粉底都很服貼，已經回購第三瓶！',
          'en-US': 'Absorbs like water with zero tackiness under SPF and makeup. On my third bottle now.',
        },
        date: '2026-11-30',
        verifiedPurchase: true,
        helpfulCount: 41,
      },
    ],
  },
  {
    id: 'beau-02',
    sku: 'SHP-BT-002',
    categoryId: 'beauty',
    brand: 'AeroCare',
    title: {
      'zh-TW': 'AeroCare AirFlow Pro 11萬轉高速負離子溫控吹風機',
      'en-US': 'AeroCare AirFlow Pro High-Velocity Negative Ion Hair Dryer',
    },
    subtitle: {
      'zh-TW': '2億高濃度負離子撫平毛躁・58dB 降噪・智慧冷熱交替控溫',
      'en-US': '200M Negative Ions • 58dB Low Noise • Smart Thermo-Control',
    },
    description: {
      'zh-TW': '搭載 110,000 RPM 無刷數位馬達與每秒 100 次精準測溫晶片，不用高溫烘烤即可快速吹乾長髮，同時釋放高濃度負離子鎖住髮絲水潤光澤。',
      'en-US': 'Powered by a 110,000 RPM brushless motor and a microchip measuring air temp 100x per second. Dries thick hair in half the time without extreme heat damage.',
    },
    highlights: {
      'zh-TW': [
        '極輕僅 345 克機身配重均衡，吹整長髮手臂不痠痛',
        'LED 三色光環即時顯示溫度（冷風/溫風/冷熱循環）',
        '磁吸式集風吹嘴與防捲髮濾網，清潔保養更輕鬆',
      ],
      'en-US': [
        'Ultra-lightweight 345g balanced handle prevents arm fatigue',
        'LED ring indicator for Cool, Warm, and Alternating Circulate modes',
        '360° magnetic styling nozzle and self-cleaning micro-mesh filter',
      ],
    },
    specs: [
      { key: { 'zh-TW': '馬達轉速', 'en-US': 'Motor' }, value: { 'zh-TW': '110,000 RPM 高速無刷馬達', 'en-US': '110,000 RPM Digital Brushless' } },
      { key: { 'zh-TW': '主機重量', 'en-US': 'Weight' }, value: { 'zh-TW': '345 g (不含線)', 'en-US': '345 g (Body Only)' } },
    ],
    priceUsd: 119.0,
    originalPriceUsd: 159.0,
    images: [
      'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'pearl', label: { 'zh-TW': '珍珠星霧白', 'en-US': 'Pearl Mist' }, hex: '#F1F5F9' },
      { id: 'rose_gold', label: { 'zh-TW': '香檳玫瑰金', 'en-US': 'Champagne Rose' }, hex: '#E11D48' },
    ],
    rating: 4.9,
    reviewCount: 1560,
    ratingBreakdown: { 5: 88, 4: 9, 3: 2, 2: 1, 1: 0 },
    inStock: 23,
    isPrime: true,
    lightningDeal: { claimedPercent: 89, endsInMinutes: 110 },
    reviews: [
      {
        id: 'rev-bt02-1',
        author: 'Megan Hsu',
        rating: 5,
        title: { 'zh-TW': '吹乾速度比舊吹風機快一倍，頭髮變好順！', 'en-US': 'Cut drying time in half and left hair silky smooth' },
        body: {
          'zh-TW': '冷熱交替模式超讚，吹完頭皮不悶熱而且完全不會毛躁靜電。',
          'en-US': 'Alternating warm/cool mode protects color-treated hair and eliminates frizz.',
        },
        date: '2026-12-02',
        verifiedPurchase: true,
        helpfulCount: 37,
      },
    ],
  },
  {
    id: 'beau-03',
    sku: 'SHP-BT-003',
    categoryId: 'beauty',
    brand: 'SoniClean',
    title: {
      'zh-TW': 'SoniClean Pro 磁懸浮聲波電動牙刷 + UV 紫外線旅行充電盒',
      'en-US': 'SoniClean Pro Sonic Electric Toothbrush with UV Travel Charging Case',
    },
    subtitle: {
      'zh-TW': '每分鐘 42,000 次微震・5 種潔齒模式・單次充電續航 60 天',
      'en-US': '42,000 VPM Sonic • 5 Brushing Modes • 60-Day Battery + UV Case',
    },
    description: {
      'zh-TW': '高效磁懸浮聲波馬達產生微氣泡水流，深入清潔牙縫與牙齦溝盲區。內附杜邦軟毛刷頭 4 支與 Type-C UV-C 殺菌旅行盒，出差旅遊依然維持口腔清新健康。',
      'en-US': 'High-frequency magnetic sonic pulses drive micro-bubbles between teeth for effortless plaque removal. Includes 4 DuPont soft-bristle heads and a USB-C UV-C sanitizing travel case.',
    },
    highlights: {
      'zh-TW': [
        '智慧過壓感應燈環，刷太用力時自動降頻保護牙齦琺瑯質',
        '2 分鐘智慧定時與每 30 秒換區提醒',
        'IPX7 全機防水可直接沖洗，USB-C 直充 60 天超長續航',
      ],
      'en-US': [
        'Smart pressure sensor alerts and reduces pulse intensity to protect gums',
        '2-minute auto timer with 30-second quadrant pacer',
        'IPX7 waterproof body with 60-day USB-C rechargeable battery',
      ],
    },
    specs: [
      { key: { 'zh-TW': '震動頻率', 'en-US': 'Frequency' }, value: { 'zh-TW': '42,000 次/分鐘', 'en-US': 'Up to 42,000 VPM' } },
      { key: { 'zh-TW': '隨附配件', 'en-US': 'Included' }, value: { 'zh-TW': '主機 + 4支刷頭 + UV 充電盒', 'en-US': 'Handle + 4 Brush Heads + UV Case' } },
    ],
    priceUsd: 69.0,
    originalPriceUsd: 95.0,
    images: [
      'https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'midnight', label: { 'zh-TW': '曜石黑', 'en-US': 'Midnight Black' }, hex: '#0F172A' },
      { id: 'mint', label: { 'zh-TW': '冰川薄荷白', 'en-US': 'Glacier Mint' }, hex: '#99F6E4' },
    ],
    rating: 4.7,
    reviewCount: 980,
    ratingBreakdown: { 5: 79, 4: 14, 3: 4, 2: 2, 1: 1 },
    inStock: 45,
    isPrime: true,
    reviews: [
      {
        id: 'rev-bt03-1',
        author: 'Victor Chen',
        rating: 5,
        title: { 'zh-TW': '刷完牙齒表面超光滑，紫外線旅行盒很實用', 'en-US': 'Dentist-clean feeling; UV travel case is super handy' },
        body: {
          'zh-TW': '充一次電帶去歐洲出差兩週完全不用帶線，馬達震動細膩不會震到手麻。',
          'en-US': 'Zero hand vibration rattle and lasted an entire two-week trip without packing a charger.',
        },
        date: '2026-11-17',
        verifiedPurchase: true,
        helpfulCount: 18,
      },
    ],
  },
  {
    id: 'beau-04',
    sku: 'SHP-BT-004',
    categoryId: 'beauty',
    brand: 'BotanicaLab',
    title: {
      'zh-TW': 'BotanicaLab 積雪草神經醯胺深層修護舒緩保濕乳霜 (75ml)',
      'en-US': 'BotanicaLab Centella + Ceramide Barrier Repair Moisturizing Cream (75ml)',
    },
    subtitle: {
      'zh-TW': '5重神經醯胺修護屏障・48小時長效鎖水・醫美術後適用',
      'en-US': '5X Ceramide Complex • 48h Hydration Lock • Sensitive-Safe',
    },
    description: {
      'zh-TW': '專為換季乾燥、泛紅敏弱與熬夜疲憊肌打造的修護乳霜。高純度積雪草萃取搭配五重仿生神經醯胺與角鯊烷，一抹化開形成透氣鎖水保護膜。',
      'en-US': 'Formulated for dry, reactive, and compromised skin barriers. High-purity Centella Asiatica pairs with 5 skin-identical ceramides and plant squalane to soothe redness and lock in hydration.',
    },
    highlights: {
      'zh-TW': [
        '零礦物油、零人工色素與零酒精，孕婦與敏弱肌皆可安心使用',
        '絲絨慕斯質地好推不悶痘，妝前保濕打底不卡粉',
      ],
      'en-US': [
        'Free of mineral oil, synthetic dyes, fragrance, and drying alcohols',
        'Whipped velvet texture absorbs smoothly without clogging pores',
      ],
    },
    specs: [
      { key: { 'zh-TW': '容量', 'en-US': 'Size' }, value: { 'zh-TW': '75 ml', 'en-US': '75 ml / 2.5 fl oz' } },
      { key: { 'zh-TW': '核心成分', 'en-US': 'Key Actives' }, value: { 'zh-TW': '積雪草苷 + 5重神經醯胺 + 植物角鯊烷', 'en-US': 'Madecassoside + 5 Ceramides + Squalane' } },
    ],
    priceUsd: 34.0,
    originalPriceUsd: 42.0,
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.8,
    reviewCount: 720,
    ratingBreakdown: { 5: 84, 4: 11, 3: 3, 2: 1, 1: 1 },
    inStock: 53,
    isPrime: true,
    reviews: [
      {
        id: 'rev-bt04-1',
        author: 'Nora Chang',
        rating: 5,
        title: { 'zh-TW': '換季鼻翼脫皮擦兩天就退紅穩定了', 'en-US': 'Calmed my winter flaking and redness in two nights' },
        body: {
          'zh-TW': '滋潤度很夠但完全不油膩，冷氣房睡整晚早上起床臉還是嫩的。',
          'en-US': 'Deeply nourishing without feeling heavy or greasy under AC all night.',
        },
        date: '2026-11-22',
        verifiedPurchase: true,
        helpfulCount: 14,
      },
    ],
  },
];
