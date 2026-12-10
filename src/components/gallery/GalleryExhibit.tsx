import type { Project } from "@/data/projects";
import { ResearchMetrics } from "./ResearchMetrics";

export function GalleryExhibit({ project, onExplore, featured = false, compact = false, reversed = false }: {
  project: Project; onExplore: (project: Project, opener: HTMLButtonElement) => void; featured?: boolean; compact?: boolean; reversed?: boolean;
}) {
  return <article className={`gallery-exhibit${featured ? " gallery-exhibit--featured" : ""}${compact ? " gallery-exhibit--compact" : ""}${reversed ? " gallery-exhibit--reversed" : ""}`} id={`exhibit-${project.slug}`} aria-labelledby={`title-${project.slug}`}>
    <div className="exhibit-object">
      <div className="exhibit-arch">
        <button type="button" className="exhibit-image-wrap exhibit-image-button" aria-haspopup="dialog" aria-label={`View Exhibit ${project.numeral}: ${project.name}`} onClick={event => onExplore(project, event.currentTarget)}>
          <img src={project.art} alt={project.artAlt} width={600} height={640} loading="lazy" decoding="async"/>
          <span className="exhibit-spotlight" aria-hidden="true"/>
          <span className="exhibit-frame-shade" aria-hidden="true"/>
        </button>
        <div className="exhibit-pedestal" aria-hidden="true"><i/><b/><i/></div>
      </div>
    </div>
    <div className="exhibit-information">
      <div className="exhibit-plaque">
        <span className="exhibit-plaque-index">Exhibit {project.numeral} <span aria-hidden="true">◆</span> {project.domain}</span>
        <h3 id={`title-${project.slug}`}>{project.plaque}</h3>
        <div className="exhibit-divider" aria-hidden="true"/>
        <p className="exhibit-description">{project.overview}</p>
        {featured && project.metrics && <ResearchMetrics metrics={project.metrics}/>}
        {featured && project.research && <p className="exhibit-research-note">ICMR research selection <span aria-hidden="true">·</span> Heart disease prediction</p>}
        {featured && project.disclaimer && <p className="exhibit-research-disclaimer">Research-use only — not a clinical diagnostic tool.</p>}
        <ul className="exhibit-tech" aria-label="Technology stack">{project.technologies.slice(0, featured ? 6 : 4).map(tech => <li key={tech}>{tech}</li>)}</ul>
        <button type="button" className="explore-exhibit" aria-label={`View project — Exhibit ${project.numeral}: ${project.name}`} aria-haspopup="dialog" onClick={event => onExplore(project, event.currentTarget)}>
          <span>View project</span><span aria-hidden="true">↗</span>
        </button>
      </div>
    </div>
  </article>;
}
