import { describe, expect, it } from "vitest";
import { render, screen, within, waitForElementToBeRemoved } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { SkillsSection } from "./skillsSection";

describe("SkillsSection", () => {
  it("renders skill groups and their skills", () => {
    render(<SkillsSection isEditable={true} />);

    expect(screen.getByText("Programming languages")).toBeInTheDocument();
    expect(screen.getByText("Frontend")).toBeInTheDocument();

    expect(screen.getByText("JavaScript")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("hides editing actions and disables skills for read-only users", () => {
    render(<SkillsSection isEditable={false} />);

    expect(screen.queryByRole("button", { name: "Add skill" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove skills" })).not.toBeInTheDocument();

    expect(screen.getByRole("button", { name: /JavaScript/ })).toBeDisabled();
  });

  it("adds a skill through the modal", async () => {
    const user = userEvent.setup();

    render(<SkillsSection isEditable={true} />);

    await user.click(screen.getByRole("button", { name: "Add skill" }));

    const dialog = screen.getByRole("dialog");

    expect(within(dialog).getByText("Add skill")).toBeInTheDocument();

    const selects = within(dialog).getAllByRole("combobox");

    await user.click(selects[0]);
    await user.click(screen.getByRole("option", { name: "Python" }));

    await user.click(selects[1]);
    await user.click(screen.getByRole("option", { name: "Expert" }));

    await user.click(within(dialog).getByRole("button", { name: "Confirm" }));

    await waitForElementToBeRemoved(dialog);

    expect(screen.getByText("Python")).toBeInTheDocument();
  });

  it("updates the mastery level of a skill", async () => {
    const user = userEvent.setup();

    render(<SkillsSection isEditable={true} />);

    await user.click(screen.getByRole("button", { name: /JavaScript/ }));

    const dialog = screen.getByRole("dialog");
    const selects = within(dialog).getAllByRole("combobox");

    expect(within(dialog).getByText("Update skill")).toBeInTheDocument();
    expect(selects[0]).toHaveAttribute("aria-disabled", "true");

    await user.click(selects[1]);
    await user.click(screen.getByRole("option", { name: "Competent" }));

    await user.click(within(dialog).getByRole("button", { name: "Update" }));

    expect(screen.getByLabelText("JavaScript: Competent")).toBeInTheDocument();
  });

  it("removes a selected skill", async () => {
    const user = userEvent.setup();

    render(<SkillsSection isEditable={true} />);

    await user.click(screen.getByRole("button", { name: "Remove skills" }));

    const removeButton = screen.getByRole("button", { name: /Remove/ });

    expect(removeButton).toBeDisabled();

    await user.click(screen.getByRole("button", { name: /JavaScript/ }));

    expect(removeButton).toBeEnabled();

    await user.click(removeButton);

    expect(screen.queryByText("JavaScript")).not.toBeInTheDocument();
  });
});
