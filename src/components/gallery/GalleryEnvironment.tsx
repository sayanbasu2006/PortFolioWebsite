import { Flourish } from "@/components/ui/Flourish";

export function GalleryEnvironment() {
  return <header className="gallery-threshold" data-gallery-reveal>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="gallery-threshold-image" src="/assets/gallery/hall.webp" alt="" width={1600} height={900} loading="lazy" decoding="async"/>
    <div className="gallery-threshold-light" aria-hidden="true"/>
    <div className="gallery-threshold-frame" aria-hidden="true"/>
    <div className="gallery-threshold-inner">
      <p className="gallery-threshold-index">Chapter II <span aria-hidden="true">◆</span> The Collection</p>
      <Flourish className="gallery-threshold-flourish"/>
      <h2 id="hall-title">The Hall of<br/><span>Creations</span></h2>
      <p className="gallery-threshold-subtitle">Where curiosity takes form.</p>
      <a href="#gallery-catalog" className="gallery-enter-link">Enter the gallery <span aria-hidden="true">↓</span></a>
    </div>
    <div className="gallery-threshold-caption" aria-hidden="true"><span>Six curated works</span><span>Science · Engineering · Invention</span></div>
  </header>;
}
