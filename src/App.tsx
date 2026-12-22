import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { HudFrame } from "./components/hud/HudFrame";
import { SynthGridCanvas } from "./components/hud/SynthGridCanvas";
import { PortfolioShiftTransition } from "./components/hud/PortfolioShiftTransition";
import { useHudMode } from "./hooks/useHudMode";
import { t, translations, type PortfolioLocale } from "./data/translations";
import { portfolioLabels, type PortfolioView } from "./data/portfolioLabels";

const GraphicDesignerPortfolio = lazy(() =>
  import("./components/sections/GraphicDesignerPortfolio").then((module) => ({ default: module.GraphicDesignerPortfolio })),
);

function getInitialLocale(): PortfolioLocale {
  try {
    const saved = window.localStorage.getItem("portfolio_language") as PortfolioLocale | null;
    if (saved && translations.locales.includes(saved)) return saved;
  } catch {
    // Keep the default locale if storage is unavailable.
  }
  return "id";
}

function getInitialPortfolio(): PortfolioView {
  try {
    return window.localStorage.getItem("portfolio_view") === "designer" ? "designer" : "fullstack";
  } catch {
    return "fullstack";
  }
}

export default function App() {
  const [locale, setLocale] = useState<PortfolioLocale>(getInitialLocale);
  const [portfolioView, setPortfolioView] = useState<PortfolioView>(getInitialPortfolio);
  const [nextPortfolio, setNextPortfolio] = useState<PortfolioView | null>(null);
  const [switchingPortfolio, setSwitchingPortfolio] = useState(false);
  const { mode, locked, toggleMode } = useHudMode();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = portfolioView === "designer" ? portfolioLabels[locale].pageTitle : t(locale, "pageTitle");
    document.documentElement.dataset.portfolioView = portfolioView;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = portfolioView === "designer" ? portfolioLabels[locale].description : t(locale, "pageDescription");
    try {
      window.localStorage.setItem("portfolio_language", locale);
      window.localStorage.setItem("portfolio_view", portfolioView);
    } catch {
      // Current-session language and portfolio switching remain available.
    }
  }, [locale, portfolioView]);

  useEffect(() => {
    const syncLocale = (event: StorageEvent) => {
      if (event.key && event.key !== "portfolio_language") return;
      if (translations.locales.some((item) => item === event.newValue)) setLocale(event.newValue as PortfolioLocale);
    };
    window.addEventListener("storage", syncLocale);
    return () => window.removeEventListener("storage", syncLocale);
  }, []);

  const requestPortfolioSwitch = () => {
    if (switchingPortfolio) return;
    setNextPortfolio(portfolioView === "fullstack" ? "designer" : "fullstack");
    setSwitchingPortfolio(true);
  };

  const revealNextPortfolio = () => {
    if (!nextPortfolio) return;
    setPortfolioView(nextPortfolio);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  useEffect(() => {
    const handleLegacySwitch = (event: MessageEvent<unknown>) => {
      const frame = document.getElementById("legacy-fullstack-frame") as HTMLIFrameElement | null;
      if (event.origin !== window.location.origin || event.source !== frame?.contentWindow || switchingPortfolio) return;
      if (!event.data || typeof event.data !== "object") return;
      const message = event.data as { type?: unknown; view?: unknown };
      if (message.type === "yk-portfolio-switch" && message.view === "designer") {
        setNextPortfolio("designer");
        setSwitchingPortfolio(true);
      }
    };
    window.addEventListener("message", handleLegacySwitch);
    return () => window.removeEventListener("message", handleLegacySwitch);
  }, [switchingPortfolio]);

  useEffect(() => {
    const isImageSurface = (target: EventTarget | null) => target instanceof Element && Boolean(target.closest("img, .project-card__art, .profile-image-frame, .project-modal__gallery"));
    const blockContextMenu = (event: MouseEvent) => {
      if (isImageSurface(event.target)) event.preventDefault();
    };
    const blockDrag = (event: DragEvent) => {
      if (isImageSurface(event.target)) event.preventDefault();
    };
    document.querySelectorAll<HTMLImageElement>("img").forEach((image) => { image.draggable = false; });
    document.addEventListener("contextmenu", blockContextMenu);
    document.addEventListener("dragstart", blockDrag);
    return () => {
      document.removeEventListener("contextmenu", blockContextMenu);
      document.removeEventListener("dragstart", blockDrag);
    };
  }, []);

  return (
    <>
      {portfolioView === "fullstack" ? (
        <iframe
          id="legacy-fullstack-frame"
          className="legacy-fullstack-frame"
          src={import.meta.env.BASE_URL + "legacy-static.html"}
          title="Yusuf Kamal — Fullstack Developer"
        />
      ) : (
        <HudFrame mode={mode}>
          <SynthGridCanvas mode={mode} />
          <div className="page-vignette" aria-hidden="true" />
          <Navbar
            locale={locale}
            onLocaleChange={setLocale}
            mode={mode}
            modeLocked={locked}
            onModeToggle={toggleMode}
            portfolioView={portfolioView}
            switchingPortfolio={switchingPortfolio}
            onPortfolioSwitch={requestPortfolioSwitch}
          />
          <AnimatePresence mode="wait" initial={false}>
            <motion.main
              key="designer"
              className="portfolio-main"
              initial={mode === "OVERDRIVE" ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: mode === "OVERDRIVE" ? 0.24 : 0.1, ease: "easeOut" }}
            >
              <Suspense fallback={<div className="designer-loading" role="status">YK / VISUAL ARCHIVE LOADING</div>}>
                <GraphicDesignerPortfolio locale={locale} mode={mode} />
              </Suspense>
            </motion.main>
          </AnimatePresence>
          <Footer locale={locale} portfolioView={portfolioView} />
        </HudFrame>
      )}
      {switchingPortfolio && nextPortfolio && (
        <PortfolioShiftTransition
          from={portfolioView}
          to={nextPortfolio}
          locale={locale}
          reducedMotion={locked}
          onCovered={revealNextPortfolio}
          onComplete={() => { setSwitchingPortfolio(false); setNextPortfolio(null); }}
        />
      )}
    </>
  );
}
