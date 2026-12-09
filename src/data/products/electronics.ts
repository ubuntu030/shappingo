import { Product } from '../../types';

export const ELECTRONICS_PRODUCTS: Product[] = [
  {
    id: 'elec-01',
    sku: 'SHP-EL-001',
    categoryId: 'electronics',
    brand: 'AuraSound',
    title: {
      'zh-TW': 'AuraSound Studio Pro 主動降噪無線耳罩耳機 (空間音訊旗艦版)',
      'en-US': 'AuraSound Studio Pro ANC Wireless Over-Ear Headphones with Spatial Audio',
    },
    subtitle: {
      'zh-TW': '48dB 混合式主動降噪・45小時超長續航・USB-C 無損音訊',
      'en-US': '48dB Hybrid ANC • 45-Hour Battery • Lossless USB-C Audio',
    },
    description: {
      'zh-TW': '專為跨國商務差旅與沉浸式音樂創作打造。採用雙晶片混合式降噪演算法，有效過濾高達 98% 環境低頻噪音，搭配記憶蛋白耳罩與航太級鋁合金頭樑，全天配戴依舊輕盈無壓。',
      'en-US': 'Engineered for creators and frequent flyers. Dual-chip hybrid ANC cancels up to 98% of ambient noise while plush memory-foam earcups and an anodized aluminum headband ensure all-day comfort.',
    },
    highlights: {
      'zh-TW': [
        '40mm 客製化鍍鈹動圈單體，支援 Hi-Res 與 LDAC 高解析無線傳輸',
        '48dB 自適應混合降噪，一鍵切換通透環境音模式',
        '單次充電續航高達 45 小時，快充 10 分鐘即可播放 5 小時',
        '支援雙裝置藍牙 5.4 無縫切換與頭部追蹤空間音訊',
      ],
      'en-US': [
        '40mm custom beryllium-coated drivers supporting Hi-Res & LDAC wireless audio',
        'Adaptive 48dB hybrid active noise cancellation with instant transparency mode',
        'Up to 45 hours battery life; 10-minute USB-C quick charge delivers 5 hours playback',
        'Bluetooth 5.4 multipoint pairing with dynamic head-tracking spatial audio',
      ],
    },
    specs: [
      { key: { 'zh-TW': '連線技術', 'en-US': 'Connectivity' }, value: { 'zh-TW': 'Bluetooth 5.4 / USB-C / 3.5mm', 'en-US': 'Bluetooth 5.4 / USB-C / 3.5mm' } },
      { key: { 'zh-TW': '續航時間', 'en-US': 'Battery Life' }, value: { 'zh-TW': '45 小時 (開啟降噪 34 小時)', 'en-US': '45 Hours (34h with ANC on)' } },
      { key: { 'zh-TW': '重量', 'en-US': 'Weight' }, value: { 'zh-TW': '254 公克', 'en-US': '254 g' } },
      { key: { 'zh-TW': '原廠保固', 'en-US': 'Warranty' }, value: { 'zh-TW': '2 年 Shappingo 官方換新保固', 'en-US': '2-Year Shappingo Replacement Warranty' } },
    ],
    priceUsd: 249.99,
    originalPriceUsd: 329.0,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'slate', label: { 'zh-TW': '午夜曜岩黑', 'en-US': 'Midnight Slate' }, hex: '#1E293B' },
      { id: 'silver', label: { 'zh-TW': '極光鈦銀', 'en-US': 'Titanium Silver' }, hex: '#CBD5E1' },
      { id: 'sand', label: { 'zh-TW': '暖沙金', 'en-US': 'Warm Sand' }, hex: '#D6B88D' },
    ],
    optionLabel: { 'zh-TW': '版本組合', 'en-US': 'Edition' },
    options: [
      { id: 'std', label: { 'zh-TW': '標準單機組', 'en-US': 'Standard Edition' }, priceDeltaUsd: 0 },
      { id: 'spatial', label: { 'zh-TW': '空間音訊 + 硬殼收納盒組', 'en-US': 'Spatial Audio + Hard Case Bundle' }, priceDeltaUsd: 30 },
    ],
    rating: 4.8,
    reviewCount: 2840,
    ratingBreakdown: { 5: 82, 4: 12, 3: 4, 2: 1, 1: 1 },
    inStock: 34,
    isPrime: true,
    isBestSeller: true,
    isChoice: true,
    lightningDeal: { claimedPercent: 78, endsInMinutes: 215 },
    reviews: [
      {
        id: 'rev-e01-1',
        author: 'Marcus Lin',
        rating: 5,
        title: { 'zh-TW': '飛機上幾乎完全安靜，配戴感超乎預期', 'en-US': 'Dead silent on transpacific flights and ultra comfortable' },
        body: {
          'zh-TW': '原本擔心頭戴式會夾頭，但這款蛋白耳罩非常柔軟。降噪開啟後引擎低頻幾乎消失，USB-C 直連 MacBook Pro 聽無損音樂細節超豐富！',
          'en-US': 'Zero clamping fatigue even after an 8-hour flight. ANC handles cabin hum effortlessly and USB-C lossless mode sounds crisp on my MacBook.',
        },
        date: '2026-11-24',
        verifiedPurchase: true,
        helpfulCount: 46,
        variantLabel: 'Midnight Slate',
      },
      {
        id: 'rev-e01-2',
        author: 'Claire Wu',
        rating: 4,
        title: { 'zh-TW': '音質很均衡，收納盒質感極佳', 'en-US': 'Balanced soundstage and premium carrying case' },
        body: {
          'zh-TW': '雙裝置切換很順暢，開會用筆電、手機來電能立刻接聽。唯一小缺點是夏天戶外戴稍微有點溫熱。',
          'en-US': 'Multipoint switching between my laptop and phone works seamlessly. Slightly warm outdoors in humid weather, otherwise 5 stars.',
        },
        date: '2026-11-12',
        verifiedPurchase: true,
        helpfulCount: 19,
        variantLabel: 'Titanium Silver',
      },
    ],
  },
  {
    id: 'elec-02',
    sku: 'SHP-EL-002',
    categoryId: 'electronics',
    brand: 'KeyForge',
    title: {
      'zh-TW': 'KeyForge K75 CNC 鋁合金三模熱插拔客製機械鍵盤',
      'en-US': 'KeyForge K75 CNC Aluminum Tri-Mode Hot-Swappable Mechanical Keyboard',
    },
    subtitle: {
      'zh-TW': 'Gasket 軟彈結構・PBT 雙色鍵帽・支援 QMK / VIA 改鍵',
      'en-US': 'Gasket Mount • Double-Shot PBT Keycaps • QMK/VIA Programmable',
    },
    description: {
      'zh-TW': '為軟體工程師與設計師打造的 75% 緊湊配置 CNC 全鋁機械鍵盤。五層消音棉填充帶來純淨麻將音手感，右上角獨立金屬旋鈕可直覺微調音量與螢幕亮度。',
      'en-US': 'A precision-milled 75% aluminum mechanical keyboard built for developers and designers. Five-layer acoustic dampening delivers a creamy thock, paired with a tactile rotary knob.',
    },
    highlights: {
      'zh-TW': [
        '6063 CNC 陽極氧化鋁合金外殼，沉穩紮實高達 1.65 公斤',
        '藍牙 5.1 / 2.4GHz 無線 / USB-C 有線三模連線，Mac 與 Windows 一鍵切換',
        '全鍵支援熱插拔（兼容 3-pin / 5-pin 軸體），預潤線性軸開箱即用',
        '內建 4000mAh 大電池，關閉背光最長可用 180 小時',
      ],
      'en-US': [
        'CNC-machined 6063 anodized aluminum chassis weighing 1.65kg for zero desk flex',
        'Tri-mode wireless (2.4GHz, Bluetooth 5.1, USB-C) with instant macOS/Windows toggle',
        'Full hot-swappable PCB (3-pin & 5-pin) with factory-lubed linear switches',
        '4000mAh rechargeable battery lasting up to 180 hours with backlight off',
      ],
    },
    specs: [
      { key: { 'zh-TW': '鍵盤配列', 'en-US': 'Layout' }, value: { 'zh-TW': '75% (82鍵 + 金屬旋鈕)', 'en-US': '75% (82 Keys + Rotary Knob)' } },
      { key: { 'zh-TW': '韌體支援', 'en-US': 'Firmware' }, value: { 'zh-TW': 'QMK / VIA 開源網頁改鍵', 'en-US': 'QMK / VIA Web Configurator' } },
      { key: { 'zh-TW': '鍵帽材質', 'en-US': 'Keycaps' }, value: { 'zh-TW': '1.5mm 加厚 PBT 雙色成型', 'en-US': '1.5mm Double-Shot PBT' } },
    ],
    priceUsd: 139.0,
    originalPriceUsd: 179.0,
    images: [
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'obsidian', label: { 'zh-TW': '碳黑灰', 'en-US': 'Carbon Obsidian' }, hex: '#0F172A' },
      { id: 'navy', label: { 'zh-TW': '深海藍', 'en-US': 'Deep Navy' }, hex: '#1E3A8A' },
    ],
    optionLabel: { 'zh-TW': '軸體選擇', 'en-US': 'Switch Type' },
    options: [
      { id: 'linear', label: { 'zh-TW': '晴空線性紅軸 (靜音順滑)', 'en-US': 'Sky Linear Switch (Smooth)' }, priceDeltaUsd: 0 },
      { id: 'tactile', label: { 'zh-TW': '茶韻段落軸 (清脆確認感)', 'en-US': 'Amber Tactile Switch (Crisp)' }, priceDeltaUsd: 10 },
    ],
    rating: 4.9,
    reviewCount: 1120,
    ratingBreakdown: { 5: 88, 4: 9, 3: 2, 2: 1, 1: 0 },
    inStock: 19,
    isPrime: true,
    isChoice: true,
    reviews: [
      {
        id: 'rev-e02-1',
        author: 'Kevin Tseng',
        rating: 5,
        title: { 'zh-TW': '寫程式一整天手指不累，旋鈕超好用', 'en-US': 'Dream typing feel for 10-hour coding days' },
        body: {
          'zh-TW': '線性軸出廠潤滑得很均勻，完全沒有彈簧音。接 Mac 使用 VIA 直接把 CapsLock 改成 Ctrl，效率提升很多。',
          'en-US': 'Factory lubing is spot-on with zero ping. Mapped CapsLock to Ctrl via VIA in 30 seconds.',
        },
        date: '2026-12-01',
        verifiedPurchase: true,
        helpfulCount: 31,
      },
    ],
  },
  {
    id: 'elec-03',
    sku: 'SHP-EL-003',
    categoryId: 'electronics',
    brand: 'ViewPeak',
    title: {
      'zh-TW': 'ViewPeak 27吋 4K UHD IPS 護眼雙向 Type-C 專業螢幕',
      'en-US': 'ViewPeak 27" 4K UHD IPS USB-C 90W Creator Monitor',
    },
    subtitle: {
      'zh-TW': '99% DCI-P3 廣色域・Delta E < 2 校色・一條線 90W 反向供電',
      'en-US': '99% DCI-P3 • Factory Calibrated Delta E < 2 • 90W USB-C PD',
    },
    description: {
      'zh-TW': '專為影像創作者、UI/UX 設計師與居家辦公打造的 4K IPS 顯示器。內建 KVM 切換器與 90W USB-C PD 供電，一條傳輸線即可同時輸出 4K 畫面並替筆電充電。',
      'en-US': 'Designed for UI designers and remote engineers. Features 99% DCI-P3 color accuracy, an integrated KVM switch, and single-cable 90W USB-C Power Delivery.',
    },
    highlights: {
      'zh-TW': [
        '3840 × 2160 4K 超高解析度，文字邊緣銳利無鋸齒',
        '出廠逐台校色 Delta E < 2，附贈專業校色報告',
        '人體工學升降旋轉支架，支援 90 度直立瀏覽程式碼',
        'TÜV 低藍光不閃屏認證，長時間盯螢幕更舒適',
      ],
      'en-US': [
        'Crisp 3840 × 2160 4K IPS panel with anti-glare matte coating',
        'Individually factory-calibrated (Delta E < 2) with included report',
        'Ergonomic height, tilt, swivel, and 90° pivot stand',
        'TÜV-certified hardware low blue light and flicker-free backlight',
      ],
    },
    specs: [
      { key: { 'zh-TW': '螢幕尺寸與面板', 'en-US': 'Panel' }, value: { 'zh-TW': '27 吋 IPS 4K UHD (60Hz)', 'en-US': '27" IPS 4K UHD (60Hz)' } },
      { key: { 'zh-TW': '色域覆蓋', 'en-US': 'Color Gamut' }, value: { 'zh-TW': '100% sRGB / 99% DCI-P3', 'en-US': '100% sRGB / 99% DCI-P3' } },
      { key: { 'zh-TW': '連接埠', 'en-US': 'Ports' }, value: { 'zh-TW': 'USB-C (90W) + HDMI 2.1 + DP 1.4 + USB Hub', 'en-US': 'USB-C (90W) + HDMI 2.1 + DP 1.4 + USB Hub' } },
    ],
    priceUsd: 359.0,
    originalPriceUsd: 449.0,
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'silver', label: { 'zh-TW': '太空鋁銀', 'en-US': 'Space Silver' }, hex: '#94A3B8' },
    ],
    rating: 4.7,
    reviewCount: 645,
    ratingBreakdown: { 5: 76, 4: 15, 3: 5, 2: 2, 1: 2 },
    inStock: 14,
    isPrime: true,
    lightningDeal: { claimedPercent: 64, endsInMinutes: 180 },
    reviews: [
      {
        id: 'rev-e03-1',
        author: 'Sophia Chang',
        rating: 5,
        title: { 'zh-TW': '桌面瞬間變超乾淨，一條 Type-C 搞定一切', 'en-US': 'Cleaned up my entire desk with one USB-C cable' },
        body: {
          'zh-TW': '接上筆電後同時充電加雙螢幕輸出，色彩跟 Mac Retina 幾乎沒有色差，做 Figma 設計稿超準確！',
          'en-US': 'Colors match my MacBook Retina remarkably well for UI design work, and 90W charging eliminates my power brick.',
        },
        date: '2026-11-30',
        verifiedPurchase: true,
        helpfulCount: 22,
      },
    ],
  },
  {
    id: 'elec-04',
    sku: 'SHP-EL-004',
    categoryId: 'electronics',
    brand: 'PulseFit',
    title: {
      'zh-TW': 'PulseFit Ultra GPS 鈦金屬藍寶石智慧運動腕錶',
      'en-US': 'PulseFit Ultra Titanium Sapphire GPS Multisport Smartwatch',
    },
    subtitle: {
      'zh-TW': '雙頻精準定位・14天超長續航・5ATM 防水心率血氧監測',
      'en-US': 'Dual-Band GPS • 14-Day Battery • 5ATM Waterproof Health Suite',
    },
    description: {
      'zh-TW': '專為馬拉松跑者、鐵人三項與都會菁英設計。航太級鈦金屬錶圈搭配防刮藍寶石鏡面，全天候精準追蹤心率變異度 (HRV)、睡眠恢復與離線地圖導航。',
      'en-US': 'Built for marathoners and outdoor athletes. Features a Grade-5 titanium bezel, sapphire crystal display, offline topo maps, and 24/7 HRV recovery tracking.',
    },
    highlights: {
      'zh-TW': [
        '1.43 吋 AMOLED 高亮度螢幕（峰值 2000 nits），烈日下依然清晰',
        'L1 + L5 雙頻五星 GPS 定位，都市高樓與山林間路線不飄移',
        '藍寶石玻璃鏡面 + 航太鈦合金邊框，抗刮耐磨',
        '支援 100+ 種運動模式與睡眠呼吸品質深度分析',
      ],
      'en-US': [
        '1.43" 2000-nit AMOLED display stays legible even in direct noon sunlight',
        'Dual-frequency L1+L5 GNSS GPS for pinpoint pace and trail accuracy',
        'Sapphire crystal lens paired with brushed Grade-5 titanium bezel',
        '100+ workout profiles with VO2 max and sleep recovery insights',
      ],
    },
    specs: [
      { key: { 'zh-TW': '錶徑尺寸', 'en-US': 'Case Size' }, value: { 'zh-TW': '46mm 鈦金屬錶殼', 'en-US': '46mm Titanium Case' } },
      { key: { 'zh-TW': '防水等級', 'en-US': 'Water Resistance' }, value: { 'zh-TW': '5ATM / IP68 游泳適用', 'en-US': '5ATM / IP68 Swim-Proof' } },
      { key: { 'zh-TW': '電池續航', 'en-US': 'Battery' }, value: { 'zh-TW': '日常 14 天 / GPS 連續 38 小時', 'en-US': '14 Days Daily / 38h Continuous GPS' } },
    ],
    priceUsd: 199.0,
    originalPriceUsd: 249.0,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80',
    ],
    colors: [
      { id: 'titanium', label: { 'zh-TW': '原色鈦', 'en-US': 'Natural Titanium' }, hex: '#94A3B8' },
      { id: 'black', label: { 'zh-TW': '極夜黑', 'en-US': 'Stealth Black' }, hex: '#1E293B' },
    ],
    optionLabel: { 'zh-TW': '錶帶材質', 'en-US': 'Strap Style' },
    options: [
      { id: 'fluoro', label: { 'zh-TW': '親膚氟橡膠運動錶帶', 'en-US': 'Fluoroelastomer Sport Band' }, priceDeltaUsd: 0 },
      { id: 'alpine', label: { 'zh-TW': '編織野徑尼龍錶帶組', 'en-US': 'Alpine Nylon Trail Loop' }, priceDeltaUsd: 15 },
    ],
    rating: 4.6,
    reviewCount: 930,
    ratingBreakdown: { 5: 72, 4: 18, 3: 6, 2: 2, 1: 2 },
    inStock: 26,
    isPrime: true,
    reviews: [
      {
        id: 'rev-e04-1',
        author: 'Jason Kuo',
        rating: 5,
        title: { 'zh-TW': '兩週充一次電真的回不去', 'en-US': '14-day battery life is a total game changer' },
        body: {
          'zh-TW': '河濱夜跑 GPS 抓訊號只要 3 秒，睡眠紀錄與訓練負荷建議也非常準確。',
          'en-US': 'Locks onto GPS in under 3 seconds and I only charge it twice a month.',
        },
        date: '2026-11-18',
        verifiedPurchase: true,
        helpfulCount: 15,
      },
    ],
  },
];
