import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SkillMastery } from "@/entities/skill/skills.type";
import { INITIAL_GROUPS_MOCK } from "./skills.mock";
import { useSkillsSection } from "./useSkillsSection";

import { NextIntlClientProvider } from "next-intl";
import messages from "../../../../messages/en.json";
import { setupSkillApi } from "./testSkills";
import { useProfileSkillActions } from "./useProfileSkillActions";

vi.mock("../api/skills.api");
setupSkillApi();

async function setup(editable: boolean) {
  const { result } = renderHook(
    () => {
      const data = useSkillsSection("user");
      const actions = useProfileSkillActions("user", editable, data);

      return { data, ...actions };
    },
    {
      wrapper: ({ children }) => (
        <NextIntlClientProvider locale="en" messages={messages}>
          {children}
        </NextIntlClientProvider>
      ),
    },
  );

  await waitFor(() => expect(result.current.data.groups).toHaveLength(2));

  return { result };
}

describe("useSkillsSection", () => {
  it("initializes with groups and available skills", async () => {
    const { result } = await setup(true);

    expect(result.current.data.groups).toEqual(INITIAL_GROUPS_MOCK);

    const availableSkills = result.current.data.catalog.filter(
      (item) =>
        !result.current.data.groups.some((group) =>
          group.skills.some((skill) => skill.name === item.name),
        ),
    );

    expect(availableSkills.length).toBeGreaterThan(0);

    expect(
      availableSkills.every(
        (item) =>
          !result.current.data.groups.some((group) =>
            group.skills.some((skill) => skill.name === item.name),
          ),
      ),
    ).toBe(true);
  });

  it("opens the add modal and resets selected values", async () => {
    const { result } = await setup(true);

    act(() => {
      result.current.form.handlers.handleEdit(result.current.data.groups[0].skills[0]);
    });

    act(() => {
      result.current.form.handlers.handleAdd();
    });

    expect(result.current.form.modalMode).toBe("add");
    expect(result.current.form.selectedSkillId).toBe("");
    expect(result.current.form.selectedMastery).toBe("");
    expect(result.current.form.editingSkill).toBeUndefined();
  });

  it("adds a skill to the corresponding group", async () => {
    const { result } = await setup(true);

    const availableSkill = result.current.data.catalog.find(
      (item) =>
        !result.current.data.groups.some((group) =>
          group.skills.some((skill) => skill.name === item.name),
        ),
    );

    expect(availableSkill).toBeDefined();

    act(() => {
      result.current.form.handlers.handleAdd();
      result.current.form.handlers.setSelectedSkillId(availableSkill!.name);
      result.current.form.handlers.setSelectedMastery(SkillMastery.Expert);
    });

    expect(result.current.form.canConfirm).toBe(true);

    await act(async () => {
      await result.current.onConfirm();
    });

    const skillGroup = result.current.data.groups.find(
      (group) => group.id === availableSkill!.categoryId,
    );

    expect(skillGroup?.skills).toContainEqual(
      expect.objectContaining({
        name: availableSkill!.name,
        mastery: SkillMastery.Expert,
      }),
    );

    expect(result.current.form.modalMode).toBeNull();
  });

  it("updates the mastery level of an existing skill", async () => {
    const { result } = await setup(true);
    const skill = result.current.data.groups[0].skills[0];

    act(() => {
      result.current.form.handlers.handleEdit(skill);
    });

    expect(result.current.form.modalMode).toBe("update");
    expect(result.current.form.canConfirm).toBe(false);

    act(() => {
      result.current.form.handlers.setSelectedMastery(SkillMastery.Competent);
    });

    expect(result.current.form.canConfirm).toBe(true);

    await act(async () => {
      await result.current.onConfirm();
    });

    const updatedSkill = result.current.data.groups[0].skills.find((item) => item.id === skill.id);

    expect(updatedSkill?.mastery).toBe(SkillMastery.Competent);
    expect(result.current.form.modalMode).toBeNull();
  });

  it("deletes selected skills", async () => {
    const { result } = await setup(true);

    act(() => {
      result.current.removal.handleStartRemoving();
    });

    act(() => {
      result.current.removal.handleToggleRemoval("1");
      result.current.removal.handleToggleRemoval("3");
    });

    expect(result.current.removal.selectedForRemoval).toEqual(["1", "3"]);

    await act(async () => {
      await result.current.removal.handleDelete();
    });

    const remainingSkills = result.current.data.groups.flatMap((group) => group.skills);

    expect(remainingSkills.some((skill) => skill.id === "1")).toBe(false);
    expect(remainingSkills.some((skill) => skill.id === "3")).toBe(false);
    expect(result.current.removal.isRemoving).toBe(false);
    expect(result.current.removal.selectedForRemoval).toEqual([]);
  });

  it("cancels the removal mode without deleting skills", async () => {
    const { result } = await setup(true);

    act(() => {
      result.current.removal.handleStartRemoving();
    });

    act(() => {
      result.current.removal.handleToggleRemoval("1");
      result.current.removal.handleCancelRemoving();
    });

    expect(result.current.data.groups).toEqual(INITIAL_GROUPS_MOCK);
    expect(result.current.removal.isRemoving).toBe(false);
    expect(result.current.removal.selectedForRemoval).toEqual([]);
  });

  it("does not open the edit modal when the user cannot edit", async () => {
    const { result } = await setup(false);
    const skill = result.current.data.groups[0].skills[0];

    act(() => {
      result.current.form.handlers.handleEdit(skill);
    });

    expect(result.current.form.modalMode).toBeNull();
    expect(result.current.form.editingSkill).toBeUndefined();
  });
});
