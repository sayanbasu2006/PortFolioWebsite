import { education } from "@/data/education";
import { Monogram } from "@/components/ui/Monogram";
import { Flourish } from "@/components/ui/Flourish";

export function ScholarRecord() {
  return <article className="scholar-record" aria-labelledby="scholar-record-title">
    <div className="record-cover"><Monogram/><span lang="la">Studium et disciplina</span><span>Study and discipline</span><Flourish className="record-flourish"/></div>
    <div className="record-paper">
      <span className="leaf-kicker">Education</span>
      <h3 id="scholar-record-title">{education.institution}</h3>
      <p className="record-degree">{education.degree}</p>
      <p className="record-status">{education.status}</p>
      <Flourish className="leaf-flourish"/>
      <h4>Areas of study</h4>
      <ul>{education.interests.map(interest=><li key={interest}>{interest}</li>)}</ul>
    </div>
  </article>;
}
