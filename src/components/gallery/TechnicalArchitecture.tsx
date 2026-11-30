import type { Project } from "@/data/projects";

export function TechnicalArchitecture({ project }: { project: Project }) {
  return <div className="technical-architecture">
    <p className="diagram-overline">System overview <span aria-hidden="true">·</span> Conceptual architecture</p>
    <ol className="architecture-flow" aria-label={`${project.name} architecture`}>
      {project.architecture.map((node, index) => <li key={node.label}>
        <span className="architecture-step">0{index + 1}</span>
        <strong>{node.label}</strong>
        <span>{node.detail}</span>
      </li>)}
    </ol>
    {project.slug === "coding-contest-system" && <div className="schema-note">
      <h4>Relational entities</h4>
      <div className="schema-entities">{["User", "Contest", "Problem", "Contest_Problem", "Participation", "Submission", "Admin"].map(name => <code key={name}>{name}</code>)}</div>
      <p>Contest_Problem connects contests and their problems; Participation represents entrants, and Submission records submitted solutions.</p>
    </div>}
  </div>;
}
