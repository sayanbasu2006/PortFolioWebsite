import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { ProjectCaseStudy } from "@/components/gallery/ProjectCaseStudy";
import { Monogram } from "@/components/ui/Monogram";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{slug: string}> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? pageMetadata(`/projects/${project.slug}`, `${project.name} — The House of Basu`, project.overview, project.art) : {};
}

export default async function ProjectPage({ params }: { params: Promise<{slug: string}> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return <main className="case-study-page">
    <header className="case-page-header">
      <a href="/" className="house-lockup" aria-label="The House of Basu"><Monogram/><span>The House<br/><b>of Basu</b></span></a>
      <a href={`/#exhibit-${project.slug}`} className="case-back">← Return to the Hall</a>
    </header>
    <div className="case-page-content"><ProjectCaseStudy project={project} standalone/></div>
    <footer className="case-page-footer"><a href={`/#exhibit-${project.slug}`}>← Return to Exhibit {project.numeral}</a></footer>
  </main>;
}
