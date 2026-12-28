import type { LocalizedText } from '@/data/works';

export interface CapabilityGroup {
  index: string;
  title: LocalizedText;
  items: readonly string[];
}

export interface DesignPrinciple {
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ChronologyEntry {
  period: string;
  role: LocalizedText;
  focus: LocalizedText;
}

export interface ExternalChannel {
  label: string;
  href: string;
  display: string;
}

export const PROFILE_SPECS = {
  role: {
    en: 'Design Engineer',
    'zh-tw': '設計工程師',
  },
  location: {
    en: 'Taipei, Taiwan',
    'zh-tw': '台北，台灣',
  },
  stack: {
    en: 'Astro / TS / React Aria / Tailwind',
    'zh-tw': 'Astro / TS / React Aria / Tailwind',
  },
  status: {
    en: 'Available for Select Projects',
    'zh-tw': '開放精選專案合作',
  },
  email: 'hello@hankchou.dev',
} as const;

export const CAPABILITY_GROUPS: readonly CapabilityGroup[] = [
  {
    index: '01',
    title: {
      en: 'Design & Visual Systems',
      'zh-tw': '介面與視覺系統',
    },
    items: [
      'Swiss Grid & Typographic Hierarchy',
      'Design Tokens & Component Specs',
      'Figma / Illustrator / Photoshop',
      'Blender / 3D Prototyping',
    ],
  },
  {
    index: '02',
    title: {
      en: 'Frontend Architecture',
      'zh-tw': '前端軟體架構',
    },
    items: [
      'Astro / TypeScript / React',
      'React Aria / WAI-ARIA Accessibility',
      'Tailwind CSS / Design Systems',
      'Static Generation & Web Performance',
    ],
  },
  {
    index: '03',
    title: {
      en: 'Systems & Tooling',
      'zh-tw': '系統開發與工具鏈',
    },
    items: [
      'Node.js / REST API Design',
      'Relational SQL Data Modeling',
      'ESLint / Commitlint / CI Quality Gates',
      'Playwright Integration & E2E Testing',
    ],
  },
] as const;

export const DESIGN_PRINCIPLES: readonly DesignPrinciple[] = [
  {
    index: '01',
    title: {
      en: 'Functional Honesty',
      'zh-tw': '功能誠實性',
    },
    description: {
      en: 'Every visual division, label, and interactive control corresponds directly to system state and user intent without ornamental framing.',
      'zh-tw': '每一條視覺分隔線、標籤與互動控制皆直接對應系統狀態與操作意圖，不添加裝飾性框架。',
    },
  },
  {
    index: '02',
    title: {
      en: 'Structural Grid Discipline',
      'zh-tw': '嚴謹網格結構',
    },
    description: {
      en: 'Information hierarchy relies on alignment, typographic scale, and hairline spatial rules rather than nested containers.',
      'zh-tw': '資訊層級依靠對齊關係、字級比例與細線空間規則建立，避免多層巢狀容器堆疊。',
    },
  },
  {
    index: '03',
    title: {
      en: 'Accessible by Construction',
      'zh-tw': '內建無障礙語意',
    },
    description: {
      en: 'Interactive controls are assembled on React Aria state primitives so keyboard navigation, focus management, and ARIA semantics remain invariant.',
      'zh-tw': '互動元件建構於 React Aria 狀態基礎之上，確保鍵盤操作、焦點管理與 ARIA 語意一致可靠。',
    },
  },
  {
    index: '04',
    title: {
      en: 'Enforced Static Hygiene',
      'zh-tw': '自動化靜態紀律',
    },
    description: {
      en: 'Conventions are verified automatically through TypeScript strict checks, ESLint rules, commit hooks, and real browser E2E suites.',
      'zh-tw': '開發規範由 TypeScript 嚴格檢查、ESLint、提交鉤子與真實瀏覽器端對端測試自動把關。',
    },
  },
] as const;

export const CHRONOLOGY: readonly ChronologyEntry[] = [
  {
    period: '2025 — PRESENT',
    role: {
      en: 'Independent Design Engineer',
      'zh-tw': '獨立設計工程師',
    },
    focus: {
      en: 'Web architecture, React Aria design systems, bilingual static publishing, and end-to-end engineering.',
      'zh-tw': '網頁系統架構、React Aria 設計系統、雙語靜態出版架構與端對端品質工程。',
    },
  },
  {
    period: '2023 — 2025',
    role: {
      en: 'Frontend & Full-Stack Web Development',
      'zh-tw': '前端與全端網頁系統開發',
    },
    focus: {
      en: 'Enterprise ERP interfaces, RESTful Node.js services, SQL schemas, and component standardization.',
      'zh-tw': '企業 ERP 系統介面、Node.js API 服務、SQL 資料模型與元件標準化。',
    },
  },
  {
    period: '2020 — 2023',
    role: {
      en: 'Visual Design & Creative Coding',
      'zh-tw': '視覺設計與創意程式開發',
    },
    focus: {
      en: 'Design school foundation, typography, 3D visual exploration in Blender, and algorithmic Canvas studies.',
      'zh-tw': '設計學系專業訓練、排版系統、Blender 3D 視覺探索與演算法畫布實驗。',
    },
  },
] as const;

export const EXTERNAL_CHANNELS: readonly ExternalChannel[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/choush',
    display: 'github.com/choush',
  },
  {
    label: 'ArtStation',
    href: 'https://www.artstation.com/csh',
    display: 'artstation.com/csh',
  },
] as const;
