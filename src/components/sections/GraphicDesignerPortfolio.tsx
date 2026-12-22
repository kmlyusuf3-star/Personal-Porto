import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Eye, Layers3, Mail, MessageCircle, Palette, Send, Sparkles, Type, X } from "lucide-react";
import type { HudMode } from "../../hooks/useHudMode";
import type { PortfolioLocale } from "../../data/translations";
import { designerContent, graphicWorks, type GraphicProjectCategory, type GraphicProjectId } from "../../data/designerContent";
import { CyberButton } from "../ui/CyberButton";
import { MockupArtwork } from "../ui/MockupArtwork";
import { SpotlightCard } from "../ui/SpotlightCard";

interface GraphicDesignerPortfolioProps { locale: PortfolioLocale; mode: HudMode; }

const capabilityIcons = [Palette, Layers3, Type];

export function GraphicDesignerPortfolio({ locale, mode }: GraphicDesignerPortfolioProps) {
  const copy = designerContent[locale];
  const [filter, setFilter] = useState<"all" | GraphicProjectCategory>("all");
  const [activeWork, setActiveWork] = useState<GraphicProjectId | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const visibleWorks = useMemo(() => graphicWorks.filter((work) => filter === "all" || work.category === filter), [filter]);
  const selectedWork = activeWork ? graphicWorks.find((work) => work.id === activeWork) : null;
  const closeWork = useCallback(() => setActiveWork(null), []);

  useEffect(() => {
    if (!selectedWork) return;
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeWork();
      if (event.key !== "Tab") return;
      const dialog = document.querySelector<HTMLElement>(".designer-work-dialog");
      if (!dialog) return;
      const controls = Array.from(dialog.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"));
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      returnFocus.current?.focus();
    };
  }, [selectedWork, closeWork]);

  const sendToWhatsApp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = copy.formName + ": " + name + " (" + email + ").\n\n" + message;
    window.open("https://wa.me/6287753673821?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="designer-portfolio">
      <section id="home" className="designer-hero section-anchor">
        <div className="designer-hero__glow designer-hero__glow--one" aria-hidden="true" />
        <div className="designer-hero__glow designer-hero__glow--two" aria-hidden="true" />
        <div className="section-shell designer-hero__layout">
          <motion.div className="designer-hero__copy" initial={mode === "OVERDRIVE" ? { opacity: 0, y: 18 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: mode === "OVERDRIVE" ? 0.48 : 0.01, ease: [0.22, 1, 0.36, 1] }}>
            <div className="designer-hero__badge hud-mono"><i aria-hidden="true" />{copy.heroBadge}</div>
            <p className="designer-hero__meta hud-mono">{copy.heroMeta}</p>
            <h1 className="designer-hero__name">Yusuf Kamal<span>.</span></h1>
            <h2 className="designer-hero__headline">{copy.heroHeadline} <em>{copy.heroHighlight}</em></h2>
            <p className="designer-hero__body">{copy.heroBody}</p>
            <div className="designer-hero__actions">
              <CyberButton href="#proyek" className="designer-hero__cta">{copy.heroAction}<ArrowDown size={15} aria-hidden="true" /></CyberButton>
              <a className="designer-hero__quiet-link" href="#tentang">{copy.aboutKicker}<ArrowRight size={15} aria-hidden="true" /></a>
            </div>
            <div className="designer-hero__index hud-mono"><span>{copy.heroNote}</span><span>YK / 2026</span></div>
          </motion.div>
          <motion.figure className="designer-artboard" initial={mode === "OVERDRIVE" ? { opacity: 0, scale: 0.96, rotate: 1.5 } : false} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: mode === "OVERDRIVE" ? 0.65 : 0.01, delay: mode === "OVERDRIVE" ? 0.08 : 0, ease: [0.22, 1, 0.36, 1] }}>
            <div className="designer-artboard__top hud-mono"><span><i aria-hidden="true" /> VISUAL STUDY / 001</span><span>YK.SYS</span></div>
            <div className="designer-artboard__composition">
              <div className="designer-artwork designer-artwork--back"><MockupArtwork variant="freq" title="FREQ" /><span className="hud-mono">FORM / 03</span></div>
              <div className="designer-artwork designer-artwork--front"><MockupArtwork variant="nova" title="NOVA" /><span className="hud-mono">COLOR / 01</span></div>
              <div className="designer-artwork designer-artwork--tile"><MockupArtwork variant="muse" title="MUSE" /><span className="hud-mono">TYPE / 02</span></div>
              <div className="designer-artboard__stamp" aria-hidden="true"><Sparkles size={24} /><span>YK<br />VISUAL<br />DESIGN</span></div>
              <span className="designer-artboard__cross designer-artboard__cross--one" aria-hidden="true">+</span>
              <span className="designer-artboard__cross designer-artboard__cross--two" aria-hidden="true">+</span>
            </div>
            <figcaption className="designer-artboard__caption hud-mono"><span>FIG. 01</span><span>{copy.heroImageLabel}</span></figcaption>
          </motion.figure>
          <a href="#tentang" className="designer-scroll-cue hud-mono"><span>{copy.heroAction}</span><ArrowDown size={13} aria-hidden="true" /></a>
        </div>
      </section>

      <section id="tentang" className="section-block designer-about section-anchor">
        <div className="section-shell">
          <div className="section-marker hud-mono"><span>01</span><span className="section-marker__line" /><span>{copy.aboutKicker}</span></div>
          <div className="designer-about__intro">
            <motion.h2 className="section-heading designer-about__headline" initial={mode === "OVERDRIVE" ? { opacity: 0, y: 12 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.38 }}>{copy.aboutHeadline}</motion.h2>
            <p className="designer-about__copy">{copy.aboutCopy}</p>
          </div>
          <div className="designer-principles">
            {copy.principles.map((item, index) => (
              <SpotlightCard key={item.title} mode={mode} className="designer-principle">
                <div className="designer-principle__top hud-mono"><span>0{index + 1} / PRINCIPLE</span><span aria-hidden="true">✳</span></div>
                <div className="designer-principle__body"><h3>{item.title}</h3><p>{item.copy}</p></div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section id="keahlian" className="section-block designer-capabilities section-anchor">
        <div className="section-shell">
          <div className="section-heading-row">
            <div><div className="section-marker hud-mono"><span>02</span><span className="section-marker__line" /><span>{copy.skillsKicker}</span></div><h2 className="section-heading">{copy.skillsTitle}</h2></div>
            <p className="section-intro">{copy.skillsIntro}</p>
          </div>
          <div className="designer-capability-grid">
            {copy.capabilities.map((item, index) => {
              const Icon = capabilityIcons[index];
              return (
                <SpotlightCard key={item.title} mode={mode} className="designer-capability">
                  <div className="designer-capability__heading"><span className="designer-capability__icon"><Icon size={20} aria-hidden="true" /></span><span className="designer-capability__serial hud-mono">DOMAIN / 0{index + 1}</span></div>
                  <h3>{item.title}</h3><p>{item.copy}</p>
                  <ul className="designer-capability__tags">{item.tags.map((tag) => <li key={tag}><i aria-hidden="true" />{tag}</li>)}</ul>
                </SpotlightCard>
              );
            })}
          </div>
          <div className="designer-cv-skills">
            <p className="designer-cv-skills__label hud-mono">{copy.cvSkillsLabel}</p>
            <div className="designer-cv-skills__grid">
              {copy.cvSkillGroups.map((group, index) => (
                <SpotlightCard key={group.title} mode={mode} className="designer-cv-skill-group">
                  <div className="designer-cv-skill-group__heading"><span className="hud-mono">SKILL DOMAIN / 0{index + 1}</span><h3>{group.title}</h3></div>
                  <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="proyek" className="section-block designer-works section-anchor">
        <div className="section-shell">
          <div className="section-heading-row">
            <div><div className="section-marker hud-mono"><span>03</span><span className="section-marker__line" /><span>{copy.worksKicker}</span></div><h2 className="section-heading">{copy.worksTitle}</h2></div>
            <p className="section-intro">{copy.worksIntro}</p>
          </div>
          <div className="designer-work-controls">
            <div className="designer-work-filters" role="group" aria-label={copy.worksTitle}>
              {(["all", "identity", "digital", "editorial"] as const).map((item) => (
                <button key={item} type="button" className={"designer-filter" + (filter === item ? " is-active" : "")} aria-pressed={filter === item} onClick={() => setFilter(item)}>{copy.filters[item]}</button>
              ))}
            </div>
            <span className="designer-work-count hud-mono" aria-live="polite">{visibleWorks.length} / {copy.workCount}</span>
          </div>
          <p className="designer-work-notice">{copy.workNotice}</p>
          <motion.div layout className="designer-work-grid">
            <AnimatePresence mode="popLayout">
              {visibleWorks.map((work, index) => (
                <motion.article key={work.id} className="designer-work-slot" layout initial={mode === "OVERDRIVE" ? { opacity: 0, y: 16 } : false} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: mode === "OVERDRIVE" ? 0.28 : 0.08, delay: mode === "OVERDRIVE" ? index * 0.035 : 0 }}>
                  <SpotlightCard mode={mode} className="designer-work-card">
                    <button className="designer-work-card__trigger" type="button" onClick={() => setActiveWork(work.id)} aria-label={copy.workOpen + ": " + work.title}>
                      <span className="designer-work-card__image">
                        <MockupArtwork variant={work.variant} title={work.title.split(" / ")[0]} />
                        <span className="designer-work-card__serial hud-mono">YK / 0{graphicWorks.indexOf(work) + 1}</span>
                        <span className="designer-work-card__mockup-label hud-mono">{copy.workStatus}</span>
                        <span className="designer-work-card__view"><Eye size={15} aria-hidden="true" />{copy.workOpen}</span>
                      </span>
                      <span className="designer-work-card__content">
                        <span className="designer-work-card__category hud-mono">{copy.workCategory[work.category]}</span>
                        <span className="designer-work-card__title">{work.title}<ArrowUpRight size={16} aria-hidden="true" /></span>
                        <span className="designer-work-card__description">{copy.workDescriptions[work.id]}</span>
                      </span>
                    </button>
                  </SpotlightCard>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section id="kontak" className="section-block designer-contact section-anchor">
        <div className="section-shell">
          <div className="section-marker hud-mono"><span>04</span><span className="section-marker__line" /><span>{copy.contactKicker}</span></div>
          <div className="contact-panel designer-contact__panel">
            <div className="contact-copy-column">
              <span className="contact-orbit" aria-hidden="true" /><p className="section-overline hud-mono">CHANNEL / OPEN</p>
              <h2 className="section-heading">{copy.contactTitle}</h2><p className="contact-copy">{copy.contactCopy}</p>
              <div className="contact-direct-links">
                <a href="mailto:kmlyusuf3@gmail.com" className="contact-direct-link"><span className="contact-direct-link__icon"><Mail size={17} aria-hidden="true" /></span><span><small>EMAIL</small><strong>kmlyusuf3@gmail.com</strong></span><ArrowUpRight size={15} aria-hidden="true" /></a>
                <a href="https://wa.me/6287753673821" target="_blank" rel="noopener noreferrer" className="contact-direct-link"><span className="contact-direct-link__icon"><MessageCircle size={17} aria-hidden="true" /></span><span><small>WHATSAPP</small><strong>Chat via WhatsApp</strong></span><ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <form className="contact-form" onSubmit={sendToWhatsApp}>
              <div className="contact-form__head hud-mono"><span>MESSAGE / 02</span><span className="form-status"><i aria-hidden="true" /> CREATIVE CHANNEL</span></div>
              <label htmlFor="designer-sender-name">{copy.formName}</label>
              <input id="designer-sender-name" name="name" autoComplete="name" placeholder={copy.formNamePlaceholder} value={name} onChange={(event) => setName(event.target.value)} required />
              <label htmlFor="designer-sender-email">{copy.formEmail}</label>
              <input id="designer-sender-email" name="email" type="email" autoComplete="email" placeholder={copy.formEmailPlaceholder} value={email} onChange={(event) => setEmail(event.target.value)} required />
              <label htmlFor="designer-sender-message">{copy.formMessage}</label>
              <textarea id="designer-sender-message" name="message" rows={4} placeholder={copy.formMessagePlaceholder} value={message} onChange={(event) => setMessage(event.target.value)} required />
              <CyberButton type="submit" className="contact-submit"><Send size={15} aria-hidden="true" />{copy.formSubmit}<ArrowUpRight size={15} aria-hidden="true" /></CyberButton>
              <small className="contact-form-note">{copy.formNote}</small>
            </form>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedWork && (
          <motion.div className="project-modal-backdrop designer-work-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) closeWork(); }}>
            <motion.div className="project-modal designer-work-dialog" role="dialog" aria-modal="true" aria-labelledby="designer-work-title" aria-describedby="designer-work-description" initial={mode === "OVERDRIVE" ? { opacity: 0, y: 22, scale: 0.985 } : { opacity: 0 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.99 }} transition={{ duration: mode === "OVERDRIVE" ? 0.24 : 0.1 }} tabIndex={-1}>
              <div className="project-modal__topbar hud-mono"><span><i className="status-dot" aria-hidden="true" /> VISUAL FILE / {selectedWork.title.toUpperCase()}</span><span>YK.SYS / 2026</span></div>
              <button ref={closeButton} type="button" className="project-modal__close" onClick={closeWork} aria-label={copy.modalClose}><X size={19} aria-hidden="true" /></button>
              <div className="project-modal__body">
                <div className="project-modal__heading"><p className="hud-mono">{copy.workCategory[selectedWork.category]}</p><h2 id="designer-work-title">{selectedWork.title}</h2><p id="designer-work-description" className="project-modal__lead">{copy.workDescriptions[selectedWork.id]}</p></div>
                <figure className="project-gallery-figure designer-work-preview"><div className="designer-work-preview__art"><MockupArtwork variant={selectedWork.variant} title={selectedWork.title.split(" / ")[0]} /></div><figcaption className="hud-mono">{copy.modalCaption} · {selectedWork.title}</figcaption></figure>
                <div className="designer-work-focus"><span className="hud-mono">{copy.modalFocus}</span><div>{copy.capabilities[selectedWork.category === "identity" ? 0 : selectedWork.category === "digital" ? 1 : 2].tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              </div>
              <div className="project-modal__bottomline hud-mono"><span>YK / SELECTED VISUALS</span><span>END OF FILE</span></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
