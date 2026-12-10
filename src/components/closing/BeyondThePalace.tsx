import { ChapterThreshold } from "@/components/ui/ChapterThreshold";
import { Flourish } from "@/components/ui/Flourish";
import { personalPhotos, principles } from "@/data/closingChambers";

export function BeyondThePalace() {
  return <section className="closing-chapter garden-chapter" id="beyond-the-palace" aria-labelledby="garden-title">
    <ChapterThreshold numeral="VII" title="Beyond the Palace" titleId="garden-title"
      subtitle="The pursuit of excellence extends beyond the written code."
      image="/assets/phase5/garden.webp" imageAlt="Sunset over a Renaissance garden with marble statues, cypress trees and a fountain"
      inscription="Memento vivere" translation="Remember to live." target="#garden-walk" action="Explore the garden" theme="garden" />
    <div className="closing-interior" id="garden-walk">
      <div className="garden-introduction">
        <Flourish />
        <p>I enjoy exploring the connection between intellect, discipline and creativity. Whether I’m solving an algorithmic problem, building a software system or playing football, I value the process of understanding, practising and improving.</p>
        <p>Competitive programming gives me a place to test ideas under pressure. Scientific research asks me to slow down, question my assumptions and look closely at the evidence. I want to bring both habits to the things I build.</p>
      </div>
      <article className="football-exhibit" aria-labelledby="football-title">
        <div>
          <p className="closing-kicker">Football</p>
          <h3 id="football-title">From midfield to the right flank</h3>
          <p>I play primarily in midfield and like moving out to the right flank. I enjoy the technical side of the game, especially a clean first touch, timed movement and reading the options before the ball arrives.</p>
          <p>Competition makes each session worth taking seriously. Regular practice has taught me to work on one detail at a time and keep improving it.</p>
        </div>
        <figure className="football-engraving">
          <div className="tactics-pitch" aria-hidden="true">
            <span className="pitch-midline" /><span className="pitch-circle" />
            <span className="pitch-box pitch-box--left" /><span className="pitch-box pitch-box--right" />
            <span className="pitch-run" /><span className="pitch-origin" /><span className="pitch-destination" />
          </div>
          <figcaption>Midfield to right flank · Tactical sketch</figcaption>
        </figure>
      </article>
      <section className="garden-principles" aria-labelledby="principles-title">
        <h3 id="principles-title">Three principles</h3>
        <dl>{principles.map(principle => <div key={principle.latin}>
          <dt><span lang="la">{principle.latin}</span><span>{principle.english}</span></dt>
          <dd>{principle.detail}</dd>
        </div>)}</dl>
      </section>
      {personalPhotos.length > 0 && <section className="personal-gallery" aria-labelledby="personal-gallery-title">
        <h3 id="personal-gallery-title">Photographs</h3>
        <div>{personalPhotos.map(photo => <figure key={photo.src}>
          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
          <figcaption>{photo.caption}</figcaption>
        </figure>)}</div>
      </section>}
      <div className="chapter-passage"><Flourish /><a className="chapter-action" href="#royal-correspondence">VIII — Royal Correspondence <span aria-hidden="true">↓</span></a></div>
    </div>
  </section>;
}
