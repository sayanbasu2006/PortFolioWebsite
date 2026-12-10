import { research } from "@/data/research";
import { getProject } from "@/data/projects";
import { Flourish } from "@/components/ui/Flourish";
import { ResearchMetrics } from "@/components/gallery/ResearchMetrics";
import { EvaluationDiagrams, ResearchPipeline } from "./ScientificDiagram";

export function ResearchManuscript({ standalone = false }: { standalone?: boolean }) {
  const cardio=getProject("cardiolens-ai")!, sepsis=getProject("sepsis-early-warning")!;
  return <div id="research-manuscripts" className="research-manuscripts">
    <div className="research-folio-heading"><span className="chapter-kicker">Manuscript I · Cardiovascular research</span><h3>CardioLens AI</h3><p>{cardio.overview}</p></div>
    <article className="research-open-folio" aria-label="CardioLens scientific manuscript">
      <section className="research-leaf"><span className="leaf-kicker">Folio I · Research objective</span><h4>Research objective</h4><Flourish className="leaf-flourish"/><p className="research-dropcap">{research.objective}</p><h5>Experimental methodology</h5><p>{research.method}</p><h5>Data provenance</h5><p>{research.provenance}</p><span className="research-leaf-number">I</span></section>
      <section className="research-leaf"><span className="leaf-kicker">Folio II · Observed evaluation</span><h4>Model evaluation</h4><Flourish className="leaf-flourish"/>
        <ResearchMetrics metrics={cardio.metrics!}/>
        <p className="evaluation-sample"><strong>{research.evaluation.n}</strong> reserved holdout records · {research.evaluation.developmentRows} development records</p>
        <figure className="anatomical-plate"><img src="/assets/research/anatomical-folio.webp" alt="Illustration of an anatomical heart on parchment" width={610} height={268} loading="lazy" decoding="async"/><figcaption>Artistic anatomical study · not clinical evidence</figcaption></figure>
        <p className="research-caution">{cardio.disclaimer}</p><span className="research-leaf-number">II</span>
      </section>
    </article>
    <ResearchPipeline/>
    <EvaluationDiagrams/>
    <div className="research-directions">
      <section><span className="chapter-kicker">Completed application</span><h4>Implemented features</h4><ul>{research.capabilities.map(item=><li key={item}>{item}</li>)}</ul><a className="chapter-link" href={standalone ? "/projects/cardiolens-ai" : "#exhibit-cardiolens-ai"}>{standalone ? "Read the CardioLens case study" : "Return to Exhibit I"} <span aria-hidden="true">↗</span></a></section>
      <section><span className="chapter-kicker">Proposed investigations</span><h4>Future directions</h4><ul>{research.future.map(item=><li key={item}>{item}</li>)}</ul></section>
    </div>
    <article className="sepsis-manuscript">
      <div className="sepsis-art">
        <img src={sepsis.art} alt={sepsis.artAlt} width={600} height={650} loading="lazy" decoding="async"/>
        <span>Manuscript II · Healthcare AI</span>
      </div>
      <div className="sepsis-copy"><h3>Sepsis Early Warning</h3><p>{sepsis.overview}</p><p>Built in Python and Streamlit to explore scoring and retrieval in one interface.</p><ul>{["NEWS2","qSOFA","SIRS","Retrieval-augmented generation","Clinical information retrieval"].map(x=><li key={x}>{x}</li>)}</ul><p className="research-caution">{sepsis.disclaimer} No independent clinical validation.</p><a href={standalone ? "/projects/sepsis-early-warning" : "#exhibit-sepsis-early-warning"} className="research-paper-link">{standalone ? "Read the sepsis case study" : "View Exhibit II"} <span aria-hidden="true">↗</span></a></div>
    </article>
  </div>;
}
