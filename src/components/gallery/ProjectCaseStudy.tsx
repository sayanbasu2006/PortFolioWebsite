import type { Project } from "@/data/projects";
import { Flourish } from "@/components/ui/Flourish";
import { ResearchMetrics } from "./ResearchMetrics";
import { TechnicalArchitecture } from "./TechnicalArchitecture";
import { NetworkTopology } from "./NetworkTopology";

export function ProjectCaseStudy({ project, standalone = false }: { project: Project; standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const SectionHeading = standalone ? "h2" : "h3";
  return <article className="case-study">
    <header className="case-study-heading">
      <div className="case-study-art">
        {/* Exhibit artwork, not an application screenshot. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.art} alt={project.artAlt} decoding="async" width={600} height={650}/>
        <span aria-hidden="true">No. {project.numeral}</span>
      </div>
      <div className="case-study-intro">
        <p className="gallery-kicker">The Hall of Creations · Exhibit {project.numeral}</p>
        <Heading id="case-study-title">{project.name}</Heading>
        <p className="case-study-motto">{project.motto}</p>
        <Flourish className="case-study-flourish"/>
        <p>{project.overview}</p>
        {project.research && <p className="case-study-distinction"><span aria-hidden="true">✦</span> {project.research}</p>}
      </div>
    </header>
    <div className="case-study-manuscript">
      <section aria-labelledby="problem-heading" className="case-study-section">
        <p className="case-section-number">I / Purpose</p>
        <SectionHeading id="problem-heading">The problem</SectionHeading>
        <p>{project.problem}</p>
      </section>
      <section aria-labelledby="architecture-heading" className="case-study-section">
        <p className="case-section-number">II / Construction</p>
        <SectionHeading id="architecture-heading">Technical architecture</SectionHeading>
        <TechnicalArchitecture project={project}/>
        {project.slug === "aeronet" && <NetworkTopology/>}
      </section>
      <section aria-labelledby="implementation-heading" className="case-study-section">
        <p className="case-section-number">III / Craftsmanship</p>
        <SectionHeading id="implementation-heading">Implementation</SectionHeading>
        {project.implementation.map(item => <p key={item}>{item}</p>)}
        <ul className="case-study-features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <div className="case-stack" aria-label="Technology stack">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
      </section>
      <section aria-labelledby="results-heading" className="case-study-section">
        <p className="case-section-number">IV / Findings</p>
        <SectionHeading id="results-heading">Results &amp; evidence</SectionHeading>
        {project.metrics && <ResearchMetrics metrics={project.metrics}/>}
        <p>{project.results}</p>
        {project.disclaimer && <p className="case-study-disclaimer">{project.disclaimer}</p>}
        <p className="diagram-note">Exhibit imagery is artistic interpretation, not an application screenshot.</p>
        {project.repository && <a className="case-repo" href={project.repository} target="_blank" rel="noreferrer">View project repository <span aria-hidden="true">↗</span></a>}
        {!project.repository && <p className="diagram-note">A public repository or live demo has not been supplied.</p>}
      </section>
      {!standalone && <a href={`/projects/${project.slug}`} className="case-full-page">Open dedicated case study <span aria-hidden="true">↗</span></a>}
    </div>
  </article>;
}
