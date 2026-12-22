import type { PortfolioLocale } from "./translations";

export type PortfolioView = "fullstack" | "designer";

export const portfolioLabels: Record<PortfolioLocale, {
  role: string;
  pageTitle: string;
  description: string;
  switchToDesigner: string;
  switchToFullstack: string;
  footerMotto: string;
}> = {
  id: {
    role: "GRAPHIC DESIGNER",
    pageTitle: "Yusuf Kamal — Graphic Designer",
    description: "Eksplorasi komposisi, warna, dan tipografi untuk membangun visual digital yang jelas dan ekspresif.",
    switchToDesigner: "Beralih ke portofolio Graphic Designer",
    switchToFullstack: "Beralih ke portofolio Fullstack Developer",
    footerMotto: "Menyusun ide menjadi bahasa visual yang bermakna.",
  },
  "en-US": {
    role: "GRAPHIC DESIGNER",
    pageTitle: "Yusuf Kamal — Graphic Designer",
    description: "Exploring composition, color, and typography to shape clear and expressive digital visuals.",
    switchToDesigner: "Switch to the Graphic Designer portfolio",
    switchToFullstack: "Switch to the Fullstack Developer portfolio",
    footerMotto: "Shaping ideas into meaningful visual language.",
  },
  "en-GB": {
    role: "GRAPHIC DESIGNER",
    pageTitle: "Yusuf Kamal — Graphic Designer",
    description: "Exploring composition, colour, and typography to shape clear and expressive digital visuals.",
    switchToDesigner: "Switch to the Graphic Designer portfolio",
    switchToFullstack: "Switch to the Fullstack Developer portfolio",
    footerMotto: "Shaping ideas into meaningful visual language.",
  },
  de: {
    role: "GRAPHIC DESIGNER",
    pageTitle: "Yusuf Kamal — Grafikdesigner",
    description: "Komposition, Farbe und Typografie für klare und ausdrucksstarke digitale Visuals.",
    switchToDesigner: "Zum Portfolio als Grafikdesigner wechseln",
    switchToFullstack: "Zum Fullstack-Developer-Portfolio wechseln",
    footerMotto: "Ideen in eine bedeutungsvolle Bildsprache bringen.",
  },
  "zh-CN": {
    role: "平面设计师",
    pageTitle: "Yusuf Kamal — 平面设计师",
    description: "通过构图、色彩和字体探索，打造清晰且富有表现力的数字视觉。",
    switchToDesigner: "切换到平面设计师作品集",
    switchToFullstack: "切换到全栈开发者作品集",
    footerMotto: "将想法转化为有意义的视觉语言。",
  },
  ja: {
    role: "グラフィックデザイナー",
    pageTitle: "Yusuf Kamal — グラフィックデザイナー",
    description: "構図、色、文字を探りながら、明快で表現力のあるデジタルビジュアルを制作します。",
    switchToDesigner: "グラフィックデザイナーのポートフォリオへ切り替え",
    switchToFullstack: "フルスタック開発者のポートフォリオへ切り替え",
    footerMotto: "アイデアを意味のあるビジュアル言語へ。",
  },
  ru: {
    role: "ГРАФИЧЕСКИЙ ДИЗАЙНЕР",
    pageTitle: "Yusuf Kamal — графический дизайнер",
    description: "Исследую композицию, цвет и типографику для ясных и выразительных цифровых образов.",
    switchToDesigner: "Перейти к портфолио графического дизайнера",
    switchToFullstack: "Перейти к портфолио Fullstack-разработчика",
    footerMotto: "Превращаю идеи в выразительный визуальный язык.",
  },
};
