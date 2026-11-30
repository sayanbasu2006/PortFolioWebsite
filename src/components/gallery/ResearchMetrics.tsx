import type { Project } from "@/data/projects";

export function ResearchMetrics({ metrics }: { metrics: NonNullable<Project["metrics"]> }) {
  return <div className="research-metrics" aria-label="Held-out model evaluation">
    {metrics.map(metric => <div className="research-metric" key={metric.label}>
      <span className="metric-name">{metric.label}</span>
      <strong>{metric.value}</strong>
      <span className="metric-register" aria-hidden="true"><i style={{width: `${metric.fraction * 100}%`}}/></span>
      <span className="metric-note">{metric.note}</span>
    </div>)}
  </div>;
}
