import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { createSkill, createSkillCategory } from "../api/skills.api";
import { activeCategories } from "./categories";
import { CREATE_NEW, useSkillCreation } from "./useSkillCreation";
vi.mock("../api/skills.api");

const root = {
  id: "1",
  name: "Frontend",
  parent_id: null,
  order: 0,
  children: [],
  _count: { skills: 0 },
};
const child = { ...root, id: "2", name: "Frameworks", parent_id: root.id };
const categories = [
  root,
  child,
  { ...child, id: "3", name: "Unused" },
  { ...root, id: "4", name: "Legacy" },
];

it("keeps used parents and hides empty branches immediately after deletion", () => {
  const react = { id: "a", name: "React", categoryId: child.id };
  const js = { id: "b", name: "JS", categoryId: root.id };
  expect(activeCategories(categories, [react])).toEqual([root, child]);
  expect(activeCategories(categories, [js])).toEqual([root]);
  expect(activeCategories(categories, [])).toEqual([]);
});

it("reuses hidden empty categories under the same parent without creating duplicates", async () => {
  const done = vi.fn();
  const { result } = renderHook(() => useSkillCreation(done, categories));
  act(() =>
    result.current.change({
      skillName: "React",
      selectedTypeId: CREATE_NEW,
      selectedCategoryId: CREATE_NEW,
      newTypeName: root.name,
      newCategoryName: child.name,
    }),
  );
  await act(result.current.handleCreateSkill);
  expect(createSkillCategory).not.toHaveBeenCalled();
  expect(createSkill).toHaveBeenCalledWith({ name: "React", category_id: child.id });
  expect(done).toHaveBeenCalledOnce();
});
