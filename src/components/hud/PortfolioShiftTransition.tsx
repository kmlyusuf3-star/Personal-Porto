import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRightLeft, Sparkles } from "lucide-react";
import { portfolioLabels, type PortfolioView } from "../../data/portfolioLabels";
import type { PortfolioLocale } from "../../data/translations";

interface PortfolioShiftTransitionProps {
  from: PortfolioView;
  to: PortfolioView;
  locale: PortfolioLocale;
  reducedMotion: boolean;
  onCovered: () => void;
  onComplete: () => void;
}

export function PortfolioShiftTransition({ from, to, locale, reducedMotion, onCovered, onComplete }: PortfolioShiftTransitionProps) {
  const [phase, setPhase] = useState<"cover" | "reveal">("cover");
  const duration = reducedMotion ? 0.12 : 0.36;
  const fromLabel = from === "fullstack" ? "FULLSTACK / SYSTEMS" : "GRAPHIC DESIGN / VISUALS";
  const toLabel = to === "fullstack" ? "FULLSTACK / SYSTEMS" : "GRAPHIC DESIGN / VISUALS";
  const accessibleLabel = to === "designer" ? portfolioLabels[locale].switchToDesigner : portfolioLabels[locale].switchToFullstack;

  const finishPhase = () => {
    if (phase === "cover") {
      onCovered();
      setPhase("reveal");
      return;
    }
    onComplete();
  };

  return (
    <div className="portfolio-shift" role="status" aria-label={accessibleLabel}>
      <motion.div
        className="portfolio-shift__curtain"
        initial={{ scaleX: 0, transformOrigin: "left center" }}
        animate={phase === "cover"
          ? { scaleX: 1, transformOrigin: "left center" }
          : { scaleX: 0, transformOrigin: "right center" }}
        transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={finishPhase}
      >
        <div className="portfolio-shift__texture" aria-hidden="true" />
        <div className="portfolio-shift__content">
          <span className="portfolio-shift__eyebrow hud-mono"><Sparkles size={15} aria-hidden="true" /> YK / CREATIVE INTERFACE</span>
          <span className="portfolio-shift__title">{phase === "cover" ? fromLabel : toLabel}</span>
          <span className="portfolio-shift__flow"><i /> <ArrowRightLeft size={16} aria-hidden="true" /> <i /></span>
          <span className="portfolio-shift__target hud-mono">{phase === "cover" ? toLabel : "ARTBOARD REVEALED"}</span>
        </div>
        <span className="portfolio-shift__rail portfolio-shift__rail--cyan" aria-hidden="true" />
        <span className="portfolio-shift__rail portfolio-shift__rail--magenta" aria-hidden="true" />
      </motion.div>
    </div>
  );
}
