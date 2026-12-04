import { beforeEach, describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import styles from "../LanguageSwitcher.module.scss";
import { Locale } from "@/i18n/locale.enum";
import { renderLanguageSwitcher } from "@/features/language-switcher/ui/test/utils/renderLanguageSwitcher";
import { handleToggle } from "@/features/language-switcher/ui/test/constant";

describe("LanguageSwitcher", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("displays the Russian language", () => {
    renderLanguageSwitcher(Locale.Ru);

    expect(screen.getByRole("button", { name: "Язык: Русский" })).toBeInTheDocument();

    expect(screen.getByText("RU")).toBeInTheDocument();
    expect(screen.getByText("Русский")).toBeInTheDocument();
  });

  it("displays the English language", () => {
    renderLanguageSwitcher(Locale.En);

    expect(screen.getByRole("button", { name: "Language: English" })).toBeInTheDocument();

    expect(screen.getByText("EN")).toBeInTheDocument();
    expect(screen.getByText("English")).toBeInTheDocument();
  });

  it("calls handleToggle when the button is clicked", async () => {
    const user = userEvent.setup();

    renderLanguageSwitcher(Locale.Ru);

    const button = screen.getByRole("button", {
      name: "Язык: Русский",
    });

    await user.click(button);

    expect(handleToggle).toHaveBeenCalledTimes(1);
  });

  it("hides the language label when collapsed", () => {
    renderLanguageSwitcher(Locale.Ru, true);

    const label = screen.getByText("Русский");

    expect(label).toHaveClass(styles.labelHidden);
  });
});
