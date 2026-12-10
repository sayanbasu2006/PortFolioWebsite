import { researchJournal } from "@/data/researchJournal";
import { research } from "@/data/research";
import { Monogram } from "@/components/ui/Monogram";
import { Flourish } from "@/components/ui/Flourish";

export function ResearchJournal() {
  return <section className="research-journal-section" id="research-journal" aria-labelledby="research-journal-title">
    <h3 id="research-journal-title">The Research Journal</h3>
    <p>Research and development milestones.</p>
    <details className="research-journal">
      <summary>
        <span className="journal-cover-emblem"><Monogram/></span>
        <span className="journal-cover-title"><small>Camera Scientiae</small><b>Research journal</b><span>Open journal <span aria-hidden="true">↓</span></span></span>
        <span className="journal-page-edge" aria-hidden="true"/>
      </summary>
      <div className="journal-pages">
        <div className="journal-intro"><Flourish className="leaf-flourish"/></div>
        {researchJournal.map(entry=><details className="journal-entry" key={entry.id}><summary><time dateTime={entry.date}>{entry.label}</time><span><small>{entry.category}</small><strong>{entry.title}</strong></span><span className="journal-expand" aria-hidden="true">+</span></summary><p>{entry.body}</p></details>)}
        {research.publications.length > 0 && <div className="journal-publications"><h4>Publications</h4>{research.publications.map(p=><p key={p.title}>{p.href?<a href={p.href}>{p.title}</a>:p.title} — {p.citation}</p>)}</div>}
      </div>
    </details>
  </section>;
}
