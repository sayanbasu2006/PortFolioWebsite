"use client";

export function CommandTrigger() {
  return <button className="command-trigger" type="button" aria-label="Search portfolio" aria-haspopup="dialog"
    aria-keyshortcuts="Control+k Meta+k" onClick={() => window.dispatchEvent(new Event("basu:search"))}>
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4 4" strokeLinecap="round" />
    </svg>
  </button>;
}
