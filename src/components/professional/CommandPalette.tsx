"use client";

import { useEffect, useRef, useState } from "react";
import { honours, researchHonour } from "@/data/honours";
import { projects } from "@/data/projects";
import { volumes } from "@/data/skills";
import { VIEW_PREFERENCE } from "./ExperienceLink";

const commands = [
  { title: "Palace chapter index", category: "Navigation", href: "/chapters", keywords: "directory contents chapters" },
  { title: "Recruiter View", category: "Navigation", href: "/recruiter", keywords: "professional portfolio cv" },
  { title: "The Royal Dossier", category: "Résumé", href: "/resume", keywords: "resume pdf CV download print" },
  { title: "Healthcare AI research", category: "Research", href: "/research", keywords: "machine learning evaluation medical CardioLens" },
  { title: "Royal Correspondence", category: "Contact", href: "/#writing-desk", keywords: "email LinkedIn Instagram letter" },
  { title: "Explore the Palace", category: "Navigation", href: "/?view=palace", keywords: "immersive home about" },
  ...projects.map(project => ({
    title: project.name, category: "Project", href: `/projects/${project.slug}`,
    keywords: `${project.domain} ${project.technologies.join(" ")}`,
  })),
  ...volumes.map(volume => ({
    title: volume.title, category: "Skills", href: "/#royal-bookshelf",
    keywords: `technical skills ${volume.spine} ${volume.pages.flatMap(page => page.topics).join(" ")}`,
  })),
  researchHonour,
].map(entry => "href" in entry ? entry : ({
  title: entry.title, category: "Research selection", href: "/#research-distinction", keywords: `ICMR achievements ${entry.detail}`,
})).concat(honours.map(honour => ({
  title: honour.title, category: "Achievement", href: "/#honour-collection",
  keywords: `${honour.category} ${honour.detail}`,
})));

const normalize = (value: string) => value.toLowerCase().normalize("NFKD").replace(/\p{Diacritic}/gu, "");

export function CommandPalette({ invocation }: { invocation: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const results = commands.filter(command => {
    const text = normalize(`${command.title} ${command.category} ${command.keywords}`);
    return terms.every(term => text.includes(term));
  });

  useEffect(() => {
    if (!invocation || !dialog.current || dialog.current.open) return;
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setSelected(0);
    dialog.current.showModal();
    field.current?.focus();
  }, [invocation]);

  function select(index: number) {
    setSelected(index);
    document.getElementById(`command-item-${index}`)?.scrollIntoView({ block: "nearest" });
  }

  return <dialog ref={dialog} className="portfolio-command" aria-labelledby="command-title"
    onClose={() => previousFocus.current?.focus({ preventScroll: true })}
    onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
    onKeyDown={event => {
      if (!results.length || event.target !== field.current) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        select((selected + direction + results.length) % results.length);
      } else if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById(`command-item-${selected}`)?.click();
      }
    }}>
    <div className="command-shell">
      <header><h2 id="command-title">Search the portfolio</h2><button type="button" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button></header>
      <label className="command-visually-hidden" htmlFor="command-query">Search projects, skills and chapters</label>
      <input ref={field} id="command-query" role="combobox" aria-autocomplete="list" aria-expanded="true"
        aria-controls="command-results" aria-activedescendant={results.length ? `command-item-${selected}` : undefined}
        value={query} onChange={event => { setQuery(event.target.value); setSelected(0); }}
        placeholder="Projects, research, skills, résumé…" />
      <ul id="command-results" role="listbox" aria-label="Search results">
        {results.map((result, index) => <li key={`${result.href}-${result.title}`} role="presentation">
          <a role="option" id={`command-item-${index}`} aria-selected={selected === index}
            href={result.href} tabIndex={-1} onClick={() => {
              if (result.href === "/recruiter" || result.href === "/?view=palace") {
                try { localStorage.setItem(VIEW_PREFERENCE, result.href === "/recruiter" ? "recruiter" : "palace"); } catch { /* Optional preference. */ }
              }
              previousFocus.current = null;
              dialog.current?.close();
            }}>
            <span>{result.title}</span><small>{result.category}</small>
          </a>
        </li>)}
      </ul>
      {results.length === 0 && <p role="status">No matching entries.</p>}
    </div>
  </dialog>;
}
