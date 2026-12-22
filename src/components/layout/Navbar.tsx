import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeftRight, Languages, Menu, X } from "lucide-react";
import { t, translations, type PortfolioLocale } from "../../data/translations";
import { portfolioLabels, type PortfolioView } from "../../data/portfolioLabels";
import type { HudMode } from "../../hooks/useHudMode";
import { HudModeToggle } from "../hud/HudModeToggle";
import { CyberButton } from "../ui/CyberButton";

interface NavbarProps {
  locale: PortfolioLocale;
  onLocaleChange: (locale: PortfolioLocale) => void;
  mode: HudMode;
  modeLocked: boolean;
  onModeToggle: () => void;
  portfolioView: PortfolioView;
  switchingPortfolio: boolean;
  onPortfolioSwitch: () => void;
}

const languageNames: Record<PortfolioLocale, string> = {
  id: "Indonesia",
  "en-US": "English US",
  "en-GB": "English UK",
  de: "Deutsch",
  "zh-CN": "中文",
  ja: "日本語",
  ru: "Русский",
};

const navigation = [
  { href: "#home", key: "navHome" },
  { href: "#tentang", key: "navAbout" },
  { href: "#keahlian", key: "navSkills" },
  { href: "#proyek", key: "navProjects" },
  { href: "#kontak", key: "navContact" },
];

export function Navbar({ locale, onLocaleChange, mode, modeLocked, onModeToggle, portfolioView, switchingPortfolio, onPortfolioSwitch }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const navLinks = navigation.map((item) => (
    <a key={item.href} href={item.href} onClick={closeMenu}>
      <span className="nav-link__index">{String(navigation.indexOf(item) + 1).padStart(2, "0")}</span>
      <span>{t(locale, item.key)}</span>
    </a>
  ));

  return (
    <header className="navbar-hud">
      <div className="navbar-hud__inner">
        <a className="brand-lockup" href="#home" aria-label={"Yusuf Kamal — " + (portfolioView === "fullstack" ? "Fullstack Developer" : "Graphic Designer")}>
          <span className="brand-lockup__mark">YK<span>.</span></span>
          <span className="brand-lockup__text">
            <strong>Yusuf Kamal</strong>
            <small>{portfolioView === "fullstack" ? "FULLSTACK DEVELOPER" : portfolioLabels[locale].role}</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label={t(locale, "ariaNavMain")}>
          {navLinks}
        </nav>

        <button
          type="button"
          className={"portfolio-mode-switch" + (portfolioView === "designer" ? " is-designer" : "")}
          aria-label={portfolioView === "fullstack" ? portfolioLabels[locale].switchToDesigner : portfolioLabels[locale].switchToFullstack}
          aria-pressed={portfolioView === "designer"}
          aria-busy={switchingPortfolio}
          disabled={switchingPortfolio}
          onClick={onPortfolioSwitch}
        >
          <span className="portfolio-mode-switch__roles"><span className={portfolioView === "fullstack" ? "is-current" : ""}>FULLSTACK</span><span className={portfolioView === "designer" ? "is-current" : ""}>GRAPHIC DESIGN</span></span>
          <span className="portfolio-mode-switch__icon"><ArrowLeftRight size={15} aria-hidden="true" /></span>
        </button>

        <div className="navbar-tools">
          <label className="language-switcher" aria-label={t(locale, "languageLabel")}>
            <Languages size={15} aria-hidden="true" />
            <select
              value={locale}
              onChange={(event) => onLocaleChange(event.target.value as PortfolioLocale)}
              aria-label={t(locale, "languageLabel")}
            >
              {translations.locales.map((item) => (
                <option key={item} value={item}>{languageNames[item]}</option>
              ))}
            </select>
          </label>
          <HudModeToggle locale={locale} mode={mode} locked={modeLocked} onToggle={onModeToggle} />
          <CyberButton href="https://wa.me/6287753673821" target="_blank" rel="noopener noreferrer" className="nav-contact">
            {t(locale, "contactNav")}
          </CyberButton>
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={menuOpen ? t(locale, "navClose") : t(locale, "navOpen")}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-nav-panel"
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <nav aria-label={t(locale, "ariaNavMain")} className="mobile-nav-links">{navLinks}</nav>
            <div className="mobile-nav-tools">
              <label className="language-switcher" aria-label={t(locale, "languageLabel")}>
                <Languages size={15} aria-hidden="true" />
                <select value={locale} onChange={(event) => onLocaleChange(event.target.value as PortfolioLocale)} aria-label={t(locale, "languageLabel")}>
                  {translations.locales.map((item) => <option key={item} value={item}>{languageNames[item]}</option>)}
                </select>
              </label>
              <HudModeToggle locale={locale} mode={mode} locked={modeLocked} onToggle={onModeToggle} />
              <CyberButton href="https://wa.me/6287753673821" target="_blank" rel="noopener noreferrer" className="nav-contact" onClick={closeMenu}>
                {t(locale, "contactNav")}
              </CyberButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
