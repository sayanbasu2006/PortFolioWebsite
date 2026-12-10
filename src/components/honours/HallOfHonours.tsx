import { ChapterThreshold } from "@/components/ui/ChapterThreshold";
import { Flourish } from "@/components/ui/Flourish";
import { Monogram } from "@/components/ui/Monogram";
import { honourChronicle, honours, researchHonour } from "@/data/honours";
import { HonourPlaque } from "./HonourPlaque";

export function HallOfHonours() {
  return <section className="hall-of-honours phase4-chapter" id="hall-of-honours" aria-labelledby="honours-title">
    <ChapterThreshold numeral="V" title="The Hall of Honours" titleId="honours-title"
      subtitle="Academic distinctions and certifications" image="/assets/phase4/hall.webp"
      imageAlt="Marble figures with laurel wreaths stand in a burgundy-lined imperial hall"
      inscription="Virtute et labore" translation="Through excellence and effort."
      target="#honour-collection" action="View honours" theme="honours" />
    <div className="phase4-interior">
      <div id="honour-collection" className="honour-collection">
        <article className="research-medallion" aria-labelledby="research-honour-title">
          <div className="honour-medal" aria-hidden="true"><Monogram /></div>
          <div>
            <span className="phase4-inscription">{researchHonour.category}</span>
            <h3 id="research-honour-title">{researchHonour.title}</h3>
            <p>{researchHonour.detail}</p>
            <a className="chapter-link" href="#research-distinction">Read the research record <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <div className="honour-cabinet" aria-labelledby="cabinet-title">
          <h3 id="cabinet-title">The achievement cabinet</h3>
          <div className="honour-plaque-row">
            {honours.map(honour => <HonourPlaque key={honour.id} honour={honour} />)}
          </div>
        </div>
      </div>
      <section className="honour-chronicle" id="honour-chronicle" aria-labelledby="chronicle-title">
        <h3 id="chronicle-title">Chronicle of achievements</h3>
        <ol>
          {[...honourChronicle].sort((a, b) => a.date.localeCompare(b.date)).map(entry => <li key={`${entry.date}-${entry.title}`}>
            <details>
              <summary><time dateTime={entry.date}>{entry.label}</time><span>{entry.title}</span></summary>
              <p>{entry.detail}</p>
            </details>
          </li>)}
        </ol>
      </section>
      <div className="chapter-passage"><Flourish /><a className="chapter-action" href="#arena-of-intellect">VI — The Arena of Intellect <span aria-hidden="true">↓</span></a></div>
    </div>
  </section>;
}
