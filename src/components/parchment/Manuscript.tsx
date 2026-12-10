import { identity } from "@/data/identity";
import { Monogram } from "@/components/ui/Monogram";
import { Flourish } from "@/components/ui/Flourish";
export function Manuscript() {
 return <article className="manuscript" id="manuscript-content">
  <span className="manuscript-frame" aria-hidden="true"/>
  <span className="manuscript-corner top-left" aria-hidden="true">❦</span>
  <span className="manuscript-corner top-right" aria-hidden="true">❦</span>
  <span className="manuscript-corner bottom-left" aria-hidden="true">❦</span>
  <span className="manuscript-corner bottom-right" aria-hidden="true">❦</span>
  <Monogram variant="ink" className="manuscript-emblem"/>
  <h2>{identity.name}</h2>
  <p className="manuscript-roles">{identity.roles}</p>
  <Flourish className="manuscript-flourish"/>
  <div className="manuscript-body">
   {identity.introduction.map((paragraph, i) => <p key={paragraph} className={i===0 ? "dropcap" : undefined}>{paragraph}</p>)}
  </div>
  <Flourish className="manuscript-flourish manuscript-flourish--bottom"/>
  <div className="manuscript-signoff">
   <div><p className="signature">Sayan Basu</p></div>
   <div className="wax-seal"><Monogram variant="seal"/></div>
  </div>
 </article>;
}
