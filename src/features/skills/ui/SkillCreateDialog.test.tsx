import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { expect, it, vi } from "vitest";
import messages from "../../../../messages/ru.json";
import { createSkill, createSkillCategory } from "../api/skills.api";
import { SkillCreateDialog } from "./SkillCreateDialog";

vi.mock("../api/skills.api");

it.each(["click", "enter"])(
  "validates the skill name on %s and clears the error while typing",
  async (method) => {
    const user = userEvent.setup();
    render(
      <NextIntlClientProvider locale="ru" messages={messages} timeZone="UTC">
        <SkillCreateDialog categories={[]} skills={[]} onClose={vi.fn()} onCreated={vi.fn()} />
      </NextIntlClientProvider>,
    );
    const input = screen.getByRole("textbox", { name: "Название навыка" });
    expect(screen.queryByText("Введите название навыка")).not.toBeInTheDocument();
    if (method === "click") await user.click(screen.getByRole("button", { name: "Подтвердить" }));
    else await user.type(input, "   {Enter}");
    expect(input).toHaveFocus();
    expect(input).toHaveAccessibleDescription("Введите название навыка");
    expect(input).toBeInvalid();
    expect(screen.getByText("Выберите тип навыка")).toBeVisible();
    await user.type(input, "JavaScript");
    expect(input).toBeValid();
    expect(screen.queryByText("Введите название навыка")).not.toBeInTheDocument();
    expect(createSkill).not.toHaveBeenCalled();
    expect(createSkillCategory).not.toHaveBeenCalled();
  },
);
