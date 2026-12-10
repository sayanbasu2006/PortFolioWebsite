"use client";

import { useEffect, useRef, useState } from "react";
import { Monogram } from "@/components/ui/Monogram";
import { ExperienceLink } from "@/components/professional/ExperienceLink";
import { CommandTrigger } from "@/components/professional/CommandTrigger";

import { palaceChapters } from "@/data/palaceChapters";

export function PalaceNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState<string>(palaceChapters[0].anchor);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;
    const destinations = palaceChapters.map(chapter => document.getElementById(chapter.anchor));
    function update() {
      frame = 0;
      const readingLine = (header.current?.getBoundingClientRect().bottom ?? 80) + 40;
      let active: string = palaceChapters[0].anchor;
      for (const destination of destinations) {
        if (destination && destination.getBoundingClientRect().top <= readingLine) active = destination.id;
      }
      setActiveChapter(active);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function followChapter(anchor: string) {
    if (!menuOpen) return;
    setMenuOpen(false);
    requestAnimationFrame(() => {
      const destination = document.getElementById(anchor);
      if (!destination) return;
      destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
    });
  }

  return <header ref={header} className="palace-header palace-header--complete" data-menu-open={menuOpen}
    onKeyDown={event => {
      if (event.key !== "Escape" || !menuOpen) return;
      setMenuOpen(false);
      trigger.current?.focus();
    }}>
    <a className="house-lockup" href="#royal-decree" aria-label="The House of Basu — royal decree" onClick={() => followChapter("royal-decree")}>
      <Monogram /><span>The House<br /><b>of Basu</b></span>
    </a>
    <button className="palace-menu-toggle" type="button" ref={trigger} aria-expanded={menuOpen}
      aria-controls="palace-chapters" onClick={() => setMenuOpen(value => !value)}>
      Chapters <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
    </button>
    <nav id="palace-chapters" className="header-chapter gallery-chapter-nav palace-chapter-nav" aria-label="Palace chapters">
      {palaceChapters.map(chapter => <a key={chapter.anchor} href={`#${chapter.anchor}`}
        aria-label={`Chapter ${chapter.numeral} — ${chapter.title}`} aria-current={activeChapter === chapter.anchor ? "location" : undefined} onClick={() => followChapter(chapter.anchor)}>
        <span className="chapter-nav-number">{chapter.numeral}</span><span>{chapter.label}</span>
      </a>)}
    </nav>
    <ExperienceLink mode="recruiter" className="palace-mode-link" />
    <a className="palace-dossier-link" href="/resume">Résumé <span aria-hidden="true">↗</span></a>
    <CommandTrigger />
  </header>;
}
