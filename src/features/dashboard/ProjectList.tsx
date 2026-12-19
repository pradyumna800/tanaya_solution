"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { TextField } from "@/components/ui/TextField";
import type { Project } from "@/features/projects/types";
import { ProjectDraftForm } from "@/features/projects/ProjectDraftForm";

export function ProjectList({ projects, canAddDraft = false }: { projects: Project[]; canAddDraft?: boolean }) {
  const [query, setQuery] = useState("");
  const [drafts, setDrafts] = useState<Project[]>([]);
  const allProjects = [...projects, ...drafts];
  const visible = allProjects.filter((project) =>
    project.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  return (
    <>
      {canAddDraft && <ProjectDraftForm
        existingNames={allProjects.map((project) => project.name)}
        onAdd={(name) => {
          setDrafts((current) => [...current, {
            id: `draft-${current.length + 1}`, name, status: "Planning", progress: 0,
          }]);
          setQuery("");
        }}
      />}
      <TextField id="project-search" label="Filter projects" value={query} onChange={setQuery} />
      {visible.length ? (
        <div className="grid">
          {visible.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      ) : <p role="status">No projects match your filter.</p>}
    </>
  );
}
