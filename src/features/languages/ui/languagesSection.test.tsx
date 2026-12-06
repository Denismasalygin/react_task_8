import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import { LanguagesSection } from "./languagesSection";

const renderComponent = (isEditable = true) =>
  render(
    <ThemeProvider theme={createTheme()}>
      <LanguagesSection isEditable={isEditable} />
    </ThemeProvider>,
  );

describe("LanguagesSection", () => {
  it("renders initial languages", () => {
    renderComponent();

    expect(screen.getByText("Russian")).toBeInTheDocument();
    expect(screen.getByText("English")).toBeInTheDocument();
    expect(screen.getByText("German")).toBeInTheDocument();
  });

  it("does not show action buttons when the user is not authorized", () => {
    renderComponent(false);

    expect(screen.queryByRole("button", { name: "Add language" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove languages" })).not.toBeInTheDocument();
  });

  it("opens the add language dialog", () => {
    renderComponent();

    fireEvent.click(screen.getByRole("button", { name: "Add language" }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(within(screen.getByRole("dialog")).getByText("Add language")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Confirm" })).toBeDisabled();
  });

  it("adds a language through the dialog", async () => {
    renderComponent();

    fireEvent.click(screen.getByRole("button", { name: "Add language" }));

    const dialog = screen.getByRole("dialog");
    const selects = within(dialog).getAllByRole("combobox");

    fireEvent.mouseDown(selects[0]);
    fireEvent.click(await screen.findByRole("option", { name: "French" }));

    fireEvent.mouseDown(selects[1]);
    fireEvent.click(await screen.findByRole("option", { name: "B2" }));

    fireEvent.click(within(dialog).getByRole("button", { name: "Confirm" }));

    expect(await screen.findByText("French")).toBeInTheDocument();
  });

  it("enters deletion mode and deletes a selected language", () => {
    renderComponent();

    fireEvent.click(screen.getByRole("button", { name: "Remove languages" }));

    expect(screen.getByRole("button", { name: /Delete/ })).toBeDisabled();

    fireEvent.click(screen.getByText("Russian"));

    expect(screen.getByRole("button", { name: /Delete/ })).toBeEnabled();

    fireEvent.click(screen.getByRole("button", { name: /Delete/ }));

    expect(screen.queryByText("Russian")).not.toBeInTheDocument();
    expect(screen.getByText("English")).toBeInTheDocument();
  });
});
