import { ResearchManuscript } from "@/components/research/ResearchManuscript";
import { ResearchJournal } from "@/components/research/ResearchJournal";
import { ProfessionalHeader } from "@/components/professional/ProfessionalHeader";
import { researchHonour } from "@/data/honours";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/research", "Healthcare AI research — Sayan Basu",
  "Sayan Basu’s research notes on cardiovascular risk modelling, CardioLens AI evaluation, and the Sepsis Early Warning prototype.");

export default function ResearchPage() {
  return <main className="professional-page professional-research-page">
    <ProfessionalHeader researchPage />
    <header className="professional-intro">
      <div>
        <span className="professional-kicker">Research record</span>
        <h1>Healthcare AI research</h1>
        <p>{researchHonour.title}. {researchHonour.detail}</p>
      </div>
    </header>
    <div className="professional-research-content">
      <ResearchManuscript standalone />
      <ResearchJournal />
    </div>
  </main>;
}
