import { Product } from '../../types';

export const BOOKS_PRODUCTS: Product[] = [
  {
    id: 'book-01',
    sku: 'SHP-BK-001',
    categoryId: 'books',
    brand: 'DesignPress',
    title: {
      'zh-TW': '設計系統實戰聖經：從 Design Token 到企業級跨平台組件庫',
      'en-US': 'Designing Systems at Scale: From Design Tokens to Enterprise Component Libraries',
    },
    subtitle: {
      'zh-TW': '精裝全彩印刷 420 頁・含 Figma Variables 與 React 實作案例',
      'en-US': 'Hardcover Full-Color 420pp • Figma Variables & React Token Pipelines',
    },
    description: {
      'zh-TW': '深入拆解全球頂尖科技公司如何建立高一致性的跨產品線設計系統。從語意化色彩 Token 命名、無障礙對比檢驗 (WCAG AA/AAA) 到工程師與設計師的 CI/CD 協作流程，完整收錄實務範本。',
      'en-US': 'A field-tested playbook on building durable multi-brand design systems. Covers semantic token architecture, WCAG contrast governance, Figma-to-code automation, and component API ergonomics.',
    },
    highlights: {
      'zh-TW': [
        '420 頁高磅數銅版全彩印刷，精裝穿線平攤閱讀不費力',
        '附贈 GitHub 範例專案與 W3C DTCG Token 轉換腳本',
        '獲 2026 數位產品設計年鑑年度推薦技術書單',
      ],
      'en-US': [
        '420 full-color pages in a lay-flat Smyth-sewn hardcover binding',
        'Includes access to companion GitHub repo and W3C Design Token scripts',
        'Covers dark mode theming, density dials, and accessible focus patterns',
      ],
    },
    specs: [
      { key: { 'zh-TW': '裝訂規格', 'en-US': 'Format' }, value: { 'zh-TW': '精裝全彩 420 頁', 'en-US': 'Hardcover, 420 Pages' } },
      { key: { 'zh-TW': '出版年份', 'en-US': 'Edition' }, value: { 'zh-TW': '2026 年第二版修訂', 'en-US': '2nd Revised Edition (2026)' } },
    ],
    priceUsd: 42.0,
    originalPriceUsd: 54.0,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
    ],
    optionLabel: { 'zh-TW': '版本格式', 'en-US': 'Format' },
    options: [
      { id: 'hardcover', label: { 'zh-TW': '精裝典藏實體書', 'en-US': 'Hardcover Print' }, priceDeltaUsd: 0 },
      { id: 'ebook_bundle', label: { 'zh-TW': '精裝實體書 + DRM-Free PDF/EPUB', 'en-US': 'Hardcover + Digital Bundle' }, priceDeltaUsd: 12 },
    ],
    rating: 4.9,
    reviewCount: 685,
    ratingBreakdown: { 5: 90, 4: 8, 3: 1, 2: 1, 1: 0 },
    inStock: 56,
    isPrime: true,
    isBestSeller: true,
    isChoice: true,
    reviews: [
      {
        id: 'rev-b01-1',
        author: 'Vivian Tsai',
        rating: 5,
        title: { 'zh-TW': '目前看過把 Design Tokens 與前端程式碼接軌寫得最清楚的書', 'en-US': 'Bridges Figma tokens and React CSS variables like no other book' },
        body: {
          'zh-TW': '我們團隊直接照著第四章的語意層架構重構了後台元件庫，維護成本少一半。',
          'en-US': 'Our product team adopted the Chapter 4 semantic token taxonomy and cut UI regressions in half.',
        },
        date: '2026-11-20',
        verifiedPurchase: true,
        helpfulCount: 39,
      },
    ],
  },
  {
    id: 'book-02',
    sku: 'SHP-BK-002',
    categoryId: 'books',
    brand: 'CodeCraft',
    title: {
      'zh-TW': 'React 19 與現代 TypeScript 企業級電商架構實戰',
      'en-US': 'Modern React 19 & TypeScript Architecture for High-Conversion Web Apps',
    },
    subtitle: {
      'zh-TW': '狀態管理模式・效能剖析與核心 Web Vitals 優化指南',
      'en-US': 'State Patterns • Rendering Performance • Core Web Vitals Mastery',
    },
    description: {
      'zh-TW': '由資深前端架構師撰寫，以真實大型電商與 SaaS 專案為藍本，深入探討 React 19 並發渲染、Zustand 持久化設計、URL 狀態同步與無障礙互動元件實作。',
      'en-US': 'Written by staff frontend engineers. Uses real-world marketplace architecture to dissect React 19 concurrent rendering, Zustand persistence, URL state sync, and accessible UI engineering.',
    },
    highlights: {
      'zh-TW': [
        '涵蓋 React 19、TypeScript 嚴格型別推導與 Tailwind CSS v4 實戰',
        '詳細圖解購物車多變體合併演算法與搜尋防抖優化',
        '適合準備接案作品集或進階前端架構面試的工程師',
      ],
      'en-US': [
        'Covers React 19, strict TypeScript generics, and Tailwind CSS v4',
        'Deep dives into faceted search filtering, URL state, and optimistic UI',
        'Ideal for freelance engineers and senior frontend architecture prep',
      ],
    },
    specs: [
      { key: { 'zh-TW': '頁數', 'en-US': 'Pages' }, value: { 'zh-TW': '512 頁雙色印刷', 'en-US': '512 Pages' } },
      { key: { 'zh-TW': '語言', 'en-US': 'Language' }, value: { 'zh-TW': '繁體中文 / English Technical Terms', 'en-US': 'English / Bilingual Code Notes' } },
    ],
    priceUsd: 36.0,
    originalPriceUsd: 45.0,
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.8,
    reviewCount: 412,
    ratingBreakdown: { 5: 85, 4: 11, 3: 3, 2: 1, 1: 0 },
    inStock: 44,
    isPrime: true,
    reviews: [
      {
        id: 'rev-b02-1',
        author: 'Dennis Wu',
        rating: 5,
        title: { 'zh-TW': '乾貨滿滿，電商篩選跟狀態設計寫得超實用', 'en-US': 'Packed with practical e-commerce state patterns' },
        body: {
          'zh-TW': '不講空泛理論，每章都能直接拿來套用到接案專案裡面。',
          'en-US': 'Zero fluff — every pattern translates directly to client production builds.',
        },
        date: '2026-11-11',
        verifiedPurchase: true,
        helpfulCount: 19,
      },
    ],
  },
  {
    id: 'book-03',
    sku: 'SHP-BK-003',
    categoryId: 'books',
    brand: 'IndiePress',
    title: {
      'zh-TW': '一人工作室獲利法則：自由接案與數位產品的報價談判術',
      'en-US': 'The Solo Studio Playbook: Pricing, Client Acquisition & Freelance Craft',
    },
    subtitle: {
      'zh-TW': '高轉換作品集設計・價值定價策略・合約與里程碑範本',
      'en-US': 'High-Trust Portfolios • Value-Based Pricing • Client Retention',
    },
    description: {
      'zh-TW': '專為獨立接案開發者與設計顧問撰寫的商業實戰指南。教你如何透過展示高完成度作品集吸引優質案主，跳脫低價削價競爭，建立穩定續約的合作模式。',
      'en-US': 'An actionable business handbook for freelance engineers and designers. Learn how to craft portfolio flagships that attract premium clients and structure value-based proposals.',
    },
    highlights: {
      'zh-TW': [
        '收錄 12 份真實接案報價單與需求訪談 Checklists',
        '拆解「如何讓作品集自己幫你說話」的互動展示技巧',
      ],
      'en-US': [
        'Includes 12 battle-tested proposal & discovery interview checklists',
        'Breaks down interactive portfolio showcases that convert leads fast',
      ],
    },
    specs: [
      { key: { 'zh-TW': '裝訂', 'en-US': 'Format' }, value: { 'zh-TW': '平裝 288 頁', 'en-US': 'Paperback, 288 Pages' } },
    ],
    priceUsd: 24.5,
    originalPriceUsd: 32.0,
    images: [
      'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.8,
    reviewCount: 530,
    ratingBreakdown: { 5: 82, 4: 13, 3: 3, 2: 1, 1: 1 },
    inStock: 72,
    isPrime: true,
    lightningDeal: { claimedPercent: 48, endsInMinutes: 260 },
    reviews: [
      {
        id: 'rev-b03-1',
        author: 'Sam Lin',
        rating: 5,
        title: { 'zh-TW': '改變了我報價的方式，接案單價直接翻倍', 'en-US': 'Transformed how I scope projects and present portfolios' },
        body: {
          'zh-TW': '書中提到的「展示導覽體驗」理念超棒，讓案主三分鐘就看懂技術價值！',
          'en-US': 'The interactive showcase tips alone helped me close two major retainers.',
        },
        date: '2026-11-26',
        verifiedPurchase: true,
        helpfulCount: 25,
      },
    ],
  },
  {
    id: 'book-04',
    sku: 'SHP-BK-004',
    categoryId: 'books',
    brand: 'NordicPress',
    title: {
      'zh-TW': '極簡生活與深度專注：在數位過載時代找回思考力',
      'en-US': 'Calm Focus: Reclaiming Deep Attention in an Always-On World',
    },
    subtitle: {
      'zh-TW': '紐約時報暢銷書・附贈 30 天數位減法實踐筆記本',
      'en-US': 'International Bestseller • Includes 30-Day Analog Focus Workbook',
    },
    description: {
      'zh-TW': '結合認知心理學研究與實踐案例，帶領讀者打造不被通知打斷的深度工作儀式，重新找回高產出與內在平靜。',
      'en-US': 'Blending cognitive science with practical rituals, this bestseller helps knowledge workers eliminate notification fatigue and cultivate sustained creative flow.',
    },
    highlights: {
      'zh-TW': [
        '印刷採用溫潤不反光道林紙，長時間閱讀不傷眼',
        '隨書附贈特製週計畫筆記卡片組',
      ],
      'en-US': [
        'Printed on warm cream archival matte paper for comfortable evening reading',
        'Includes tear-out weekly deep-work planning cards',
      ],
    },
    specs: [
      { key: { 'zh-TW': '裝訂', 'en-US': 'Format' }, value: { 'zh-TW': '精裝 310 頁', 'en-US': 'Hardcover, 310 Pages' } },
    ],
    priceUsd: 21.0,
    originalPriceUsd: 28.0,
    images: [
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    ],
    rating: 4.7,
    reviewCount: 890,
    ratingBreakdown: { 5: 76, 4: 16, 3: 5, 2: 2, 1: 1 },
    inStock: 88,
    isPrime: true,
    reviews: [
      {
        id: 'rev-b04-1',
        author: 'Grace Ho',
        rating: 5,
        title: { 'zh-TW': '紙質與排版都很舒服，周末一口氣讀完', 'en-US': 'Clean typography and genuinely actionable daily habits' },
        body: {
          'zh-TW': '照著書裡「90分鐘無網路晨間衝刺」做了一個月，寫作跟工作效率明顯提升！',
          'en-US': 'Implemented the 90-minute morning offline block and doubled my deep-work output.',
        },
        date: '2026-11-08',
        verifiedPurchase: true,
        helpfulCount: 12,
      },
    ],
  },
];
