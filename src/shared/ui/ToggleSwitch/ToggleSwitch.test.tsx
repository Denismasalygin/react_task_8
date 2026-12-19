import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ToggleSwitch from "./ToggleSwitch";

describe("ToggleSwitch", () => {
  it("renders the label", () => {
    render(<ToggleSwitch label="Тёмная тема" checked={false} onChange={vi.fn()} />);

    expect(screen.getByRole("switch", { name: "Тёмная тема" })).toBeInTheDocument();
  });

  it("displays the checked state", () => {
    render(<ToggleSwitch label="Тёмная тема" checked={true} onChange={vi.fn()} />);

    const toggle = screen.getByRole("switch", {
      name: "Тёмная тема",
    });

    expect(toggle).toBeChecked();
  });

  it("calls onChange with true when switched on", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<ToggleSwitch label="Тёмная тема" checked={false} onChange={onChange} />);

    const toggle = screen.getByRole("switch", {
      name: "Тёмная тема",
    });

    await user.click(toggle);

    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("disables the switch when disabled", () => {
    const onChange = vi.fn();

    render(
      <ToggleSwitch label="Тёмная тема" checked={false} onChange={onChange} disabled={true} />,
    );

    const toggle = screen.getByRole("switch", {
      name: "Тёмная тема",
    });

    expect(toggle).toBeDisabled();
    expect(onChange).not.toHaveBeenCalled();
  });
});
