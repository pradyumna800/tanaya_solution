import type { Project } from "@/features/projects/types";
import type { Role } from "./roles";
import { projectsForRole } from "./view-model";

export type OverviewProject = Project & {
  team: string;
  due: string;
  initials: string;
  color: string;
};
export type OverviewTask = { id: string; title: string; projectId: string; done: boolean };

const details: Record<string, Omit<OverviewProject, keyof Project>> = {
  p1: { team: "Design team", due: "24 Mar", initials: "DS", color: "violet" },
  p2: { team: "Product team", due: "02 Apr", initials: "PR", color: "blue" },
  p3: { team: "Operations", due: "18 Apr", initials: "OP", color: "amber" },
};

const tasks: OverviewTask[] = [
  { id: "t1", title: "Review homepage copy", projectId: "p1", done: false },
  { id: "t2", title: "Prepare design handoff", projectId: "p1", done: false },
  { id: "t3", title: "Review onboarding flow", projectId: "p2", done: false },
  { id: "t4", title: "Confirm launch checklist", projectId: "p2", done: false },
  { id: "t5", title: "Outline planning milestones", projectId: "p3", done: false },
  { id: "t6", title: "Collect project requirements", projectId: "p1", done: true },
];

export function getOverviewData(role: Role) {
  const projects: OverviewProject[] = projectsForRole(role).map((project) => ({
    ...project,
    ...details[project.id],
  }));
  return {
    projects,
    tasks: tasks.filter((task) => projects.some((project) => project.id === task.projectId)),
  };
}

export const chartData = {
  month: { labels: ["Week 1", "Week 2", "Week 3", "Week 4"], values: [12, 20, 17, 32] },
  quarter: { labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], values: [10, 18, 16, 26, 29, 38] },
};
