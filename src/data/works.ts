import type { Locale } from '@/i18n/config';

export type WorkDiscipline = 'engineering' | 'design' | 'creative-code';

export type WorkSchematicKey = 'erp' | 'atelier' | 'grid' | 'engine';

export interface LocalizedText {
  en: string;
  'zh-tw': string;
}

export interface WorkMetric {
  label: LocalizedText;
  value: LocalizedText;
}

export interface WorkItem {
  slug: string;
  index: string;
  year: string;
  discipline: WorkDiscipline;
  schematic: WorkSchematicKey;
  featured: boolean;
  title: LocalizedText;
  summary: LocalizedText;
  role: LocalizedText;
  stack: readonly string[];
  context: LocalizedText;
  architecture: LocalizedText;
  outcome: LocalizedText;
  metrics: readonly WorkMetric[];
}

export const WORKS: readonly WorkItem[] = [
  {
    slug: 'erp-architecture',
    index: '01',
    year: '2025',
    discipline: 'engineering',
    schematic: 'erp',
    featured: true,
    title: {
      en: 'ERP Architecture',
      'zh-tw': '企業資源規劃系統架構',
    },
    summary: {
      en: 'Modular inventory, procurement, and fulfillment web platform built around deterministic state transitions and tabular workflows.',
      'zh-tw': '以明確狀態轉換與表格式作業流程為核心的模組化庫存、採購與出貨管理系統。',
    },
    role: {
      en: 'System Design & Frontend Engineering',
      'zh-tw': '系統設計與前端架構',
    },
    stack: ['TypeScript', 'React', 'Node.js', 'SQL'],
    context: {
      en: 'Operational teams relied on fragmented spreadsheets across procurement, warehouse stock, and order dispatch, causing reconciliation drift and delayed reporting.',
      'zh-tw': '營運團隊原先分散使用多份試算表管理採購、倉儲庫存與訂單出貨，導致帳務核對落差與報表延遲。',
    },
    architecture: {
      en: 'Structured domain boundaries around explicit ledger events, strict TypeScript API contracts, and keyboard-first data tables built on accessible primitives.',
      'zh-tw': '依據帳務事件切分領域邊界，導入嚴格 TypeScript API 契約與支援鍵盤操作的無障礙資料表元件。',
    },
    outcome: {
      en: 'Unified four operational workflows under a single predictable interface, cutting daily inventory reconciliation time and eliminating manual data transcription.',
      'zh-tw': '將四項核心作業整合至單一介面，大幅縮減每日盤點核對時間並消除人工重複謄寫。',
    },
    metrics: [
      {
        label: { en: 'Modules', 'zh-tw': '核心模組' },
        value: { en: '04 Domain Services', 'zh-tw': '04 項領域服務' },
      },
      {
        label: { en: 'Interaction', 'zh-tw': '操作模式' },
        value: { en: 'Keyboard-first Grid', 'zh-tw': '鍵盤優先表單網格' },
      },
      {
        label: { en: 'Data Integrity', 'zh-tw': '資料一致性' },
        value: { en: 'Relational SQL Ledger', 'zh-tw': '關聯式 SQL 帳本' },
      },
    ],
  },
  {
    slug: 'atelier-design-system',
    index: '02',
    year: '2025',
    discipline: 'design',
    schematic: 'atelier',
    featured: true,
    title: {
      en: 'Atelier Interface System',
      'zh-tw': 'Atelier 模組化設計系統',
    },
    summary: {
      en: 'Accessible component library inspired by industrial hardware faceplates, uniting React Aria behavior with monochrome Swiss grid tokens.',
      'zh-tw': '取材自工業硬體控制面板的無障礙元件庫，結合 React Aria 互動語意與單色瑞士網格設計代幣。',
    },
    role: {
      en: 'Design Systems Architect',
      'zh-tw': '設計系統架構師',
    },
    stack: ['React Aria', 'Tailwind CSS', 'TypeScript', 'Figma'],
    context: {
      en: 'Multiple web applications diverged in spacing rhythm, focus handling, and keyboard accessibility, increasing review friction between design and engineering.',
      'zh-tw': '多項網頁產品在間距節奏、焦點狀態與鍵盤無障礙規範上產生分歧，增加設計與工程端的校對成本。',
    },
    architecture: {
      en: 'Defined semantic neutral CSS variables for dual light/dark surfaces, paired with thin React Aria primitive wrappers enforcing WAI-ARIA state contracts.',
      'zh-tw': '定義雙亮暗模式語意化中性色變數，並封裝輕量 React Aria 基礎元件以強制落實 WAI-ARIA 狀態規格。',
    },
    outcome: {
      en: 'Standardized typography scales, 1px hairline layout grids, and zero-runtime-overhead theme switching across product surfaces.',
      'zh-tw': '統一跨產品排版比例、1px 結構細線網格以及無閃爍亮暗主題切換機制。',
    },
    metrics: [
      {
        label: { en: 'Accessibility', 'zh-tw': '無障礙標準' },
        value: { en: 'WAI-ARIA APG', 'zh-tw': 'WAI-ARIA APG 規範' },
      },
      {
        label: { en: 'Token Surface', 'zh-tw': '色彩代幣' },
        value: { en: 'Neutral Dual-Theme', 'zh-tw': '中性雙模式變數' },
      },
      {
        label: { en: 'Primitives', 'zh-tw': '基礎元件' },
        value: { en: 'React Aria + CVA', 'zh-tw': 'React Aria + CVA' },
      },
    ],
  },
  {
    slug: 'generative-grid-study',
    index: '03',
    year: '2024',
    discipline: 'creative-code',
    schematic: 'grid',
    featured: false,
    title: {
      en: 'Parametric Grid Study',
      'zh-tw': '參數化網格視覺研究',
    },
    summary: {
      en: 'Deterministic canvas experiments translating Swiss typographic proportions and mathematical subdivisions into real-time monochrome compositions.',
      'zh-tw': '將瑞士排版比例與數學分割轉譯為即時單色幾何構圖的確定性畫布實驗。',
    },
    role: {
      en: 'Creative Technologist',
      'zh-tw': '創意程式開發',
    },
    stack: ['TypeScript', 'Canvas 2D', 'Blender', 'GLSL'],
    context: {
      en: 'Investigated how strict modular grids can generate visual rhythm solely through proportion, density, and contrast without decorative color.',
      'zh-tw': '探討如何在不使用裝飾色彩的前提下，僅透過比例、密度與對比建立嚴謹模組化網格的視覺節奏。',
    },
    architecture: {
      en: 'Implemented seeded subdivision algorithms with explicit parameter controls for grid ratio, stroke weight, and spatial cadence.',
      'zh-tw': '實作具隨機種子的遞迴分割演算法，並顯式暴露網格比例、線寬與空間節奏參數。',
    },
    outcome: {
      en: 'Produced reproducible SVG and high-resolution raster studies used as structural visual motifs across digital publications.',
      'zh-tw': '產出可重現的向量 SVG 與高解析度視覺研究成品，作為數位出版品之結構視覺語彙。',
    },
    metrics: [
      {
        label: { en: 'Determinism', 'zh-tw': '確定性' },
        value: { en: 'Seeded PRNG', 'zh-tw': '種子控制隨機數' },
      },
      {
        label: { en: 'Output', 'zh-tw': '輸出格式' },
        value: { en: 'Vector SVG / Canvas', 'zh-tw': '向量 SVG／畫布' },
      },
      {
        label: { en: 'Palette', 'zh-tw': '色域限制' },
        value: { en: '1-bit / Greyscale', 'zh-tw': '單色灰階' },
      },
    ],
  },
  {
    slug: 'editorial-publishing-engine',
    index: '04',
    year: '2026',
    discipline: 'engineering',
    schematic: 'engine',
    featured: false,
    title: {
      en: 'Bilingual Publishing Architecture',
      'zh-tw': '雙語靜態出版與內容引擎',
    },
    summary: {
      en: 'Zero-bloat static architecture built with Astro, typed localization dictionaries, automated lint gates, and end-to-end verification.',
      'zh-tw': '採用 Astro、強型別雙語字典、自動化靜態檢查與端對端驗證建構的輕量靜態出版架構。',
    },
    role: {
      en: 'Lead Architect',
      'zh-tw': '主導架構師',
    },
    stack: ['Astro', 'TypeScript', 'ESLint', 'Playwright'],
    context: {
      en: 'Replacing legacy imperative DOM scripts with a statically verified, accessible bilingual web platform enforcing code and commit hygiene.',
      'zh-tw': '汰換既有原生命令式腳本，建置具備靜態型別驗證、雙語路由與提交規範檢查的現代化網站平台。',
    },
    architecture: {
      en: 'Combined Astro islands for minimal client JavaScript, typed English/Traditional Chinese routing, Husky commit hooks, and integration E2E tests.',
      'zh-tw': '結合 Astro 島嶼架構最小化前端腳本體積，整合中英路由、Husky 提交檢查與整合式端對端測試。',
    },
    outcome: {
      en: 'Delivered sub-second static pages, strict accessibility conformance, and deterministic build verification.',
      'zh-tw': '實現高速靜態載入、嚴格無障礙相容性與可重現的建置品質驗證流程。',
    },
    metrics: [
      {
        label: { en: 'Hydration', 'zh-tw': '前端水合' },
        value: { en: 'Islands Only', 'zh-tw': '僅互動元件水合' },
      },
      {
        label: { en: 'Locales', 'zh-tw': '支援語系' },
        value: { en: 'EN / ZH-TW', 'zh-tw': '英文／繁體中文' },
      },
      {
        label: { en: 'Quality Gate', 'zh-tw': '品質閘門' },
        value: { en: 'ESLint + E2E', 'zh-tw': 'ESLint + 端對端測試' },
      },
    ],
  },
] as const;

export function getLocalizedText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return WORKS.find((work) => work.slug === slug);
}

export function getAdjacentWorks(slug: string): {
  previous: WorkItem | null;
  next: WorkItem | null;
} {
  const index = WORKS.findIndex((work) => work.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? WORKS[index - 1] : null,
    next: index < WORKS.length - 1 ? WORKS[index + 1] : null,
  };
}
