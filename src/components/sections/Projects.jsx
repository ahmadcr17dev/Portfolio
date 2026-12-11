import { useCallback, useState } from "react";
import { projects } from "../../data/projects";
import { asset, site } from "../../data/site";
import { CaseStudyModal } from "../ui/CaseStudyModal";
import { Icon } from "../ui/Icon";

function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <img
        src={asset(project.image)}
        alt={project.imageAlt ?? project.title}
        width={1200}
        height={900}
        loading="lazy"
      />
    );
  }
  const placeholder = project.placeholder ?? { title: project.title, subtitle: "" };
  return (
    <div
      className={`project-visual${placeholder.variant === "ai" ? " project-visual--ai" : ""}`}
      aria-hidden="true"
    >
      <div>
        <strong>{placeholder.title}</strong>
        <span>{placeholder.subtitle}</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, delay, onOpen }) {
  return (
    <article className="hex-card reveal" data-delay={delay}>
      <div className="hex-frame">
        <div className="hex-shape">
          <div className="hex-inner">
            <ProjectVisual project={project} />
          </div>
        </div>
      </div>
      <p className="hex-meta">{project.stack}</p>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <span className="project-outcome">{project.outcome}</span>
      <div className="project-actions">
        <button
          type="button"
          className="project-link case-trigger"
          onClick={onOpen}
          aria-label={`Case study: ${project.title}`}
        >
          Case study
          <Icon name="arrow-right" className="text-xs" />
        </button>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener"
            className="project-link"
            aria-label={`Live demo: ${project.title} (opens in a new tab)`}
          >
            Live demo
            <Icon name="external" className="text-xs" />
          </a>
        )}
        {project.code && (
          <a
            href={project.code}
            target="_blank"
            rel="noopener"
            className="project-link"
            aria-label={`Code: ${project.title} on GitHub (opens in a new tab)`}
          >
            Code
            <Icon name="github" className="text-xs" />
          </a>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const [openProject, setOpenProject] = useState(null);
  const closeCaseStudy = useCallback(() => setOpenProject(null), []);

  return (
    <section id="projects" className="py-24 lg:py-32 border-t border-line">
      <div className="site-wrap">
        <div className="max-w-3xl mb-14 lg:mb-16 reveal">
          <p className="section-kicker mb-4">Selected work</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink leading-tight">
            Projects that prove the stack
          </h2>
          <p className="mt-5 text-muted text-lg leading-relaxed">
            Immersive VR, applied AI research, and production web platforms — each built for real
            users, clean architecture, and measurable results.
          </p>
        </div>

        <div className="hex-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={(index % 3) + 1}
              onOpen={() => setOpenProject(project)}
            />
          ))}
        </div>

        <div className="mt-16 text-center reveal">
          <a href={site.github} target="_blank" rel="noopener" className="btn-ghost">
            <Icon name="github" />
            All repositories on GitHub
          </a>
        </div>
      </div>

      <CaseStudyModal project={openProject} onClose={closeCaseStudy} />
    </section>
  );
}
