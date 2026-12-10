import { ChapterThreshold } from "@/components/ui/ChapterThreshold";
import { Monogram } from "@/components/ui/Monogram";
import { contactLinks, emailAddress } from "@/data/closingChambers";
import { CorrespondenceForm } from "./CorrespondenceForm";

export function RoyalCorrespondence() {
  return <section className="closing-chapter correspondence-chapter" id="royal-correspondence" aria-labelledby="correspondence-title">
    <ChapterThreshold numeral="VIII" title="Royal Correspondence" titleId="correspondence-title"
      image="/assets/phase5/writing-room.webp"
      imageAlt="Candlelit mahogany desk with blank parchment, a quill, ink and wax-sealed envelopes"
      target="#writing-desk" action="Write a letter" theme="correspondence" />
    <div className="closing-interior writing-desk" id="writing-desk">
      <CorrespondenceForm />
      <aside className="desk-directory" aria-labelledby="directory-title">
        <Monogram />
        <h3 id="directory-title">Contact Sayan</h3>
        <p>For engineering opportunities, research collaborations or a conversation.</p>
        <ul>
          {contactLinks.map(link => <li key={link.label}>
            <a href={link.href}>{link.label === "Email" ? emailAddress : link.label}<span aria-hidden="true">↗</span></a>
          </li>)}
        </ul>
        <a className="chapter-action" href="/resume">The Royal Dossier <span aria-hidden="true">↗</span></a>
      </aside>
    </div>
  </section>;
}
