"use client";

export const VIEW_PREFERENCE = "house-of-basu-experience";

export function ExperienceLink({ mode, className }: { mode: "palace" | "recruiter"; className?: string }) {
  return <a aria-label={mode === "recruiter" ? "Recruiter View" : undefined} className={className} href={mode === "recruiter" ? "/recruiter" : "/?view=palace"}
    onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      try { localStorage.setItem(VIEW_PREFERENCE, mode); } catch { /* Navigation still works without storage. */ }
    }}>
    {mode === "recruiter" ? <>Recruiter<span className="mode-link-suffix">View</span></> : "Explore the Palace"}
  </a>;
}
