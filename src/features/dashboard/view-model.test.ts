import { projectsForRole, roleViews } from "./view-model";
import { roles, type Role } from "./roles";
import { validateProjectName } from "../projects/draft";

describe("workspace previews", () => {
  it("provides project data for each role", () => {
    (Object.keys(roles) as Role[]).forEach((role) => {
      expect(projectsForRole(role)).toHaveLength(roleViews[role].projectIds.length);
    });
    expect(projectsForRole("member")).toHaveLength(1);
  });
  it("validates project names", () => {
    expect(validateProjectName("   ", [])).toBeTruthy();
    expect(validateProjectName("x".repeat(81), [])).toBeTruthy();
    expect(validateProjectName("  Demo ", ["demo"])).toBeTruthy();
    expect(validateProjectName("New project", [])).toBeNull();
  });
});
