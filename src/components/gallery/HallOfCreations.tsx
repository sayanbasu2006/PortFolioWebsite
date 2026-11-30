"use client";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/projects";
import { GalleryEnvironment } from "./GalleryEnvironment";
import { GalleryExhibit } from "./GalleryExhibit";
import { ProjectCaseStudy } from "./ProjectCaseStudy";
import { Flourish } from "@/components/ui/Flourish";
import { LatinInscription } from "@/components/ui/LatinInscription";

export function HallOfCreations() {
  const [selected, setSelected] = useState<Project | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!section.current || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.inview = "true";
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    section.current.querySelectorAll("[data-gallery-reveal]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = modal.current;
    if (!selected || !dialog) return;
    const original = document.body.style.overflow;
    const originalPadding = document.body.style.paddingRight;
    const gutter = window.innerWidth - document.documentElement.clientWidth;
    if (!dialog.open) dialog.showModal();
    if (gutter > 0) document.body.style.paddingRight = `${gutter}px`;
    document.body.style.overflow = "hidden";
    dialog.scrollTop = 0;
    // Start at the dialog's noninteractive catalogue label. The close
    // control remains the first keyboard tab stop, without drawing a
    // conspicuous focus box immediately after a pointer opens the exhibit.
    dialog.querySelector<HTMLElement>(".case-study-toolbar-label")?.focus({preventScroll:true});
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = original;
      document.body.style.paddingRight = originalPadding;
    };
  }, [selected]);

  function explore(project: Project, inventoryButton: HTMLButtonElement) {
    opener.current = inventoryButton;
    setSelected(project);
  }
  function close() {
    if (modal.current?.open) modal.current.close();
  }
  function restoreGalleryFocus() {
    setSelected(null);
    requestAnimationFrame(() => opener.current?.focus({preventScroll:true}));
  }

  return <section className="hall-of-creations" id="hall-of-creations" aria-labelledby="hall-title" ref={section}>
    <GalleryEnvironment/>
    <div className="gallery-collection">
      <div id="gallery-catalog" className="gallery-catalog" data-gallery-reveal>
        <span className="gallery-kicker">The private collection · MMXXVI</span>
        <Flourish className="gallery-catalog-flourish"/>
        <p>Six works in the pursuit of knowledge.</p>
        <p className="gallery-catalog-inscription"><LatinInscription latin="Ars et scientia" english="Art and science"/></p>
        <nav className="gallery-index" aria-label="Exhibit index">
          {projects.map(project => <a key={project.slug} href={`#exhibit-${project.slug}`} aria-label={`Exhibit ${project.numeral} — ${project.name}`}>{project.numeral}</a>)}
        </nav>
      </div>
      <GalleryExhibit project={projects[0]} onExplore={explore} featured/>
      <div className="gallery-bay-divider" aria-hidden="true"><span/><b>✦</b><span/></div>
      {projects.slice(1, 4).map((project, index) => <div className="gallery-bay" key={project.slug}><GalleryExhibit project={project} onExplore={explore} reversed={index % 2 === 0}/><div className="gallery-bay-divider" aria-hidden="true"><span/><b>✦</b><span/></div></div>)}
      <div className="gallery-secondary-heading"><span className="gallery-kicker">The smaller collection</span><h3>Works of craft &amp; curiosity</h3></div>
      <div className="gallery-secondary">
        {projects.slice(4).map(project => <GalleryExhibit project={project} key={project.slug} onExplore={explore} compact/>)}
      </div>
      <div className="gallery-end"><Flourish className="gallery-end-flourish"/><LatinInscription latin="Ad maiora" english="Toward greater things"/><span>End of the collection <span aria-hidden="true">·</span> Chapter II</span><a href="#hall-of-creations">Return to the hall <span aria-hidden="true">↑</span></a></div>
    </div>
    {selected && <dialog className="exhibit-dialog" aria-labelledby="case-study-title" ref={modal} onClose={restoreGalleryFocus} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="exhibit-dialog-shell">
        <div className="case-study-toolbar"><span className="case-study-toolbar-label" tabIndex={-1}><span className="case-toolbar-title">Catalogue of Creations</span><i aria-hidden="true"/><span className="case-toolbar-number">Exhibit {selected.numeral}</span></span><button type="button" className="case-close" onClick={close} aria-label="Close case study and return to gallery">Close exhibit <span aria-hidden="true">×</span></button></div>
        <ProjectCaseStudy project={selected}/>
      </div>
    </dialog>}
  </section>;
}
