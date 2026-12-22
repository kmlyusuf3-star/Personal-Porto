import { Compass, Focus, Layers3, Orbit } from "lucide-react";
import { motion } from "motion/react";
import { t, type PortfolioLocale } from "../../data/translations";
import type { HudMode } from "../../hooks/useHudMode";
import { SpotlightCard } from "../ui/SpotlightCard";
import { LocalizedCopy } from "../ui/LocalizedCopy";

interface AboutSectionProps {
  locale: PortfolioLocale;
  mode: HudMode;
}

const principleIcons = [Layers3, Focus, Orbit];
const principleKeys = [
  ["principleOneTitle", "principleOneCopy"],
  ["principleTwoTitle", "principleTwoCopy"],
  ["principleThreeTitle", "principleThreeCopy"],
] as const;

export function AboutSection({ locale, mode }: AboutSectionProps) {
  return (
    <section id="tentang" className="section-block about-section section-anchor">
      <div className="section-shell">
        <div className="section-marker hud-mono"><span>01</span><span className="section-marker__line" /><span>{t(locale, "aboutLabel")}</span></div>
        <div className="about-layout">
          <div className="about-heading-wrap">
            <p className="section-overline hud-mono">PROFILE / VALUES</p>
            <h2 className="section-heading about-heading"><LocalizedCopy text={t(locale, "aboutHeading")} /></h2>
            <span className="about-heading-watermark" aria-hidden="true">01</span>
          </div>
          <div className="about-copy-wrap">
            <div className="copy-accent-line" aria-hidden="true" />
            <p className="about-copy">{t(locale, "aboutCopy")}</p>
            <a href="#kontak" className="text-link">
              {t(locale, "aboutCta")} <Compass size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="principles-grid">
          {principleKeys.map(([titleKey, copyKey], index) => {
            const Icon = principleIcons[index];
            return (
              <SpotlightCard key={titleKey} mode={mode} className={`principle-card principle-card--${index + 1}`}>
                <div className="principle-card__top hud-mono"><span>0{index + 1} / PRINCIPLE</span><Icon size={19} aria-hidden="true" /></div>
                <motion.div className="principle-card__body" initial={false}>
                  <h3>{t(locale, titleKey)}</h3>
                  <p>{t(locale, copyKey)}</p>
                </motion.div>
                <span className="principle-card__index" aria-hidden="true">0{index + 1}</span>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
