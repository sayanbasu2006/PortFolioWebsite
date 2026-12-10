import { Flourish } from "@/components/ui/Flourish";

export function GalleryEnvironment() {
  return <header className="gallery-threshold" data-gallery-reveal>
    <picture className="gallery-threshold-image">
      <source media="(max-width: 640px)" srcSet="/assets/gallery/hall-compact.webp" />
      <img src="/assets/gallery/hall.webp" alt="" width={1600} height={900} loading="lazy" decoding="async" />
    </picture>
    <div className="gallery-threshold-light" aria-hidden="true"/>
    <div className="gallery-threshold-frame" aria-hidden="true"/>
    <div className="gallery-threshold-inner">
      <p className="gallery-threshold-index">Chapter II</p>
      <Flourish className="gallery-threshold-flourish"/>
      <h2 id="hall-title">The Hall of<br/><span>Creations</span></h2>
      <p className="gallery-threshold-subtitle">Selected projects, from research to software engineering.</p>
      <a href="#gallery-catalog" className="gallery-enter-link">Enter the gallery <span aria-hidden="true">↓</span></a>
    </div>
  </header>;
}
