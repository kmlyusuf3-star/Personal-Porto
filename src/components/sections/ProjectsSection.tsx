import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Archive, ArrowUpRight, LockKeyhole } from "lucide-react";
import { formatProjectCount, t, type PortfolioLocale } from "../../data/translations";
import { localizeProject, projectCoverAlt, projects, type ProjectFilter, type PortfolioProject } from "../../data/portfolioData";
import type { HudMode } from "../../hooks/useHudMode";
import { SpotlightCard } from "../ui/SpotlightCard";
import { ProjectModal } from "../ui/ProjectModal";

interface ProjectsSectionProps {
  locale: PortfolioLocale;
  mode: HudMode;
}

const filters: Array<{ id: ProjectFilter; key: string }> = [
  { id: "all", key: "filterAll" },
  { id: "web-app", key: "filterWeb" },
  { id: "pwa", key: "filterPwa" },
  { id: "landing-page", key: "filterLanding" },
  { id: "android", key: "filterAndroid" },
];

interface ProjectCardProps {
  project: PortfolioProject;
  locale: PortfolioLocale;
  mode: HudMode;
  index: number;
  onOpen: (project: PortfolioProject) => void;
}

function ProjectCard({ project, locale, mode, index, onOpen }: ProjectCardProps) {
  const projectCopy = t(locale, project.cardCopyKey);
  return (
    <motion.div
      className="project-grid-item"
      layout={mode === "OVERDRIVE"}
      initial={mode === "OVERDRIVE" ? { opacity: 0, y: 16 } : false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: mode === "OVERDRIVE" ? 0.22 : 0.1, delay: mode === "OVERDRIVE" ? index * 0.025 : 0 }}
    >
      <SpotlightCard mode={mode} className="project-card">
        {project.coverImage ? (
          <div className="project-card__art project-card__art--image">
            <img src={project.coverImage} alt={projectCoverAlt(project, locale) || project.coverAlt} loading="lazy" draggable={false} />
            <span className="project-card__index hud-mono">{String(index + 1).padStart(2, "0")} <i>/</i> {project.category.toUpperCase()}</span>
            {project.artCopyKey && <span className="project-card__art-label hud-mono">{t(locale, project.artCopyKey)}</span>}
            <span className="project-card__image-corner" aria-hidden="true" />
          </div>
        ) : (
          <div className="project-card__art project-card__art--archive">
            <span className="project-card__index hud-mono">{String(index + 1).padStart(2, "0")} <i>/</i> ANDROID</span>
            <div className="archive-orbit" aria-hidden="true"><span /><span /><span /></div>
            <div className="archive-icon"><Archive size={29} aria-hidden="true" /><LockKeyhole size={14} aria-hidden="true" /></div>
            <span className="archive-wordmark">WA<span>.</span></span>
            <span className="project-card__art-label hud-mono">{t(locale, project.artCopyKey ?? "waArtCaption")}</span>
          </div>
        )}

        <div className="project-card__content">
          <div className="project-card__meta hud-mono">
            <span>{localizeProject(project, locale).localizedCategory}</span>
            <span className="project-card__signal" aria-hidden="true" />
          </div>
          <h3>{project.title}</h3>
          <p>{projectCopy}</p>
          <button type="button" className="project-card__open" onClick={() => onOpen(project)} aria-label={`${t(locale, "projectOpen")}: ${project.title}`}>
            <span>{t(locale, "projectOpen")}</span><ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export function ProjectsSection({ locale, mode }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const visibleProjects = useMemo(
    () => projects.filter((project) => filter === "all" || project.category === filter),
    [filter],
  );
  const localizedActive = activeProject ? localizeProject(activeProject, locale) : null;

  return (
    <section id="proyek" className="section-block projects-section section-anchor">
      <div className="section-shell">
        <div className="section-heading-row projects-heading-row">
          <div>
            <div className="section-marker hud-mono"><span>03</span><span className="section-marker__line" /><span>{t(locale, "projectsKicker")}</span></div>
            <h2 className="section-heading">{t(locale, "projectsTitle")}</h2>
          </div>
          <p className="section-intro">{t(locale, "projectsIntro")}</p>
        </div>

        <div className="project-control-bar">
          <div className="project-filters" role="group" aria-label={t(locale, "filterLabel")}>
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`project-filter${filter === item.id ? " is-active" : ""}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {t(locale, item.key)}
              </button>
            ))}
          </div>
          <span className="project-count hud-mono" aria-live="polite">{formatProjectCount(locale, visibleProjects.length)}</span>
        </div>

        {visibleProjects.length > 0 ? (
          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} locale={locale} mode={mode} index={index} onOpen={setActiveProject} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.p className="projects-empty" role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="hud-mono">00 / EMPTY ARRAY</span>{t(locale, "emptyProjects")}
          </motion.p>
        )}
      </div>
      <ProjectModal project={localizedActive} locale={locale} mode={mode} onClose={() => setActiveProject(null)} />
    </section>
  );
}
