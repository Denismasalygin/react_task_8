import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { createSkill, createSkillCategory } from "../api/skills.api";
import { CREATE_NEW, useSkillCreation } from "./useSkillCreation";
vi.mock("../api/skills.api");
it("reuses the created type and category when the final request fails", async () => {
  const done = vi.fn();
  const type = {
    id: "parent",
    name: "Engineering",
    order: 0,
    parent_id: null,
    children: [],
    _count: { skills: 0 },
  };
  vi.mocked(createSkillCategory)
    .mockResolvedValueOnce(type)
    .mockResolvedValueOnce({ ...type, id: "child", name: "Web", parent_id: type.id });
  vi.mocked(createSkill)
    .mockRejectedValueOnce(new Error("network"))
    .mockResolvedValueOnce({
      id: "skill",
      category_id: "child",
      name: "CSS",
      category: { id: "child", name: "Web", parent_id: type.id },
    });
  const { result } = renderHook(() => useSkillCreation(done));
  act(() =>
    result.current.change({
      selectedTypeId: CREATE_NEW,
      selectedCategoryId: CREATE_NEW,
      skillName: " CSS ",
      newTypeName: "Engineering",
      newCategoryName: "Web",
    }),
  );
  await act(result.current.handleCreateSkill);
  expect(result.current.failed).toBe(true);
  expect(done).not.toHaveBeenCalled();
  await act(result.current.handleCreateSkill);
  expect(createSkillCategory).toHaveBeenCalledTimes(2);
  expect(createSkill).toHaveBeenLastCalledWith({ name: "CSS", category_id: "child" });
  expect(done).toHaveBeenCalledOnce();
});
