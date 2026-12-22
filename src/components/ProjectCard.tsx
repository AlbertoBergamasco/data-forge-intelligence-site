import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-category">{project.category}</span>
        <span className="project-status">{project.status}</span>
      </div>
      <div className="project-visual" aria-hidden="true">
        <span className="visual-node node-one" />
        <span className="visual-node node-two" />
        <span className="visual-node node-three" />
        <span className="visual-line line-one" />
        <span className="visual-line line-two" />
        <span className="visual-grid" />
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tag-list">
        {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
      </div>
      <span className="project-note">Estudo de caso em preparação</span>
    </article>
  );
}
