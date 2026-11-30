"use client";
import { useEffect, useRef, useState } from "react";
import { identity } from "@/data/identity";
import { Monogram } from "@/components/ui/Monogram";
import { Flourish } from "@/components/ui/Flourish";
import { LatinInscription } from "@/components/ui/LatinInscription";
import { PalaceDoors } from "./PalaceDoors";
import { RoyalScroll } from "@/components/parchment/RoyalScroll";
import { HallOfCreations } from "@/components/gallery/HallOfCreations";
import { clamp, dampProgress } from "@/lib/unroll.mjs";
import { entranceGeometry } from "@/lib/entrance.mjs";

const STORAGE_KEY = "house-of-basu-intro-v2";

export function PalaceEntrance() {
  const [introEnabled, setIntroEnabled] = useState(true);
  const [pastEntrance, setPastEntrance] = useState(false);
  const [direct, setDirect] = useState(false);
  const scene = useRef<HTMLElement>(null);
  const enterButton = useRef<HTMLButtonElement>(null);
  const passed = useRef(false);
  const focusOnArrival = useRef(false);
  const focusOnReplay = useRef(false);
  const atEntrance = introEnabled && !pastEntrance;

  // Focus only after React has committed the corresponding inert change.
  useEffect(() => {
    if (!atEntrance && focusOnArrival.current) {
      focusOnArrival.current = false;
      document.getElementById("chapter-title")?.focus({preventScroll:true});
    } else if (atEntrance && focusOnReplay.current) {
      focusOnReplay.current = false;
      enterButton.current?.focus({preventScroll:true});
    }
  }, [atEntrance]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hash = window.location.hash.slice(1);
    const destination = hash === "royal-decree" || hash === "hall-of-creations" || hash === "gallery-catalog" || hash.startsWith("exhibit-")
      ? document.getElementById(hash) : null;
    let seen = false;
    try { seen = sessionStorage.getItem(STORAGE_KEY) === "true"; } catch {}
    if (seen || preference.matches || destination) setIntroEnabled(false);
    const onPreference = () => {
      if (preference.matches) {
        setIntroEnabled(false);
        setDirect(true);
        window.scrollTo({top:0, behavior:"instant"});
      }
    };
    preference.addEventListener("change", onPreference);
    let anchorFrame = 0;
    if (destination) anchorFrame = requestAnimationFrame(() => {
      anchorFrame = requestAnimationFrame(() => destination.scrollIntoView({block:"start", behavior:"instant"}));
    });
    return () => {
      cancelAnimationFrame(anchorFrame);
      preference.removeEventListener("change", onPreference);
    };
  }, []);

  useEffect(() => {
    const gate = scene.current;
    const marker = document.getElementById("royal-decree");
    if (!introEnabled || !gate || !marker) return;
    let frame = 0, previous = 0, end = 1;
    let shown = 0, target = 0;

    function paint(progress: number) {
      if (!gate) return;
      const g = entranceGeometry(progress);
      gate.style.setProperty("--gate-angle", `${g.angle}deg`);
      gate.style.setProperty("--gate-scale", String(g.scale));
      gate.style.setProperty("--gate-light", String(g.light));
      gate.style.setProperty("--gate-shade", String(g.shade));
      gate.style.setProperty("--gate-copy-opacity", String(g.copyOpacity));
      gate.style.setProperty("--gate-copy-y", `${g.copyY}px`);
      gate.style.setProperty("--gate-opacity", String(g.opacity));
      gate.style.setProperty("--gate-progress", String(g.progress));
      // Only rendered attributes change per frame; React updates once at the
      // chapter boundary, not on every wheel/touch displacement.
      gate.dataset.copyHidden = g.copyOpacity < .01 ? "true" : "false";
    }

    function setBoundary(complete: boolean) {
      if (passed.current === complete) return;
      passed.current = complete;
      setPastEntrance(complete);
      if (complete) {
        try { sessionStorage.setItem(STORAGE_KEY, "true"); } catch {}
        // A keyboard/CTA visitor lands at the actual chapter heading.
        // Ordinary pointer/touch scrolling does not steal focus.
        if (gate?.contains(document.activeElement)) focusOnArrival.current = true;
      }
    }

    function animate(now: number) {
      frame = 0;
      const elapsed = previous ? Math.min(64, now - previous) : 1000 / 60;
      previous = now;
      shown = dampProgress(shown, target, elapsed, 72);
      paint(shown);
      if (shown !== target) frame = requestAnimationFrame(animate);
      else previous = 0;
    }

    function onScroll() {
      target = clamp(window.scrollY / end);
      // The endpoints are exact: no lingering overlay above a moving
      // manuscript, and no delayed opening after returning to the top.
      if (target === 0 || target === 1) {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = 0;
        if (shown !== target) paint(shown = target);
        setBoundary(target === 1);
        return;
      }
      setBoundary(false);
      if (!frame && shown !== target) frame = requestAnimationFrame(animate);
    }

    function measure() {
      if (!marker) return;
      end = Math.max(1, marker.getBoundingClientRect().top + window.scrollY);
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      shown = target = clamp(window.scrollY / end);
      paint(shown);
      setBoundary(shown === 1);
    }

    window.addEventListener("scroll", onScroll, {passive:true});
    window.addEventListener("resize", measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [introEnabled]);

  function enter() {
    // This button simply scrolls the same timeline as a wheel or touch.
    // There is no second timed door animation.
    focusOnArrival.current = true;
    document.getElementById("royal-decree")?.scrollIntoView({block:"start", behavior:"smooth"});
  }

  function replay() {
    if (window.location.hash) {
      try { window.history.replaceState(null, "", window.location.href.split("#")[0]); } catch {}
    }
    try { sessionStorage.removeItem(STORAGE_KEY); } catch {}
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({top:0, behavior:"instant"});
      document.getElementById("chapter-title")?.focus({preventScroll:true});
      return;
    }
    passed.current = false;
    focusOnArrival.current = false;
    focusOnReplay.current = true;
    setPastEntrance(false);
    setDirect(false);
    setIntroEnabled(true);
    window.scrollTo({top:0, behavior:"instant"});
  }

  function readDirectly() {
    focusOnArrival.current = true;
    setDirect(true);
    setIntroEnabled(false);
    try { sessionStorage.setItem(STORAGE_KEY, "true"); } catch {}
    window.scrollTo({top:0, behavior:"instant"});
  }

  return <>
    <main className={`palace-main ${direct ? "direct-reading" : ""}`} data-intro={introEnabled} inert={atEntrance}>
      <header className="palace-header">
        <a className="house-lockup" href="#royal-decree" aria-label="The House of Basu — royal decree">
          <Monogram/><span>The House<br/><b>of Basu</b></span>
        </a>
        <nav className="header-chapter gallery-chapter-nav" aria-label="Palace chapters"><a className="decree-nav" href="#royal-decree">I — Decree</a><i/><a href="#hall-of-creations">II — Creations</a></nav>
        <button className="text-button" onClick={replay}>Replay entrance <span aria-hidden="true">↗</span></button>
      </header>
      <RoyalScroll entranceEnabled={introEnabled} direct={direct}/>
      <HallOfCreations/>
      <footer className="palace-footer">
        <Monogram/><LatinInscription latin={identity.motto} english={identity.mottoTranslation}/><span>© 2026 Sayan Basu</span>
      </footer>
    </main>
    {introEnabled && <section ref={scene} className="entrance" data-finished={pastEntrance} inert={!atEntrance} aria-hidden={!atEntrance} aria-label="Palace entrance">
      <div className="entrance-scene" aria-hidden="true">
        <div className="entrance-camera">
          <div className="entrance-architecture"/>
          <PalaceDoors/>
          <div className="entrance-haze"/>
        </div>
      </div>
      <div className="entrance-shade"/>
      <div className="entrance-top">
        <span className="entrance-edition"><span className="tiny-diamond"/> EST. MMXXVI</span>
        <button className="text-button" onClick={readDirectly}>Skip introduction <span aria-hidden="true">↗</span></button>
      </div>
      <div className="entrance-content">
        <span className="entrance-eyebrow"><span/> A palace of intellect, creation &amp; ambition <span/></span>
        <Monogram className="entrance-emblem"/>
        <p className="entrance-overline">You are invited to enter</p>
        <h1>THE HOUSE<br/><span>OF BASU</span></h1>
        <Flourish className="entrance-flourish"/>
        <p className="entrance-motto"><LatinInscription latin={identity.motto} english={identity.mottoTranslation}/></p>
        <button ref={enterButton} className="enter-button" onClick={enter}>
          <span className="button-diamond"/> Scroll to enter <span className="button-diamond"/>
        </button>
        <span className="entrance-caption">The personal portfolio of Sayan Basu</span>
      </div>
      <div className="entrance-bottom" aria-hidden="true">
        <span className="entrance-scroll-rule"><i/></span><span>Scroll to open the gates</span><span className="entrance-scroll-arrow">↓</span><span className="entrance-scroll-rule"><i/></span>
      </div>
    </section>}
  </>;
}
