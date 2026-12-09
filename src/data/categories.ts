import { Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'electronics',
    name: { 'zh-TW': '3C 電子與科技', 'en-US': 'Electronics & Tech' },
    shortName: { 'zh-TW': '3C 科技', 'en-US': 'Electronics' },
    description: {
      'zh-TW': '降噪耳機、客製鍵盤、4K 專業螢幕與智慧運動腕錶',
      'en-US': 'ANC headphones, mechanical keyboards, 4K monitors & smartwatches',
    },
    coverImage:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&q=80',
    quadTitle: { 'zh-TW': '升級您的高效能工作站', 'en-US': 'Upgrade your studio & desk' },
    accentColor: '#0284C7',
  },
  {
    id: 'home',
    name: { 'zh-TW': '質感居家與廚電', 'en-US': 'Home & Kitchen' },
    shortName: { 'zh-TW': '居家廚電', 'en-US': 'Home' },
    description: {
      'zh-TW': '義式濃縮咖啡機、空氣清淨機與極簡護眼照明',
      'en-US': 'Espresso machines, smart air purifiers & asymmetric desk lighting',
    },
    coverImage:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80',
    quadTitle: { 'zh-TW': '打造北歐精品居家美學', 'en-US': 'Modern home & coffee bar' },
    accentColor: '#059669',
  },
  {
    id: 'fashion',
    name: { 'zh-TW': '都會服飾與配件', 'en-US': 'Fashion & Gear' },
    shortName: { 'zh-TW': '服飾配件', 'en-US': 'Fashion' },
    description: {
      'zh-TW': '防潑水通勤後背包、極簡腕錶與美麗諾羊毛針織',
      'en-US': 'Ballistic commuter packs, Bauhaus watches & fine merino knitwear',
    },
    coverImage:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80',
    quadTitle: { 'zh-TW': '城市通勤與輕旅穿搭', 'en-US': 'Everyday carry & wardrobe' },
    accentColor: '#7C3AED',
  },
  {
    id: 'sports',
    name: { 'zh-TW': '運動健身與戶外', 'en-US': 'Sports & Outdoors' },
    shortName: { 'zh-TW': '運動戶外', 'en-US': 'Sports' },
    description: {
      'zh-TW': '可調式啞鈴、天然橡膠瑜珈墊與輕量登山帳篷',
      'en-US': 'Adjustable dumbbells, natural rubber mats & ultralight tents',
    },
    coverImage:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80',
    quadTitle: { 'zh-TW': '居家重訓與山野探險', 'en-US': 'Home gym & alpine trails' },
    accentColor: '#EA580C',
  },
  {
    id: 'books',
    name: { 'zh-TW': '商業與科技圖書', 'en-US': 'Books & Design' },
    shortName: { 'zh-TW': '精選圖書', 'en-US': 'Books' },
    description: {
      'zh-TW': '設計系統實戰、React 19 架構與獨立開發指南',
      'en-US': 'Design systems, React 19 architecture & solo studio handbooks',
    },
    coverImage:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=80',
    quadTitle: { 'zh-TW': '工程師與設計師必讀書單', 'en-US': 'Curated tech & design reads' },
    accentColor: '#B45309',
  },
  {
    id: 'beauty',
    name: { 'zh-TW': '美妝與個人護理', 'en-US': 'Beauty & Personal Care' },
    shortName: { 'zh-TW': '美妝護理', 'en-US': 'Beauty' },
    description: {
      'zh-TW': '維他命C亮白精華、高速負離子吹風機與音波牙刷',
      'en-US': 'Vitamin C serums, high-velocity hair dryers & sonic oral care',
    },
    coverImage:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80',
    quadTitle: { 'zh-TW': '高效保養與質感沐浴儀式', 'en-US': 'Daily skincare & self-care' },
    accentColor: '#DB2777',
  },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
