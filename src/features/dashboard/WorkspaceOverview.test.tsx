import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { WorkspaceOverview } from "./WorkspaceOverview";
import { getOverviewData } from "./overview-data";

describe("Workspace overview", () => {
  it("shows portfolio metrics and filters projects", async () => {
    const user = userEvent.setup();
    render(<WorkspaceOverview role="manager" initialData={getOverviewData("manager")} />);
    expect(screen.getByRole("heading", { name: "Project overview" })).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    await user.type(screen.getByRole("textbox", { name: "Search projects" }), "mobile");
    expect(screen.getByRole("button", { name: /Mobile onboarding/ })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Website refresh/ })).not.toBeInTheDocument();
    await user.type(screen.getByRole("textbox", { name: "Search projects" }), " missing");
    expect(screen.getByRole("status")).toHaveTextContent("No projects match");
  });

  it("updates task completion and activity", async () => {
    const user = userEvent.setup();
    render(<WorkspaceOverview role="member" initialData={getOverviewData("member")} />);
    await user.click(screen.getByRole("checkbox", { name: /Review homepage copy/ }));
    expect(screen.getByRole("checkbox", { name: /Review homepage copy/ })).toBeChecked();
    expect(screen.getByText("Completed: Review homepage copy")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "New project" })).not.toBeInTheDocument();
  });

  it("changes the delivery trend period", async () => {
    const user = userEvent.setup();
    render(<WorkspaceOverview role="owner" initialData={getOverviewData("owner")} />);
    await user.selectOptions(screen.getByLabelText("Trend period"), "quarter");
    expect(screen.getByRole("img", { name: /Jan 10/ })).toBeInTheDocument();
  });
});
