"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="professional-page">
    <div className="professional-intro">
      <div>
        <h1>This page could not load</h1>
        <p>Try again, or open the professional portfolio.</p>
        <div className="professional-actions">
          <button className="professional-primary" onClick={reset}>Try again</button>
          <a href="/recruiter">Open Recruiter View</a>
        </div>
      </div>
    </div>
  </main>;
}
