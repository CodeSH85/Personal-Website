import type { Locale } from '@/i18n/config';

export interface SiteMessages {
  meta: {
    siteTitle: string;
    homeDescription: string;
    worksDescription: string;
    aboutDescription: string;
  };
  header: {
    brand: string;
    edition: string;
    nav: {
      index: string;
      works: string;
      about: string;
      contact: string;
    };
    controls: {
      languageLabel: string;
      themeLabel: string;
      dark: string;
      light: string;
      menuOpen: string;
      menuClose: string;
      menuTitle: string;
    };
  };
  home: {
    overviewIndex: string;
    name: string;
    disciplineLine: string;
    statement: string;
    ctaWorks: string;
    ctaContact: string;
    specHeading: string;
    specRoleLabel: string;
    specLocationLabel: string;
    specStackLabel: string;
    specStatusLabel: string;
    worksIndex: string;
    worksViewAll: string;
    capabilitiesIndex: string;
    contactIndex: string;
    contactIntro: string;
    contactChannelsHeading: string;
    copyEmail: string;
    copiedEmail: string;
  };
  works: {
    indexHeading: string;
    title: string;
    subtitle: string;
    filterLabel: string;
    categories: {
      all: string;
      engineering: string;
      design: string;
      'creative-code': string;
    };
    columns: {
      index: string;
      project: string;
      discipline: string;
      stack: string;
      year: string;
    };
    countSuffix: string;
    emptyState: string;
    backToWorks: string;
    specYear: string;
    specRole: string;
    specDiscipline: string;
    specStack: string;
    sectionContext: string;
    sectionArchitecture: string;
    sectionOutcome: string;
    metricsHeading: string;
    previousWork: string;
    nextWork: string;
  };
  about: {
    indexHeading: string;
    title: string;
    lead: string;
    principlesHeading: string;
    chronologyHeading: string;
    toolchainHeading: string;
    chronologyPeriod: string;
    chronologyRole: string;
    chronologyFocus: string;
  };
  contactForm: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    requiredError: string;
    emailError: string;
    submittedNotice: string;
    resetLabel: string;
  };
  footer: {
    colophon: string;
    backToTop: string;
  };
}

const EN_MESSAGES: SiteMessages = {
  meta: {
    siteTitle: 'Hank Chou — Art · Design · Code',
    homeDescription:
      'Personal website of Hank Chou, a multidisciplinary design engineer working across systems architecture, interfaces, and code.',
    worksDescription: 'Selected engineering, interface design, and creative coding works by Hank Chou.',
    aboutDescription: 'Background, design principles, chronology, and technical capabilities of Hank Chou.',
  },
  header: {
    brand: 'HANK CHOU',
    edition: 'SYS / V2',
    nav: {
      index: 'Index',
      works: 'Works',
      about: 'About',
      contact: 'Contact',
    },
    controls: {
      languageLabel: 'Language selection',
      themeLabel: 'Color theme selection',
      dark: 'Dark',
      light: 'Light',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      menuTitle: 'Navigation',
    },
  },
  home: {
    overviewIndex: '00 / Overview',
    name: 'Hank Chou',
    disciplineLine: 'Art · Design · Code',
    statement:
      'Design engineer constructing structured digital systems, typographic interfaces, and resilient web architecture with functional clarity.',
    ctaWorks: 'View Works',
    ctaContact: 'Contact',
    specHeading: 'Profile Spec',
    specRoleLabel: 'Role',
    specLocationLabel: 'Location',
    specStackLabel: 'Stack',
    specStatusLabel: 'Status',
    worksIndex: '01 / Selected Works',
    worksViewAll: 'All Works',
    capabilitiesIndex: '02 / Capabilities',
    contactIndex: '03 / Contact',
    contactIntro:
      'Available for system architecture, design engineering, and technical collaboration. Direct inquiries receive a response within two business days.',
    contactChannelsHeading: 'Direct Channels',
    copyEmail: 'Copy Email',
    copiedEmail: 'Copied',
  },
  works: {
    indexHeading: '01 / Archive',
    title: 'Selected Works',
    subtitle: 'Structured index of software architecture, interface systems, and generative studies.',
    filterLabel: 'Filter works by discipline',
    categories: {
      all: 'All',
      engineering: 'Engineering',
      design: 'Design',
      'creative-code': 'Creative Code',
    },
    columns: {
      index: 'No.',
      project: 'Project',
      discipline: 'Discipline',
      stack: 'Stack',
      year: 'Year',
    },
    countSuffix: 'entries',
    emptyState: 'No entries match the active discipline filter.',
    backToWorks: 'Back to Works',
    specYear: 'Year',
    specRole: 'Role',
    specDiscipline: 'Discipline',
    specStack: 'Stack',
    sectionContext: '01 / Context',
    sectionArchitecture: '02 / Architecture',
    sectionOutcome: '03 / Outcome',
    metricsHeading: 'Technical Parameters',
    previousWork: 'Previous',
    nextWork: 'Next',
  },
  about: {
    indexHeading: '02 / Monograph',
    title: 'About',
    lead:
      'Trained in industrial and visual design, focused on frontend engineering and structured web systems. Work prioritizes clarity, structural honesty, and long-term maintainability.',
    principlesHeading: '01 / Engineering & Design Principles',
    chronologyHeading: '02 / Chronology',
    toolchainHeading: '03 / Toolchain',
    chronologyPeriod: 'Period',
    chronologyRole: 'Role & Context',
    chronologyFocus: 'Focus',
  },
  contactForm: {
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'name@domain.com',
    messageLabel: 'Inquiry',
    messagePlaceholder: 'Project scope, timeline, or technical context',
    submitLabel: 'Transmit Inquiry',
    requiredError: 'This field is required.',
    emailError: 'Enter a valid email address.',
    submittedNotice: 'Inquiry prepared locally. Continue via your default mail client or send another message.',
    resetLabel: 'New Inquiry',
  },
  footer: {
    colophon: 'Built with Astro, TypeScript, React Aria, and Tailwind CSS.',
    backToTop: 'Top',
  },
};

const ZH_TW_MESSAGES: SiteMessages = {
  meta: {
    siteTitle: '周書漢 Hank Chou — 藝術・設計・程式',
    homeDescription: '周書漢個人網站，專注於系統架構、介面設計與前端軟體工程。',
    worksDescription: '周書漢之軟體系統、介面設計與參數化視覺作品目錄。',
    aboutDescription: '周書漢之個人背景、設計原則、經歷年表與技術能力索引。',
  },
  header: {
    brand: '周書漢',
    edition: 'SYS / V2',
    nav: {
      index: '首頁',
      works: '作品',
      about: '關於',
      contact: '聯絡',
    },
    controls: {
      languageLabel: '語系切換',
      themeLabel: '色彩模式切換',
      dark: '暗色',
      light: '亮色',
      menuOpen: '開啟導覽選單',
      menuClose: '關閉導覽選單',
      menuTitle: '頁面導覽',
    },
  },
  home: {
    overviewIndex: '00 / 概覽',
    name: '周書漢',
    disciplineLine: '藝術・設計・程式',
    statement:
      '跨領域設計工程師，專注於結構化數位系統、極簡排版介面與可維護的前端架構，以清晰的功能性作為實作核心。',
    ctaWorks: '檢視作品',
    ctaContact: '聯絡方式',
    specHeading: '基本規格',
    specRoleLabel: '定位',
    specLocationLabel: '地點',
    specStackLabel: '技術棧',
    specStatusLabel: '狀態',
    worksIndex: '01 / 精選作品',
    worksViewAll: '全部作品',
    capabilitiesIndex: '02 / 專業能力',
    contactIndex: '03 / 聯絡方式',
    contactIntro:
      '歡迎洽談系統架構設計、介面工程或技術協作。來信將於兩個工作天內回覆。',
    contactChannelsHeading: '聯絡管道',
    copyEmail: '複製信箱',
    copiedEmail: '已複製',
  },
  works: {
    indexHeading: '01 / 作品目錄',
    title: '精選作品',
    subtitle: '涵蓋軟體架構、模組化設計系統與參數化視覺實驗之結構化索引。',
    filterLabel: '依領域篩選作品',
    categories: {
      all: '全部',
      engineering: '系統工程',
      design: '介面設計',
      'creative-code': '創意程式',
    },
    columns: {
      index: '編號',
      project: '專案名稱',
      discipline: '領域',
      stack: '技術',
      year: '年份',
    },
    countSuffix: '筆項目',
    emptyState: '目前篩選條件無符合項目。',
    backToWorks: '返回作品目錄',
    specYear: '年份',
    specRole: '角色',
    specDiscipline: '領域',
    specStack: '技術棧',
    sectionContext: '01 / 問題背景',
    sectionArchitecture: '02 / 系統架構',
    sectionOutcome: '03 / 實作成果',
    metricsHeading: '技術參數',
    previousWork: '上一項作品',
    nextWork: '下一項作品',
  },
  about: {
    indexHeading: '02 / 個人誌',
    title: '關於周書漢',
    lead:
      '設計學系背景出身，現專注於前端軟體工程與數位系統架構。實作遵循結構誠實、高內聚低耦合與長期可維護性原則。',
    principlesHeading: '01 / 設計與工程原則',
    chronologyHeading: '02 / 經歷年表',
    toolchainHeading: '03 / 工具與技術矩陣',
    chronologyPeriod: '期間',
    chronologyRole: '職能與背景',
    chronologyFocus: '核心項目',
  },
  contactForm: {
    nameLabel: '姓名',
    namePlaceholder: '請輸入姓名',
    emailLabel: '電子郵件',
    emailPlaceholder: 'name@domain.com',
    messageLabel: '訊息內容',
    messagePlaceholder: '請簡述專案範圍、時程或技術需求',
    submitLabel: '送出訊息',
    requiredError: '此欄位為必填項目。',
    emailError: '請輸入有效的電子郵件格式。',
    submittedNotice: '訊息已於本地端整理完成，可透過預設郵件軟體寄出或重新填寫。',
    resetLabel: '撰寫新訊息',
  },
  footer: {
    colophon: '採用 Astro、TypeScript、React Aria 與 Tailwind CSS 建置。',
    backToTop: '頂端',
  },
};

const MESSAGES_BY_LOCALE: Record<Locale, SiteMessages> = {
  en: EN_MESSAGES,
  'zh-tw': ZH_TW_MESSAGES,
};

export function getMessages(locale: Locale): SiteMessages {
  return MESSAGES_BY_LOCALE[locale];
}
