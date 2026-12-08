import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SkillMastery } from "./skills.types";
import { INITIAL_GROUPS_MOCK } from "./skills.mock";
import { useSkillsSection } from "./useSkillsSection";

describe("useSkillsSection", () => {
  it("initializes with groups and available skills", () => {
    const { result } = renderHook(() => useSkillsSection(true));

    expect(result.current.groups).toEqual(INITIAL_GROUPS_MOCK);
    expect(result.current.availableSkills.map((skill) => skill.name)).toEqual([
      "Python",
      "Next.js",
    ]);
  });

  it("opens the add modal and resets selected values", () => {
    const { result } = renderHook(() => useSkillsSection(true));

    act(() => {
      result.current.handleEdit(result.current.groups[0].skills[0]);
    });

    act(() => {
      result.current.handleAdd();
    });

    expect(result.current.modalMode).toBe("add");
    expect(result.current.selectedSkillId).toBe("");
    expect(result.current.selectedMastery).toBe("");
    expect(result.current.editingSkill).toBeUndefined();
  });

  it("adds a skill to the corresponding group", () => {
    const { result } = renderHook(() => useSkillsSection(true));

    act(() => {
      result.current.handleAdd();
      result.current.setSelectedSkillId("Python");
      result.current.setSelectedMastery(SkillMastery.Expert);
    });

    expect(result.current.canConfirm).toBe(true);

    act(() => {
      result.current.handleConfirm();
    });

    const programmingGroup = result.current.groups.find((group) => group.id === "programming");

    expect(programmingGroup?.skills).toContainEqual(
      expect.objectContaining({
        name: "Python",
        mastery: SkillMastery.Expert,
      }),
    );
    expect(result.current.modalMode).toBeNull();
  });

  it("updates the mastery level of an existing skill", () => {
    const { result } = renderHook(() => useSkillsSection(true));
    const skill = result.current.groups[0].skills[0];

    act(() => {
      result.current.handleEdit(skill);
    });

    expect(result.current.modalMode).toBe("update");
    expect(result.current.canConfirm).toBe(false);

    act(() => {
      result.current.setSelectedMastery(SkillMastery.Competent);
    });

    expect(result.current.canConfirm).toBe(true);

    act(() => {
      result.current.handleConfirm();
    });

    const updatedSkill = result.current.groups[0].skills.find((item) => item.id === skill.id);

    expect(updatedSkill?.mastery).toBe(SkillMastery.Competent);
    expect(result.current.modalMode).toBeNull();
  });

  it("deletes selected skills", () => {
    const { result } = renderHook(() => useSkillsSection(true));

    act(() => {
      result.current.handleStartRemoving();
      result.current.handleToggleRemoval("1");
      result.current.handleToggleRemoval("3");
    });

    expect(result.current.selectedForRemoval).toEqual(["1", "3"]);

    act(() => {
      result.current.handleDelete();
    });

    const remainingSkills = result.current.groups.flatMap((group) => group.skills);

    expect(remainingSkills.some((skill) => skill.id === "1")).toBe(false);
    expect(remainingSkills.some((skill) => skill.id === "3")).toBe(false);
    expect(result.current.isRemoving).toBe(false);
    expect(result.current.selectedForRemoval).toEqual([]);
  });

  it("cancels the removal mode without deleting skills", () => {
    const { result } = renderHook(() => useSkillsSection(true));

    act(() => {
      result.current.handleStartRemoving();
      result.current.handleToggleRemoval("1");
      result.current.handleCancelRemoving();
    });

    expect(result.current.groups).toEqual(INITIAL_GROUPS_MOCK);
    expect(result.current.isRemoving).toBe(false);
    expect(result.current.selectedForRemoval).toEqual([]);
  });

  it("does not open the edit modal when the user cannot edit", () => {
    const { result } = renderHook(() => useSkillsSection(false));
    const skill = result.current.groups[0].skills[0];

    act(() => {
      result.current.handleEdit(skill);
    });

    expect(result.current.modalMode).toBeNull();
    expect(result.current.editingSkill).toBeUndefined();
  });
});
