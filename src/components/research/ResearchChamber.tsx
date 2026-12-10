import { ChapterThreshold } from "@/components/ui/ChapterThreshold";
import { Flourish } from "@/components/ui/Flourish";
import { research } from "@/data/research";
import { ResearchManuscript } from "./ResearchManuscript";
import { ResearchJournal } from "./ResearchJournal";

export function ResearchChamber() {
  const d=research.distinction;
  return <section id="research-chamber" className="research-chamber" aria-labelledby="research-title">
    <ChapterThreshold numeral="IV" title="The Chamber of Research" titleId="research-title" subtitle="Healthcare AI and cardiovascular research." image="/assets/research/scholar-study.webp" imageAlt="Candlelit scholar’s desk with an anatomical heart sculpture and scientific instruments" target="#research-distinction" action="Enter the scholar’s study" theme="research"/>
    <div className="research-interior">
      <article id="research-distinction" className="research-distinction" aria-labelledby="distinction-title">
        <div className="distinction-register">
          <span className="leaf-kicker">Research selection · 2026</span><Flourish className="leaf-flourish"/><span className="distinction-initials">{d.abbreviation}</span>
          <h3 id="distinction-title">{d.institution}</h3><span className="distinction-status"><i aria-hidden="true"/> {d.status}</span><h4>{d.focus}</h4><p>{d.description}</p>
          <p className="distinction-limitation">Research selection, not a publication or institutional endorsement.</p>
        </div>
        <div className="distinction-art">
          <img src="/assets/gallery/cardiolens.webp" alt="Artistic marble and gold anatomical heart sculpture" width={600} height={650} loading="lazy" decoding="async"/>
          <span>Study of the heart · Artistic interpretation</span>
        </div>
      </article>
      <ResearchManuscript/>
      <ResearchJournal/>
      <div className="chapter-passage"><a className="chapter-action" href="#hall-of-honours">V — The Hall of Honours <span aria-hidden="true">↓</span></a></div>
    </div>
  </section>;
}
