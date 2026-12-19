import type { Project } from "@/features/projects/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <span className="status">{project.status}</span>
      <h3>{project.name}</h3>
      <label htmlFor={project.id}>Progress {project.progress}%</label>
      <progress id={project.id} value={project.progress} max={100} />
    </article>
  );
}
