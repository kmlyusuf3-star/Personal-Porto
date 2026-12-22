import rawTranslations from "./legacyTranslations.json";

export type PortfolioLocale = "id" | "en-US" | "en-GB" | "de" | "zh-CN" | "ja" | "ru";

export interface LocalizedProjectContent {
  category?: string;
  description?: string;
  paragraphs?: string[];
  features?: string[];
  galleryCaptions?: string[];
  galleryAlts?: string[];
}

interface TranslationSource {
  locales: PortfolioLocale[];
  ui: Record<PortfolioLocale, Record<string, string>>;
  projectDetails: Partial<Record<PortfolioLocale, Record<string, LocalizedProjectContent>>>;
}

const source = rawTranslations as unknown as TranslationSource;

const hudCopy: Record<PortfolioLocale, Record<string, string>> = {
  id: {
    modeLabel: "MODE HUD",
    modeOverdrive: "OVERDRIVE",
    modeStealth: "STEALTH",
    modeForced: "MODE STATIS AKTIF",
    systemStatus: "STATUS SISTEM",
    systemReady: "TERBUKA UNTUK KOLABORASI",
    filterAndroid: "Android",
    navOpen: "Buka menu navigasi",
    navClose: "Tutup menu navigasi",
    scrollHint: "GULIR UNTUK MENJELAJAH",
    modalClose: "Tutup detail proyek",
    activeTabHint: "Gunakan tombol panah kiri dan kanan untuk berpindah kategori.",
  },
  "en-US": {
    modeLabel: "HUD MODE",
    modeOverdrive: "OVERDRIVE",
    modeStealth: "STEALTH",
    modeForced: "STATIC MODE ACTIVE",
    systemStatus: "SYSTEM STATUS",
    systemReady: "OPEN TO COLLABORATION",
    filterAndroid: "Android",
    navOpen: "Open navigation menu",
    navClose: "Close navigation menu",
    scrollHint: "SCROLL TO EXPLORE",
    modalClose: "Close project details",
    activeTabHint: "Use the left and right arrow keys to switch categories.",
  },
  "en-GB": {
    modeLabel: "HUD MODE",
    modeOverdrive: "OVERDRIVE",
    modeStealth: "STEALTH",
    modeForced: "STATIC MODE ACTIVE",
    systemStatus: "SYSTEM STATUS",
    systemReady: "OPEN TO COLLABORATION",
    filterAndroid: "Android",
    navOpen: "Open navigation menu",
    navClose: "Close navigation menu",
    scrollHint: "SCROLL TO EXPLORE",
    modalClose: "Close project details",
    activeTabHint: "Use the left and right arrow keys to switch categories.",
  },
  de: {
    modeLabel: "HUD-MODUS",
    modeOverdrive: "OVERDRIVE",
    modeStealth: "STEALTH",
    modeForced: "STATISCHER MODUS AKTIV",
    systemStatus: "SYSTEMSTATUS",
    systemReady: "OFFEN FÜR ZUSAMMENARBEIT",
    filterAndroid: "Android",
    navOpen: "Navigation öffnen",
    navClose: "Navigation schließen",
    scrollHint: "WEITER SCROLLEN",
    modalClose: "Projektdetails schließen",
    activeTabHint: "Mit den Pfeiltasten links und rechts die Kategorie wechseln.",
  },
  "zh-CN": {
    modeLabel: "HUD 模式",
    modeOverdrive: "增强模式",
    modeStealth: "静态模式",
    modeForced: "已启用静态模式",
    systemStatus: "系统状态",
    systemReady: "欢迎合作",
    filterAndroid: "Android",
    navOpen: "打开导航菜单",
    navClose: "关闭导航菜单",
    scrollHint: "向下探索",
    modalClose: "关闭项目详情",
    activeTabHint: "使用左右方向键切换类别。",
  },
  ja: {
    modeLabel: "HUDモード",
    modeOverdrive: "OVERDRIVE",
    modeStealth: "STEALTH",
    modeForced: "静止モードが有効です",
    systemStatus: "システム状態",
    systemReady: "コラボレーション受付中",
    filterAndroid: "Android",
    navOpen: "ナビゲーションメニューを開く",
    navClose: "ナビゲーションメニューを閉じる",
    scrollHint: "スクロールして探索",
    modalClose: "プロジェクト詳細を閉じる",
    activeTabHint: "左右の矢印キーでカテゴリを切り替えます。",
  },
  ru: {
    modeLabel: "РЕЖИМ HUD",
    modeOverdrive: "OVERDRIVE",
    modeStealth: "STEALTH",
    modeForced: "СТАТИЧНЫЙ РЕЖИМ ВКЛЮЧЁН",
    systemStatus: "СОСТОЯНИЕ СИСТЕМЫ",
    systemReady: "ОТКРЫТ К СОТРУДНИЧЕСТВУ",
    filterAndroid: "Android",
    navOpen: "Открыть меню навигации",
    navClose: "Закрыть меню навигации",
    scrollHint: "ПРОКРУТИТЕ ДЛЯ ПРОСМОТРА",
    modalClose: "Закрыть сведения о проекте",
    activeTabHint: "Переключайте категории стрелками влево и вправо.",
  },
};

export const translations: TranslationSource = {
  ...source,
  ui: Object.fromEntries(
    source.locales.map((locale) => [locale, { ...source.ui[locale], ...hudCopy[locale] }]),
  ) as TranslationSource["ui"],
};

export function t(locale: PortfolioLocale, key: string): string {
  return translations.ui[locale][key] ?? translations.ui.id[key] ?? key;
}

export function formatProjectCount(locale: PortfolioLocale, count: number): string {
  if (locale === "id") return `${count} proyek`;
  if (locale === "zh-CN") return `${count} 个项目`;
  if (locale === "ja") return `${count} 件のプロジェクト`;
  if (locale === "ru") {
    const plural = new Intl.PluralRules("ru").select(count);
    const word = plural === "one" ? "проект" : plural === "few" ? "проекта" : "проектов";
    return `${count} ${word}`;
  }
  if (locale === "de") return `${count} ${count === 1 ? "Projekt" : "Projekte"}`;
  return `${count} ${count === 1 ? "project" : "projects"}`;
}
