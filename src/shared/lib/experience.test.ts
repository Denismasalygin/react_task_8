import { expect, it } from "vitest";
import { professionalSkills } from "../../../shared/experience";
const group = {
  id: "lang",
  title: "Programming languages",
  skills: [{ name: "JavaScript" }, { name: "TypeScript" }],
};
const today = new Date("2026-03-01T12:00:00Z");
function project(
  startDate: string,
  endDate: string | null,
  name = "JavaScript",
  category_id = "lang",
) {
  return {
    startDate,
    endDate,
    project: {
      start_date: startDate,
      end_date: endDate,
      environment: [{ id: name, name, category_id }],
    },
  };
}
it("counts overlapping periods once per CV skill group and skips gaps and unrelated tags", () => {
  const items = [
    project("2021-01-01", "2023-01-01", "TypeScript"),
    project("2020-01-01", "2022-01-01"),
    project("2024-01-01", "2025-01-01"),
    project("2022-01-01", null, "Python"),
    project("2020-01-01", null, "JavaScript", "other"),
  ];
  expect(professionalSkills([group], items, today)[0]).toMatchObject({ years: 4, lastUsed: 2025 });
});
it.each([
  ["2023-03-01", "2024-03-01", 1, 2024],
  ["2023-03-01", "2024-03-02", 2, 2024],
  ["2024-02-29", "2025-02-28", 1, 2025],
  ["2025-02-28", null, 2, 2026],
  ["2026-01-01", "2030-01-01", 1, 2026],
  ["2026-03-01", null, 1, 2026],
  ["2026-04-01", null, null, null],
  ["2025-03-02", "2025-03-01", null, null],
] as const)("rounds %s to %s only after merging", (start, end, years, lastUsed) => {
  const rows = professionalSkills([group], [project(start, end)], today);
  if (!years) {
    expect(rows).toEqual([]);
    return;
  }
  expect(rows[0]).toMatchObject({ skills: [{ name: "JavaScript" }], years, lastUsed });
});
it("adds separate half years before rounding and limits experience to participation", () => {
  const first = project("2020-01-01", "2020-07-01");
  const second = project("2023-01-01", null);
  second.project.end_date = "2023-07-01";
  expect(professionalSkills([group], [first, second], today)[0]).toMatchObject({
    years: 1,
    lastUsed: 2023,
  });
});
it("does not infer experience from an unrelated skill in the same category", () => {
  expect(professionalSkills([group], [project("2020-01-01", null, "Python")], today)).toEqual([]);
});
