import { describe, expect, it } from "vitest";
import { professionalSkills } from "./experience";

const groups = [
  { id: "web", title: "Web", skills: [{ name: "React" }, { name: "CSS" }] },
  { id: "other", title: "Other", skills: [{ name: "React" }] },
];

const project = (startDate: string, endDate: string | null) => ({
  startDate,
  endDate,
  project: {
    start_date: "2020-01-01",
    end_date: null,
    environment: [{ id: "react", name: " react ", category_id: "web" }],
  },
});

describe("professionalSkills", () => {
  it("counts overlapping project periods once and includes only matching categories and skills", () => {
    const result = professionalSkills(
      groups,
      [project("2022-01-01", "2023-05-01"), project("2022-06-01", "2023-10-01")],
      new Date("2024-01-01"),
    );
    expect(result).toEqual([
      { id: "web", title: "Web", skills: [{ name: "React" }], years: 2, lastUsed: 2023 },
    ]);
  });

  it("clips participation to the project lifetime and current date", () => {
    const bounded = project("2019-01-01", null);
    expect(professionalSkills(groups, [bounded], new Date("2021-01-01"))[0]).toMatchObject({
      years: 1,
      lastUsed: 2021,
    });
    expect(
      professionalSkills(
        groups,
        [{ ...bounded, project: { ...bounded.project, end_date: "2020-10-01" } }],
        new Date("2025-01-01"),
      )[0],
    ).toMatchObject({ years: 1, lastUsed: 2020 });
  });

  it("ignores future participation and returns no experience without matching projects", () => {
    expect(
      professionalSkills(groups, [project("2027-01-01", null)], new Date("2026-01-01")),
    ).toEqual([]);
    expect(professionalSkills(groups, [], new Date("2026-01-01"))).toEqual([]);
  });
});
