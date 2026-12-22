import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { t, type PortfolioLocale } from "../../data/translations";
import type { HudMode } from "../../hooks/useHudMode";
import type { LocalizedProject } from "../../data/portfolioData";
import { CyberButton } from "./CyberButton";

interface ProjectModalProps {
  project: LocalizedProject | null;
  locale: PortfolioLocale;
  mode: HudMode;
  onClose: () => void;
}

export function ProjectModal({ project, locale, mode, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLButtonElement>(".project-modal__close")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), [tabindex='0']"));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: mode === "OVERDRIVE" ? 0.2 : 0.1 }}
          onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
        >
          <motion.div
            ref={dialogRef}
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-description"
            initial={mode === "OVERDRIVE" ? { opacity: 0, y: 22, scale: 0.985 } : { opacity: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={mode === "OVERDRIVE" ? { opacity: 0, y: 12, scale: 0.99 } : { opacity: 0 }}
            transition={{ duration: mode === "OVERDRIVE" ? 0.24 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            tabIndex={-1}
          >
            <div className="project-modal__topbar hud-mono">
              <span><i className="status-dot" aria-hidden="true" /> PROJECT FILE / {project.id.toUpperCase()}</span>
              <span>YK.SYS / 2026</span>
            </div>
            <button type="button" className="project-modal__close" onClick={onClose} aria-label={t(locale, "modalClose")}>
              <X size={19} aria-hidden="true" />
            </button>
            <div className="project-modal__body">
              <div className="project-modal__heading">
                <p className="hud-mono">{project.localizedCategory}</p>
                <h2 id="project-modal-title">{project.title}</h2>
                <p id="project-modal-description" className="project-modal__lead">{project.localizedDescription}</p>
              </div>

              {project.localizedGallery.length > 0 && (
                <div className={`project-modal__gallery${project.localizedGallery.length === 1 ? " project-modal__gallery--single" : ""}`} aria-label={t(locale, "ariaProjectImages")}>
                  {project.localizedGallery.map((image, index) => (
                    <figure key={`${image.src}-${index}`} className={image.portrait ? "project-gallery-figure project-gallery-figure--portrait" : "project-gallery-figure"}>
                      <img src={image.src} alt={image.alt} loading="lazy" draggable={false} />
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}

              <div className="project-modal__detail">
                {project.localizedParagraphs.map((paragraph, index) => <p key={`${project.id}-paragraph-${index}`}>{paragraph}</p>)}
              </div>

              {project.localizedFeatures.length > 0 && (
                <section className="project-modal__features" aria-labelledby="project-features-title">
                  <div className="modal-section-title"><span className="hud-mono">02 /</span><h3 id="project-features-title">{t(locale, "modalFeatures")}</h3></div>
                  <ul>{project.localizedFeatures.map((feature) => <li key={feature}><span className="feature-check" aria-hidden="true">+</span>{feature}</li>)}</ul>
                </section>
              )}

              <section className="project-modal__technology" aria-labelledby="project-technology-title">
                <div className="modal-section-title"><span className="hud-mono">03 /</span><h3 id="project-technology-title">{t(locale, "modalTechnology")}</h3></div>
                <div className="modal-tech-list">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div>
              </section>

              <div className="project-modal__actions">
                {project.demoUrl ? (
                  <CyberButton href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    {t(locale, "modalDemo")} <ArrowUpRight size={16} aria-hidden="true" />
                  </CyberButton>
                ) : (
                  <span className="modal-no-demo hud-mono">{t(locale, "modalNoDemo")}</span>
                )}
              </div>
            </div>
            <div className="project-modal__bottomline hud-mono"><span>END OF FILE</span><span>YK / PORTFOLIO</span></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
