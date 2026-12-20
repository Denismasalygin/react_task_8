import { describe, expect, it, vi } from "vitest";
import { render, screen, within, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { SkillsSection } from "./skillsSection";

import { NextIntlClientProvider } from "next-intl";
import messages from "../../../../messages/en.json";
import { setupSkillApi } from "../model/testSkills";

vi.mock("../api/skills.api");
setupSkillApi();

async function setup(isEditable = true) {
  render(
    <NextIntlClientProvider locale="en" messages={messages}>
      <SkillsSection userId="user" isEditable={isEditable} />
    </NextIntlClientProvider>,
  );

  await screen.findByText("JavaScript");
}

describe("SkillsSection", () => {
  it("renders skill groups and their skills", async () => {
    await setup(true);

    expect(screen.getByText("Programming languages")).toBeInTheDocument();
    expect(screen.getByText("Frontend")).toBeInTheDocument();

    expect(screen.getByText("JavaScript")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("hides editing actions and disables skills for read-only users", async () => {
    await setup(false);

    expect(screen.queryByRole("button", { name: "Add skill" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove skills" })).not.toBeInTheDocument();

    expect(screen.getByRole("button", { name: /JavaScript/ })).toBeDisabled();
  });

  it("adds an available skill through the modal", async () => {
    const user = userEvent.setup();

    await setup(true);

    await user.click(screen.getByRole("button", { name: "Add skill" }));

    const dialog = screen.getByRole("dialog");

    expect(within(dialog).getByText("Add skill")).toBeInTheDocument();

    const selects = within(dialog).getAllByRole("combobox");

    await user.click(selects[0]);

    const skillOptions = await screen.findAllByRole("option");
    const availableSkillOption = skillOptions.find((option) => Boolean(option.textContent?.trim()));

    expect(availableSkillOption).toBeDefined();

    const skillName = availableSkillOption!.textContent!.trim();

    await user.click(availableSkillOption!);

    await user.click(selects[1]);
    await user.click(screen.getByRole("option", { name: "Expert" }));

    await user.click(within(dialog).getByRole("button", { name: "Confirm" }));

    await waitFor(() => expect(dialog).not.toBeInTheDocument());

    expect(await screen.findByText(skillName)).toBeInTheDocument();
  });

  it("updates the mastery level of a skill", async () => {
    const user = userEvent.setup();

    await setup(true);

    await user.click(screen.getByRole("button", { name: /JavaScript/ }));

    const dialog = screen.getByRole("dialog");
    const selects = within(dialog).getAllByRole("combobox");

    expect(within(dialog).getByText("Update skill")).toBeInTheDocument();
    expect(selects[0]).toHaveAttribute("aria-disabled", "true");

    await user.click(selects[1]);
    await user.click(screen.getByRole("option", { name: "Competent" }));

    await user.click(within(dialog).getByRole("button", { name: "Confirm" }));

    expect(await screen.findByLabelText("JavaScript: Competent")).toBeInTheDocument();
  });

  it("removes a selected skill", async () => {
    const user = userEvent.setup();

    await setup(true);

    await user.click(screen.getByRole("button", { name: "Remove skills" }));

    const removeButton = screen.getByRole("button", { name: /Remove/ });

    expect(removeButton).toBeDisabled();

    await user.click(screen.getByRole("button", { name: /JavaScript/ }));

    expect(removeButton).toBeEnabled();

    await user.click(removeButton);

    await waitFor(() => expect(screen.queryByText("JavaScript")).not.toBeInTheDocument());
  });
});
