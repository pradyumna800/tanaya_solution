import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectList } from "./ProjectList";
import { sampleProjects } from "./fixtures";

describe("ProjectList", () => {
  it("filters projects and shows an empty state", async () => {
    const user = userEvent.setup();
    render(<ProjectList projects={sampleProjects} />);
    await user.type(screen.getByLabelText("Filter projects"), "mobile");
    expect(screen.getByText("Mobile onboarding")).toBeInTheDocument();
    expect(screen.queryByText("Website refresh")).not.toBeInTheDocument();
    await user.type(screen.getByLabelText("Filter projects"), " missing");
    expect(screen.getByRole("status")).toHaveTextContent("No projects match");
  });

  it("validates and adds a local draft", async () => {
    const user = userEvent.setup();
    render(<ProjectList projects={sampleProjects} canAddDraft />);
    await user.click(screen.getByRole("button", { name: "Add draft" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a project name");
    await user.type(screen.getByLabelText("New project name"), "Release plan");
    await user.click(screen.getByRole("button", { name: "Add draft" }));
    expect(screen.getByText("Release plan")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Project draft added");
    await user.type(screen.getByLabelText("New project name"), "release plan");
    await user.click(screen.getByRole("button", { name: "Add draft" }));
    expect(screen.getByRole("alert")).toHaveTextContent("already exists");
  });

  it("omits the draft form when it is not part of the preview", () => {
    render(<ProjectList projects={sampleProjects} />);
    expect(screen.queryByRole("button", { name: "Add draft" })).not.toBeInTheDocument();
  });
});
