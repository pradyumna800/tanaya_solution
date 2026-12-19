import { WorkspaceOverview } from "./WorkspaceOverview";
import { getOverviewData } from "./overview-data";
import type { Role } from "./roles";

export function Dashboard({ role }: { role: Role }) {
  return <WorkspaceOverview key={role} role={role} initialData={getOverviewData(role)} />;
}
