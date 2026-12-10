import { pageMetadata } from "@/lib/seo";
import { Flourish } from "@/components/ui/Flourish";
import { Monogram } from "@/components/ui/Monogram";
import { hasResume, resumeUrl } from "@/lib/resume";

export const metadata = pageMetadata("/resume", "The Royal Dossier | Sayan Basu", "The professional résumé archive of Sayan Basu.");

export default function RoyalDossier() {
  const available = hasResume();

  return <main className="dossier-page">
    <div className="dossier-shell">
      <a className="chapter-action dossier-return" href="/#royal-decree"><span aria-hidden="true">←</span> Return to the Palace</a>
      <article className="dossier-cover" aria-labelledby="dossier-title">
        <span className="dossier-corners" aria-hidden="true" />
        <header>
          <Monogram />
          <h1 id="dossier-title">THE ROYAL DOSSIER</h1>
          <p>Professional Record of Sayan Basu</p>
          <Flourish />
        </header>
        {available ? <>
          <nav className="dossier-actions" aria-label="Résumé actions">
            <a className="chapter-action" href="#resume-document">View Résumé</a>
            <a className="chapter-action" href={resumeUrl} download>Download PDF <span aria-hidden="true">↓</span></a>
            <a className="chapter-action" href="/resume/print" target="_blank" rel="noopener noreferrer">Print-friendly view <span aria-hidden="true">↗</span></a>
          </nav>
          <section className="dossier-document" id="resume-document" aria-label="Résumé PDF">
            <iframe src={resumeUrl} title="Sayan Basu’s original résumé PDF" loading="lazy" />
            <a href={resumeUrl}>Open the original PDF in your browser</a>
          </section>
        </> : <div className="dossier-unavailable">
          <h2>Résumé unavailable</h2>
          <p>The PDF will appear here once an original résumé is supplied.</p>
          <a className="chapter-action" href="/#royal-correspondence">Contact Sayan <span aria-hidden="true">↗</span></a>
        </div>}
      </article>
    </div>
  </main>;
}
