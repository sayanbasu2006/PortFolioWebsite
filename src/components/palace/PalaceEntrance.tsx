"use client";
import { useEffect, useRef, useState } from "react";
import { identity } from "@/data/identity";
import { Monogram } from "@/components/ui/Monogram";
import { Flourish } from "@/components/ui/Flourish";
import { LatinInscription } from "@/components/ui/LatinInscription";
import { PalaceDoors } from "./PalaceDoors";
import { PalaceNavigation } from "./PalaceNavigation";
import { ExperienceLink, VIEW_PREFERENCE } from "@/components/professional/ExperienceLink";
import { CommandTrigger } from "@/components/professional/CommandTrigger";
import { RoyalScroll } from "@/components/parchment/RoyalScroll";
import { clamp, dampProgress } from "@/lib/unroll.mjs";
import { entranceGeometry } from "@/lib/entrance.mjs";

const STORAGE_KEY = "house-of-basu-intro-v2";
const chapterAnchors = new Set([
  "royal-decree", "hall-of-creations", "gallery-catalog", "royal-library", "royal-bookshelf",
  "research-chamber", "research-distinction", "research-manuscripts", "research-journal",
  "hall-of-honours", "honour-collection", "honour-chronicle", "arena-of-intellect",
  "competitive-profiles", "algorithm-lab", "beyond-the-palace", "garden-walk",
  "royal-correspondence", "writing-desk", "final-chamber",
]);

export function PalaceEntrance({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [introEnabled, setIntroEnabled] = useState(true);
  const [pastEntrance, setPastEntrance] = useState(false);
  const [direct, setDirect] = useState(false);
  const scene = useRef<HTMLElement>(null);
  const passed = useRef(false);
  const autoBypass = useRef(false);
  const focusOnArrival = useRef(false);
  const atEntrance = introEnabled && !pastEntrance;

  // Focus only after React has committed the corresponding inert change.
  useEffect(() => {
    if (!atEntrance && focusOnArrival.current) {
      focusOnArrival.current = false;
      document.getElementById("chapter-title")?.focus({preventScroll:true});
    }
  }, [atEntrance]);

  useEffect(() => {
    setHydrated(true);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hash = window.location.hash.slice(1);
    const explicitPalace = new URLSearchParams(window.location.search).get("view") === "palace";
    if (!hash && !explicitPalace) {
      try {
        if (localStorage.getItem(VIEW_PREFERENCE) === "recruiter") {
          window.location.replace("/recruiter");
          return;
        }
      } catch { /* The palace remains directly accessible. */ }
    }
    const destination = chapterAnchors.has(hash) || hash.startsWith("exhibit-")
      ? document.getElementById(hash) : null;
    let seen = false;
    try { seen = sessionStorage.getItem(STORAGE_KEY) === "true"; } catch {}
    if (seen || preference.matches || destination) {
      autoBypass.current = true;
      setIntroEnabled(false);
    }
    if (preference.matches || destination?.id === "royal-decree") setDirect(true);
    const onPreference = () => {
      if (!preference.matches) return;
      const marker = document.getElementById("royal-decree");
      const scrollY = window.scrollY;
      const introLength = marker ? Math.max(0, marker.getBoundingClientRect().top + scrollY) : 0;
      setIntroEnabled(false);
      setDirect(true);
      if (scrollY <= introLength) window.scrollTo({ top: 0, behavior: "instant" });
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
    const main = marker?.closest("main");
    if (!introEnabled || autoBypass.current || !gate || !marker || !main) return;
    let artReady = false;
    let frame = 0, previous = 0, end = 1;
    let shown = 0, target = 0;

    function paint(progress: number) {
      if (!gate) return;
      const g = entranceGeometry(progress);
      if (!artReady && g.progress >= .19) {
        artReady = true;
        main?.setAttribute("data-art-ready", "true");
      }
      gate.style.setProperty("--gate-angle", `${g.angle}deg`);
      gate.style.setProperty("--gate-scale", String(g.scale));
      gate.style.setProperty("--gate-light", String(g.light));
      gate.style.setProperty("--gate-shade", String(g.shade));
      gate.style.setProperty("--gate-copy-opacity", String(g.copyOpacity));
      gate.style.setProperty("--gate-copy-y", `${g.copyY}px`);
      gate.style.setProperty("--gate-opacity", String(g.opacity));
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
      else {
        previous = 0;
        if (shown === 1) setBoundary(true);
      }
    }

    function onScroll() {
      target = clamp(window.scrollY / end);
      // The endpoints are exact: no lingering overlay above a moving
      // manuscript, and no delayed opening after returning to the top.
      if (target === 0 || (target === 1 && (shown >= .98 || window.scrollY > end + 80))) {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = 0;
        if (shown !== target) paint(shown = target);
        setBoundary(target === 1);
        return;
      }
      if (target < 1) setBoundary(false);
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

  function readDirectly() {
    focusOnArrival.current = true;
    setDirect(true);
    setIntroEnabled(false);
    try { sessionStorage.setItem(STORAGE_KEY, "true"); } catch {}
    window.scrollTo({top:0, behavior:"instant"});
  }

  return <>
    <main className={`palace-main ${direct ? "direct-reading" : ""}`} data-intro={introEnabled} inert={hydrated && atEntrance}>
      <PalaceNavigation/>
      <RoyalScroll entranceEnabled={introEnabled} direct={direct}/>
      {children}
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
        <div className="entrance-utilities">
          <ExperienceLink mode="recruiter" className="palace-mode-link" />
          <CommandTrigger />
          <button className="text-button" onClick={readDirectly}>Skip introduction <span aria-hidden="true">↗</span></button>
        </div>
      </div>
      <div className="entrance-content">
        <Monogram className="entrance-emblem"/>
        <h1>THE HOUSE<br/><span>OF BASU</span></h1>
        <Flourish className="entrance-flourish"/>
        <p className="entrance-motto"><LatinInscription latin={identity.motto} english={identity.mottoTranslation}/></p>
        <button className="enter-button" onClick={enter}>
          <span className="button-diamond"/> Enter the palace <span className="button-diamond"/>
        </button>
        <a className="entrance-caption entrance-index" href="/chapters">Chapter index <span aria-hidden="true">↗</span></a>
      </div>
    </section>}
  </>;
}
