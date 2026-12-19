export const roles = {
  admin: {
    title: "Platform administrator",
    heading: "Platform overview",
    description: "Review workspace activity across organizations.",
    section: "Workspace projects",
  },
  owner: {
    title: "Organization owner",
    heading: "Organization overview",
    description: "Review projects and delivery across your organization.",
    section: "Organization projects",
  },
  manager: {
    title: "Project manager",
    heading: "Project overview",
    description: "Track project progress and delivery risks.",
    section: "Delivery portfolio",
  },
  member: {
    title: "Team member",
    heading: "My work",
    description: "Review the projects in your workspace.",
    section: "My projects",
  },
} as const;

export type Role = keyof typeof roles;

export function isRole(value: string): value is Role {
  return Object.prototype.hasOwnProperty.call(roles, value);
}
