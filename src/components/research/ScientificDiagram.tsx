"use client";
import { useState } from "react";
import { research } from "@/data/research";
import { cardioEvaluation as evaluation } from "@/data/researchEvaluation";

export function ResearchPipeline() {
  const [active,setActive]=useState(0);
  return <section className="scientific-pipeline" aria-labelledby="pipeline-title">
    <span className="leaf-kicker">Fig. I · Experimental workflow</span>
    <h3 id="pipeline-title">Evaluation workflow</h3>
    <div className="research-pipeline-steps" aria-label="Research workflow stages">
      {research.pipeline.map((item,i)=><button key={item.title} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}><span>{["I","II","III","IV"][i]}</span><b>{item.title}</b><small>{item.label}</small></button>)}
    </div>
    <p className="pipeline-annotation" aria-live="polite"><strong>{research.pipeline[active].title}.</strong> {research.pipeline[active].detail}</p>
  </section>;
}

const chartMeta={
  roc:{title:"Receiver operating characteristic",x:"False-positive rate",y:"True-positive rate",note:"Discrimination across saved decision thresholds. Diagonal: chance-reference line."},
  pr:{title:"Precision–recall",x:"Recall",y:"Precision",note:"Precision and recall across saved thresholds for the no-disease class."},
  calibration:{title:"Probability calibration",x:"Mean predicted probability",y:"Observed proportion",note:"Five saved quantile-bin points. Diagonal: perfect-calibration reference; not clinical probability validation."},
} as const;
type ChartKey=keyof typeof chartMeta;

export function EvaluationDiagrams() {
  const [kind,setKind]=useState<ChartKey>("roc");
  const meta=chartMeta[kind],points=evaluation.curves[kind];
  const x=(v:number)=>66+v*356, y=(v:number)=>234-v*194;
  const path=points.map((p,i)=>`${i?"L":"M"}${x(p.x).toFixed(2)} ${y(p.y).toFixed(2)}`).join(" ");
  return <section className="evaluation-folio" aria-labelledby="evaluation-figure-title">
    <div className="evaluation-chart-pane">
      <span className="leaf-kicker">Fig. II · Saved evaluation artifact</span>
      <h3 id="evaluation-figure-title">Model performance</h3>
      <div className="chart-selectors" role="group" aria-label="Evaluation chart type">
        {(["roc","pr","calibration"] as const).map(k=><button type="button" key={k} aria-pressed={kind===k} onClick={()=>setKind(k)}>{k==="roc"?"ROC":k==="pr"?"Precision–recall":"Calibration"}</button>)}
      </div>
      <figure className="engraved-chart">
        <figcaption>{meta.title}</figcaption>
        <svg viewBox="0 0 460 290" role="img" aria-label={`${meta.title} chart of ${points.length} saved aggregate points. X axis: ${meta.x}; Y axis: ${meta.y}; positive class: no disease.`}>
          {[0,.25,.5,.75,1].map(v=><g key={v} className="chart-grid"><path d={`M${x(v)} 40V234 M66 ${y(v)}H422`}/><text x={x(v)} y="252" textAnchor="middle">{v.toFixed(2)}</text><text x="57" y={y(v)+4} textAnchor="end">{v.toFixed(2)}</text></g>)}
          <path className="chart-axes" d="M66 40V234H422"/>
          {kind!=="pr" && <path className="chart-reference" d="M66 234L422 40"/>}
          <path className="chart-curve" d={path}/>
          {points.map((p,i)=><circle className="chart-dot" key={i} cx={x(p.x)} cy={y(p.y)} r={kind==="calibration"?4:2}/>)}
          <text className="chart-axis-label" x="244" y="277" textAnchor="middle">{meta.x}</text>
          <text className="chart-axis-label" transform="translate(16 137) rotate(-90)" textAnchor="middle">{meta.y}</text>
        </svg>
        <p>{meta.note} Positive class: no disease. Held-out n = {evaluation.n}.</p>
      </figure>
      <details className="chart-data"><summary>Inspect numerical chart points</summary><div className="chart-data-scroll"><table><caption>Saved {meta.title.toLowerCase()} points (rounded for display)</caption><thead><tr><th scope="col">{meta.x}</th><th scope="col">{meta.y}</th></tr></thead><tbody>{points.map((p,i)=><tr key={i}><td>{p.x.toFixed(4)}</td><td>{p.y.toFixed(4)}</td></tr>)}</tbody></table></div></details>
    </div>
    <div className="evaluation-matrix-pane">
      <span className="leaf-kicker">Fig. III · Classification results</span>
      <h3>Confusion matrix</h3>
      <p>Saved class order: disease present, no disease. Rows actual; columns predicted.</p>
      <table className="confusion-matrix">
        <caption>Held-out counts · {evaluation.n} records</caption>
        <thead><tr><th scope="col">Actual ↓<br/>Predicted →</th><th scope="col">Disease present</th><th scope="col">No disease</th></tr></thead>
        <tbody>{evaluation.confusion_matrix.map((row,i)=><tr key={i}><th scope="row">{i===0?"Disease present":"No disease"}</th>{row.map((v,j)=><td key={j} className={i===j?"matrix-correct":"matrix-error"}>{v}</td>)}</tr>)}</tbody>
      </table>
      <div className="evaluation-facts"><div><b>{evaluation.brier.toFixed(4)}</b><span>Brier score</span></div><div><b>{evaluation.ece.toFixed(4)}</b><span>Expected calibration error</span></div></div>
      <p className="research-caution">Eight disease-present records were classified as no disease. These counts illustrate limitations of this research model, not clinical validation.</p>
      <p className="artifact-note">Artifact version <code>{evaluation.version}</code><br/>Saved training date: 17 November 2026.</p>
    </div>
  </section>;
}
