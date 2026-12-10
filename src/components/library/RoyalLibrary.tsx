import { ChapterThreshold } from "@/components/ui/ChapterThreshold";
import { Flourish } from "@/components/ui/Flourish";
import { RoyalBookshelf } from "./RoyalBookshelf";
import { ScholarRecord } from "./ScholarRecord";

export function RoyalLibrary() {
  return <section id="royal-library" className="royal-library" aria-labelledby="library-title">
    <ChapterThreshold numeral="III" title="The Royal Library" titleId="library-title" subtitle="Technical skills, coursework and ongoing study." image="/assets/library/library-interior.webp" imageAlt="Candlelit Baroque library with mahogany shelves and marble busts" inscription="Sapere aude" translation="Dare to know." target="#royal-bookshelf" action="Explore the collection" theme="library"/>
    <div className="library-interior">
      <RoyalBookshelf/>
      <ScholarRecord/>
      <div className="chapter-passage"><Flourish/><a className="chapter-action" href="#research-chamber">IV — The Chamber of Research <span aria-hidden="true">↓</span></a></div>
    </div>
  </section>;
}
