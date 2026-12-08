import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ProfileEditForm } from "./profileEditForm";

describe("ProfileEditForm", () => {
  it("renders profile information and default field values", () => {
    render(<ProfileEditForm isEditable={true} />);

    expect(screen.getByText("Konstantin Melnikov")).toBeInTheDocument();
    expect(screen.getByText("konstantin.melnikov@example.com")).toBeInTheDocument();

    expect(screen.getByRole("textbox", { name: "First name" })).toHaveValue("Konstantin");
    expect(screen.getByRole("textbox", { name: "Last name" })).toHaveValue("Melnikov");
  });

  it("renders read-only fields when editing is disabled", () => {
    render(<ProfileEditForm isEditable={false} />);

    expect(screen.queryByRole("button", { name: "Update" })).not.toBeInTheDocument();

    expect(screen.getByRole("textbox", { name: "First name" })).toHaveAttribute("readonly");
    expect(screen.getByRole("textbox", { name: "Last name" })).toHaveAttribute("readonly");
    expect(screen.getByRole("textbox", { name: "Department" })).toHaveAttribute("readonly");
    expect(screen.getByRole("textbox", { name: "Position" })).toHaveAttribute("readonly");

    expect(screen.getByRole("button", { name: /Upload avatar image/ })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  it("allows editing department and position", async () => {
    const user = userEvent.setup();

    render(<ProfileEditForm isEditable={true} />);

    const department = screen.getByRole("combobox", { name: "Department" });
    const position = screen.getByRole("combobox", { name: "Position" });

    await user.click(department);
    await user.click(screen.getByRole("option", { name: "Design" }));

    await user.click(position);
    await user.click(screen.getByRole("option", { name: "UI/UX Designer" }));

    expect(department).toHaveTextContent("Design");
    expect(position).toHaveTextContent("UI/UX Designer");
  });

  it("submits updated profile data", async () => {
    const user = userEvent.setup();
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    render(<ProfileEditForm isEditable={true} />);

    await user.clear(screen.getByRole("textbox", { name: "First name" }));
    await user.type(screen.getByRole("textbox", { name: "First name" }), "Alex");

    await user.click(screen.getByRole("button", { name: "Update" }));

    expect(consoleSpy).toHaveBeenCalledWith({
      firstName: "Alex",
      lastName: "Melnikov",
      department: "Engineering",
      position: "Frontend Developer",
      avatar: null,
    });

    consoleSpy.mockRestore();
  });
});
