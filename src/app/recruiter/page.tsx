import { ProfessionalHeader } from "@/components/professional/ProfessionalHeader";
import { Flourish } from "@/components/ui/Flourish";
import { contactLinks, emailAddress } from "@/data/closingChambers";
import { competitiveProfiles } from "@/data/competitiveProfiles";
import { education } from "@/data/education";
import { honours, researchHonour } from "@/data/honours";
import { identity } from "@/data/identity";
import { getProject, projects } from "@/data/projects";
import { volumes } from "@/data/skills";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/recruiter", "Sayan Basu — Recruiter View",
  "Engineering projects, backend and machine learning skills, healthcare research, and contact information for Sayan Basu.");

const featured = ["cardiolens-ai", "coding-contest-system", "sepsis-early-warning", "aeronet"].map(slug => getProject(slug)!);

export default function RecruiterPage() {
  return <main className="professional-page">
    <ProfessionalHeader />
    <div className="professional-intro">
      <div>
        <span className="professional-kicker">Professional portfolio</span>
        <h1>{identity.name}</h1>
        <p className="professional-role">{identity.roles}</p>
        <p>{identity.introduction[0]}</p>
        <div className="professional-actions">
          <a className="professional-primary" href="#selected-projects">View projects <span aria-hidden="true">↓</span></a>
          <a href="/resume">The Royal Dossier <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <aside className="professional-education" aria-labelledby="education-title">
        <Flourish />
        <h2 id="education-title">Education</h2>
        <p>{education.institution}</p>
        <p className="professional-degree">{education.degree}<br />{education.status}</p>
      </aside>
    </div>

    <nav className="professional-index" aria-label="On this page">
      <a href="#selected-projects">Projects</a><a href="#technical-skills">Skills</a>
      <a href="#healthcare-research">Research</a><a href="#professional-honours">Honours</a>
      <a href="#programming-profiles">Profiles</a><a href="#professional-contact">Contact</a>
    </nav>

    <div className="professional-paper">
      <section className="professional-section" id="selected-projects" aria-labelledby="selected-projects-title">
        <div className="professional-section-title"><h2 id="selected-projects-title">Selected engineering work</h2><Flourish /></div>
        <div className="recruiter-projects">
          {featured.map(project => <article className="recruiter-project" key={project.slug}>
            <span className="professional-kicker">{project.domain}</span>
            <h3><a href={`/projects/${project.slug}`}>{project.name}</a></h3>
            <p>{project.problem}</p>
            <p className="recruiter-project-architecture">
              <strong>Architecture</strong> {project.architecture.map(step => step.label).join(" → ")}
            </p>
            <p>{project.implementation[0]}</p>
            <p><strong>Result</strong> {project.results}</p>
            <p className="professional-stack">{project.technologies.join(" · ")}</p>
            <a className="professional-text-link" href={`/projects/${project.slug}`}>Case study <span aria-hidden="true">↗</span></a>
            {project.repository && <a className="professional-text-link" href={project.repository}>Repository <span aria-hidden="true">↗</span></a>}
          </article>)}
        </div>
        <div className="professional-other"><strong>Additional projects</strong>
          {projects.filter(project => !featured.includes(project)).map(project =>
            <a key={project.slug} href={`/projects/${project.slug}`}>{project.name} <span aria-hidden="true">↗</span></a>)}
        </div>
      </section>

      <section className="professional-section" id="technical-skills" aria-labelledby="technical-skills-title">
        <div className="professional-section-title"><h2 id="technical-skills-title">Technical skills</h2><Flourish /></div>
        <dl className="professional-skills">{volumes.map(volume => <div key={volume.slug}>
          <dt>{volume.spine}</dt><dd>{[...new Set(volume.pages.slice(0, volume.slug === "languages" ? 2 : 1).flatMap(page => page.topics))].slice(0, 7).join(" · ")}</dd>
        </div>)}</dl>
      </section>

      <section className="professional-section" id="healthcare-research" aria-labelledby="healthcare-research-title">
        <div className="professional-section-title"><h2 id="healthcare-research-title">AI and healthcare research</h2><Flourish /></div>
        <div className="professional-distinction">
          <span className="professional-kicker">{researchHonour.category}</span>
          <h3>{researchHonour.title}</h3>
          <p>{researchHonour.detail}</p>
          <a className="professional-text-link" href="/research">View research notes and evaluation <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="professional-section" id="professional-honours" aria-labelledby="professional-honours-title">
        <div className="professional-section-title"><h2 id="professional-honours-title">Certifications and achievements</h2><Flourish /></div>
        <dl className="professional-skills">{honours.map(honour => <div key={honour.id}>
          <dt>{honour.title}</dt><dd>{honour.detail}</dd>
        </div>)}</dl>
        <a className="professional-text-link" href="/#hall-of-honours">Explore the Hall of Honours <span aria-hidden="true">↗</span></a>
      </section>

      <section className="professional-section" id="programming-profiles" aria-labelledby="programming-profiles-title">
        <div className="professional-section-title"><h2 id="programming-profiles-title">Programming profiles</h2><Flourish /></div>
        <div className="professional-link-list">{competitiveProfiles.map(profile =>
          <a key={profile.platform} href={profile.href}>{profile.platform} <span>{profile.username} ↗</span></a>)}
        </div>
        <a className="professional-text-link" href="/#competitive-profiles">See programming statistics in the Arena <span aria-hidden="true">↗</span></a>
      </section>
    </div>

    <footer className="professional-contact" id="professional-contact">
      <h2>Contact</h2>
      <div className="professional-link-list">
        {contactLinks.map(link => <a key={link.label} href={link.href}>{link.label === "Email" ? emailAddress : link.label}</a>)}
        <a href="/resume">Résumé</a>
        <a href="/#writing-desk">Write a letter</a>
      </div>
    </footer>
  </main>;
}
