import { act, renderHook, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { getProjects } from "../api/cv-projects.api";
import type { CvProject, CvProjectSortField } from "./cv-projects.type";
import { useCvProjects } from "./useCvProjects";

vi.mock("next-intl", () => ({ useLocale: () => "en" }));
vi.mock("../api/cv-projects.api");

it("cycles through ascending, descending and original order for every column", async () => {
  const fixtures = [
    { id: "b", name: "Beta", domain: "Retail", startDate: "2023-01-01", endDate: null },
    {
      id: "a",
      name: "Alpha",
      domain: "Technology",
      startDate: "2022-01-01",
      endDate: "2023-06-01",
    },
    { id: "c", name: "Gamma", domain: "Finance", startDate: "2024-01-01", endDate: "2024-06-01" },
  ];
  vi.mocked(getProjects).mockResolvedValue(
    fixtures.map(({ id, name, domain, startDate, endDate }) => ({
      id,
      name,
      domain,
      internal_name: name,
      description: "",
      start_date: startDate,
      end_date: endDate,
      environment: [],
    })),
  );
  const projects: CvProject[] = fixtures.map(({ id, startDate, endDate }) => ({
    id,
    projectId: id,
    startDate,
    endDate,
    responsibilities: [],
  }));

  const { result } = renderHook(() => useCvProjects("cv", projects, vi.fn()));
  await waitFor(() => expect(result.current.state.isLoading).toBe(false));
  const order = () => result.current.data.projects.map(({ id }) => id);
  const original = ["b", "a", "c"];
  expect(result.current.state.sort).toBeNull();
  expect(order()).toEqual(original);

  const expected: Record<CvProjectSortField, string[]> = {
    projectName: ["a", "b", "c"],
    domain: ["c", "b", "a"],
    startDate: ["a", "b", "c"],
    endDate: ["a", "c", "b"],
  };
  for (const [field, ids] of Object.entries(expected)) {
    const sortField = field as CvProjectSortField;
    act(() => result.current.handlers.handleSort(sortField));
    expect(order()).toEqual(ids);
    act(() => result.current.handlers.handleSort(sortField));
    expect(order()).toEqual([...ids].reverse());
    act(() => result.current.handlers.handleSort(sortField));
    expect(result.current.state.sort).toBeNull();
    expect(order()).toEqual(original);
  }

  act(() => result.current.handlers.handleSort("projectName"));
  act(() => result.current.handlers.handleSort("domain"));
  expect(result.current.state.sort).toEqual({ field: "domain", direction: "asc" });
  expect(order()).toEqual(expected.domain);
});
