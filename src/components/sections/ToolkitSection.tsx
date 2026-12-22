import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Code2, Database, GitBranch, Layers3, Smartphone } from "lucide-react";
import { skillGroups } from "../../data/portfolioData";
import { t, type PortfolioLocale } from "../../data/translations";
import type { HudMode } from "../../hooks/useHudMode";
import { SpotlightCard } from "../ui/SpotlightCard";

interface ToolkitSectionProps {
  locale: PortfolioLocale;
  mode: HudMode;
}

const icons = [Code2, Layers3, Database, GitBranch, Smartphone];

export function ToolkitSection({ locale, mode }: ToolkitSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeGroup = skillGroups[activeIndex];
  const Icon = icons[activeIndex];

  const moveTab = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % skillGroups.length;
    if (event.key === "ArrowLeft") next = (index - 1 + skillGroups.length) % skillGroups.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = skillGroups.length - 1;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="keahlian" className="section-block toolkit-section section-anchor">
      <div className="section-shell">
        <div className="section-heading-row">
          <div>
            <div className="section-marker hud-mono"><span>02</span><span className="section-marker__line" /><span>{t(locale, "skillsKicker")}</span></div>
            <h2 className="section-heading">{t(locale, "skillsTitle")}</h2>
          </div>
          <p className="section-intro">{t(locale, "skillsIntro")}</p>
        </div>

        <div className="toolkit-shell">
          <div className="toolkit-tabs" role="tablist" aria-label={t(locale, "skillsTitle")} aria-orientation="horizontal">
            {skillGroups.map((group, index) => (
              <button
                key={group.id}
                ref={(element) => { tabRefs.current[index] = element; }}
                id={`toolkit-tab-${group.id}`}
                className={`toolkit-tab${activeIndex === index ? " is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls="toolkit-panel"
                tabIndex={activeIndex === index ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => moveTab(event, index)}
              >
                <span className="toolkit-tab__index hud-mono">0{index + 1}</span>
                <span>{t(locale, group.titleKey)}</span>
              </button>
            ))}
          </div>

          <div className="toolkit-panel-wrap" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeGroup.id}
                id="toolkit-panel"
                role="tabpanel"
                aria-labelledby={`toolkit-tab-${activeGroup.id}`}
                className="toolkit-panel"
                initial={mode === "OVERDRIVE" ? { opacity: 0, y: 12 } : { opacity: 0 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -7 }}
                transition={{ duration: mode === "OVERDRIVE" ? 0.23 : 0.1, ease: "easeOut" }}
              >
                <SpotlightCard mode={mode} className="toolkit-card">
                  <div className="toolkit-card__intro">
                    <div className="toolkit-card__icon"><Icon size={21} aria-hidden="true" /></div>
                    <div>
                      <span className="hud-mono toolkit-card__index">DOMAIN / 0{activeIndex + 1}</span>
                      <h3>{t(locale, activeGroup.titleKey)}</h3>
                      <p>{t(locale, activeGroup.descriptionKey)}</p>
                    </div>
                  </div>
                  <div className="toolkit-card__divider" aria-hidden="true" />
                  <ul className="tech-grid" aria-label={t(locale, activeGroup.titleKey)}>
                    {activeGroup.skills.map((skill, index) => (
                      <motion.li
                        key={skill}
                        initial={mode === "OVERDRIVE" ? { opacity: 0, y: 7 } : false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: mode === "OVERDRIVE" ? index * 0.025 : 0, duration: 0.2 }}
                      >
                        <span className="tech-marker" aria-hidden="true" />{skill}
                      </motion.li>
                    ))}
                  </ul>
                  <span className="toolkit-card__corner hud-mono">YK / STACK</span>
                </SpotlightCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="sr-only">{t(locale, "activeTabHint")}</p>
      </div>
    </section>
  );
}
