import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, FileDown, Mail, Send, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { t, type PortfolioLocale } from "../../data/translations";
import type { HudMode } from "../../hooks/useHudMode";
import { CyberDecodeText } from "../hud/CyberDecodeText";
import { SpotlightCard } from "../ui/SpotlightCard";
import { CyberButton } from "../ui/CyberButton";
import { LocalizedCopy } from "../ui/LocalizedCopy";

interface HeroSectionProps {
  locale: PortfolioLocale;
  mode: HudMode;
}

export function HeroSection({ locale, mode }: HeroSectionProps) {
  const entrance = mode === "OVERDRIVE" ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 };
  return (
    <section id="home" className="hero-section section-anchor">
      <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
      <div className="section-shell hero-shell">
        <div className="hero-copy-column">
          <motion.div
            className="hero-content"
            initial={mode === "OVERDRIVE" ? { opacity: 0, y: 18 } : false}
            animate={entrance}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-kicker hud-mono">
              <span className="status-dot" aria-hidden="true" />
              <span>FULLSTACK DEVELOPER</span><span className="kicker-slash">/</span><span>INDONESIA</span>
            </div>

            <p className="hero-pretitle">YK PORTFOLIO <span>·</span> HUMAN-CENTERED SYSTEMS</p>
            <h1 className="hero-name">
              <CyberDecodeText mode={mode}>Yusuf Kamal</CyberDecodeText><span className="name-period">.</span>
            </h1>
            <h2 className="hero-headline"><LocalizedCopy text={t(locale, "heroTitle")} highlightClassName="hero-highlight" /></h2>
            <p className="hero-description">{t(locale, "heroCopy")}</p>

            <div className="hero-actions">
              <CyberButton href="#proyek" className="hero-primary-action">
                {t(locale, "heroProjects")} <ArrowUpRight size={16} aria-hidden="true" />
              </CyberButton>
              <CyberButton href="https://drive.google.com/file/d/1t7pppncBj1h5BIlJigYya_CrvtIIuQu7/view?usp=sharing" target="_blank" rel="noopener noreferrer" variant="outline">
                <FileDown size={16} aria-hidden="true" /> {t(locale, "heroCv")}
              </CyberButton>
            </div>

            <div className="hero-social-row">
              <span className="hero-social-label hud-mono">{t(locale, "socialConnect")}</span>
              <span className="hero-social-rule" aria-hidden="true" />
              <a href="https://github.com/kmlyusuf3-star/" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Code2 size={17} /></a>
              <a href="https://www.linkedin.com/in/kamalyusuf3/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><BriefcaseBusiness size={17} /></a>
              <a href="https://t.me/yusfenn" target="_blank" rel="noopener noreferrer" aria-label="Telegram"><Send size={16} /></a>
              <a href="mailto:kmlyusuf3@gmail.com" aria-label="Email"><Mail size={17} /></a>
            </div>

            <div className="hero-system-status" aria-label={`${t(locale, "systemStatus")}: ${t(locale, "systemReady")}`}>
              <ShieldCheck size={15} aria-hidden="true" />
              <span className="hud-mono">{t(locale, "systemStatus")}</span>
              <strong>{t(locale, "systemReady")}</strong>
            </div>
          </motion.div>
        </div>

        <div className="hero-visual-column">
          <SpotlightCard mode={mode} className="hero-profile-card" as="div">
            <div className="profile-card__topline hud-mono">
              <span><i className="status-dot" aria-hidden="true" /> PROFILE / 001</span>
              <span>YK<span className="accent-cyan">.SYS</span></span>
            </div>
            <div className="profile-image-frame">
              <span className="profile-corner profile-corner--tl" aria-hidden="true" />
              <span className="profile-corner profile-corner--tr" aria-hidden="true" />
              <span className="profile-corner profile-corner--bl" aria-hidden="true" />
              <span className="profile-corner profile-corner--br" aria-hidden="true" />
              <img src="/assets/img/abot-me.png" alt="Yusuf Kamal" className="profile-image" />
              <div className="profile-image-overlay" aria-hidden="true" />
              <span className="profile-image-label hud-mono">{t(locale, "heroCaption")}</span>
            </div>
            <div className="profile-card__identity">
              <div>
                <span className="profile-card__eyebrow hud-mono">FULLSTACK / INDONESIA</span>
                <h2>Yusuf Kamal</h2>
              </div>
              <ArrowRight size={19} aria-hidden="true" />
            </div>
            <div className="profile-stack-readout">
              <div><span>FRONTEND</span><strong>React · TypeScript</strong></div>
              <div><span>BACKEND</span><strong>Node.js · APIs</strong></div>
              <span className="profile-readout-mark hud-mono">01—07</span>
            </div>
          </SpotlightCard>
          <div className="hero-visual-caption hud-mono"><span>FIG. 01</span><span>YUSUF KAMAL / DEVELOPER</span></div>
        </div>

        <a className="hero-scroll-cue hud-mono" href="#tentang">
          <span>{t(locale, "scrollHint")}</span><ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
