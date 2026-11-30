"use client";
import { useEffect, useRef } from "react";
import { dampProgress, unrollGeometry } from "@/lib/unroll.mjs";
import { chapterProgress } from "@/lib/entrance.mjs";
import { Manuscript } from "./Manuscript";
import { ScrollRoller } from "./ScrollRoller";

export function RoyalScroll({ entranceEnabled, direct = false }: { entranceEnabled: boolean; direct?: boolean }) {
  const track = useRef<HTMLElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = track.current;
    const paper = scroll.current;
    const panel = stage.current;
    if (!section || !paper || !panel) return;
    const article = paper.querySelector<HTMLElement>(".manuscript");
    if (!article) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 760px), (max-height: 700px)");
    let frame = 0;
    let full = 0, initial = 0, distance = 0, sectionStart = 0, entranceDistance = 0;
    let shown = 0, target = 0, previousTime = 0;
    let mode: "scroll" | "flow" | "direct" = "scroll";

    function paint(progress: number) {
      if (!section || !paper) return;
      const g = unrollGeometry(progress, full, initial);
      // The manuscript always has its natural, full height. Only its clipping
      // boundary, the roller transforms and the moving curl change per frame.
      paper.style.setProperty("--paper-reveal", `${g.revealed}px`);
      paper.style.setProperty("--paper-hidden", `${Math.max(0, full - g.revealed)}px`);
      paper.style.setProperty("--paper-fraction", String(full > 0 ? g.revealed / full : 1));
      paper.style.setProperty("--roller-scale", String(g.radius / 22));
      paper.style.setProperty("--roller-offset", `${g.angle * .09}px`);
      paper.style.setProperty("--curl", String(g.curl));
      if (fill.current) fill.current.style.transform = `scaleX(${g.progress})`;
      const complete = g.progress >= .9995 ? "true" : "false";
      if (section.dataset.unrolled !== complete) section.dataset.unrolled = complete;
    }

    function readTarget() {
      return mode === "direct" ? 1 : chapterProgress(window.scrollY, sectionStart, entranceDistance, distance);
    }

    function animate(now: number) {
      frame = 0;
      const elapsed = previousTime ? Math.min(64, now - previousTime) : 1000 / 60;
      previousTime = now;
      shown = dampProgress(shown, target, elapsed);
      paint(shown);
      if (shown !== target) frame = requestAnimationFrame(animate);
      else previousTime = 0;
    }

    function onScroll() {
      if (mode === "direct") return;
      target = readTarget();
      if (!frame && shown === target) return;
      // On narrow/short screens the entire page moves naturally. Keep the
      // paper edge attached to the viewport rather than introducing a lag.
      if (mode === "flow") {
        if (!frame) frame = requestAnimationFrame(() => {
          frame = 0;
          shown = target;
          paint(shown);
        });
      } else if (!frame && shown !== target) {
        previousTime = 0;
        frame = requestAnimationFrame(animate);
      }
    }

    function measure() {
      if (!section || !paper || !panel || !article) return;
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      full = article.offsetHeight;
      mode = direct || reduced.matches ? "direct" : (mobile.matches || full + 218 > window.innerHeight) ? "flow" : "scroll";
      paper.style.setProperty("--paper-full", `${full}px`);
      section.dataset.motion = mode;
      const paperOffset = paper.getBoundingClientRect().top - panel.getBoundingClientRect().top;
      initial = Math.min(full, mode === "flow" ? Math.max(195, window.innerHeight - paperOffset - 70) : 195);
      distance = mode === "direct" ? 0 : mode === "flow" ? Math.max(1, full - initial) : Math.max(740, (full - initial) * 2.1);
      // Leave a short resting segment after the final reveal so the settled
      // scroll is visible before the sticky scene naturally exits.
      section.style.setProperty("--scroll-distance", `${distance + (mode === "scroll" ? 140 : 0)}px`);
      sectionStart = window.scrollY + section.getBoundingClientRect().top;
      entranceDistance = anchor.current?.offsetTop ?? 0;
      shown = target = readTarget();
      paint(shown);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(article);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    mobile.addEventListener("change", measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
      mobile.removeEventListener("change", measure);
    };
  }, [entranceEnabled, direct]);

  return <section className="decree-track" ref={track} aria-labelledby="chapter-title">
    <span ref={anchor} className="decree-anchor" id="royal-decree" aria-hidden="true"/>
    <div className="decree-stage" ref={stage}>
      <div className="decree-architecture" aria-hidden="true"/>
      <div className="decree-light" aria-hidden="true"/>
      <div className="decree-label">
        <span className="chapter-index">I <span> / </span> MMXXVI</span>
        <h1 id="chapter-title" tabIndex={-1}>The Royal Decree</h1>
        <span className="chapter-subtitle">An introduction to the house</span>
      </div>
      <div className="decree-content">
        <div className="royal-scroll" ref={scroll}>
          <ScrollRoller/>
          <div className="paper-window"><Manuscript/><span className="paper-curl" aria-hidden="true"/></div>
          <ScrollRoller lower/>
        </div>
      </div>
      <div className="decree-guide" aria-hidden="true">
        <span className="guide-rule"><i ref={fill}/></span>
        <span className="guide-instruction">Scroll to unfurl</span>
        <span className="guide-complete">End of the decree</span>
        <span className="guide-arrow">↓</span>
      </div>
    </div>
  </section>;
}
