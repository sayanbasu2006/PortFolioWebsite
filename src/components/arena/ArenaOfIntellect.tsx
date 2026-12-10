import { ChapterThreshold } from "@/components/ui/ChapterThreshold";
import { competitiveProfiles } from "@/data/competitiveProfiles";
import { AlgorithmLab } from "./AlgorithmLab";
import { ProfileStatistics } from "@/components/professional/ProfileStatistics";

export function ArenaOfIntellect() {
  return <section className="arena-of-intellect phase4-chapter" id="arena-of-intellect" aria-labelledby="arena-title">
    <ChapterThreshold numeral="VI" title="The Arena of Intellect" titleId="arena-title"
      subtitle="Competitive programming and algorithmic problem solving" image="/assets/phase4/arena.webp"
      imageAlt="Roman mathematical chamber with an inlaid circular floor mosaic and amber-lit arches"
      inscription="Vincit qui se vincit" translation="He conquers who conquers himself."
      target="#competitive-profiles" action="Explore the arena" theme="arena" />
    <div className="phase4-interior">
      <section id="competitive-profiles" aria-labelledby="competitive-profiles-title">
        <div className="phase4-section-heading">
          <h3 id="competitive-profiles-title">Programming profiles</h3>
          <a className="chapter-link" href="#algorithm-lab">Open the algorithm chamber <span aria-hidden="true">↓</span></a>
        </div>
        <div className="profile-monuments">
          {competitiveProfiles.map(profile => <article className="profile-monument" key={profile.platform}>
            <div className="profile-arch">
              <h4>{profile.platform}</h4>
              <p>{profile.username}</p>
              <a className="chapter-action" href={profile.href} target="_blank" rel="noreferrer" aria-label={`View ${profile.platform} profile (opens in a new tab)`}>View profile <span aria-hidden="true">↗</span></a>
            </div>
            <ProfileStatistics platform={profile.platform} />
          </article>)}
        </div>
      </section>
      <AlgorithmLab />
      <div className="chapter-passage"><a className="chapter-action" href="#beyond-the-palace">VII — Beyond the Palace <span aria-hidden="true">↓</span></a></div>
    </div>
  </section>;
}
