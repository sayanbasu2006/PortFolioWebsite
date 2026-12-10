import { Monogram } from "@/components/ui/Monogram";
import { CommandTrigger } from "./CommandTrigger";
import { ExperienceLink } from "./ExperienceLink";

export function ProfessionalHeader({ researchPage = false }: { researchPage?: boolean }) {
  return <header className="professional-header">
    <a className="house-lockup" href="/recruiter" aria-label="The House of Basu recruiter view">
      <Monogram /><span>The House<br /><b>of Basu</b></span>
    </a>
    <nav aria-label="Professional navigation">
      {researchPage && <a href="/recruiter">Recruiter View</a>}
      <a href="/resume">Résumé</a>
      <ExperienceLink mode="palace" />
      <CommandTrigger />
    </nav>
  </header>;
}
