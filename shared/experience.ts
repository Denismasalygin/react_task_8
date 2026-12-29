import type { ExperienceGroup, ExperienceProject, Period } from "./experience.type";

function utcDay(value: Date | string) {
  const date = new Date(value);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
} 

function participation(item: ExperienceProject, today: number) {
  const start = Math.max(utcDay(item.startDate), utcDay(item.project.start_date));
  const end = Math.min(
    today,
    item.endDate ? utcDay(item.endDate) : today,
    item.project.end_date ? utcDay(item.project.end_date) : today,
  );
  return { start, end };
}

function mergePeriods(periods: Period[]) {
  const merged: Period[] = [];
  for (const period of periods.sort((a, b) => a.start - b.start)) {
    const previous = merged.at(-1);
    if (previous && period.start <= previous.end) previous.end = Math.max(previous.end, period.end);
    else merged.push({ ...period });
  }
  return merged;
}

function calendarMonths({ start, end }: Period) {
  const from = new Date(start);
  const to = new Date(end);
  const year = from.getUTCFullYear();
  const month = from.getUTCMonth();
  const anniversary = (offset: number) => {
    const lastDay = new Date(Date.UTC(year, month + offset + 1, 0)).getUTCDate();
    return Date.UTC(year, month + offset, Math.min(lastDay, from.getUTCDate()));
  };
  let months = (to.getUTCFullYear() - year) * 12 + to.getUTCMonth() - month;
  if (anniversary(months) > end) months--;
  const anchor = anniversary(months);
  return months + (end - anchor) / (anniversary(months + 1) - anchor);
}

const normalize = (name: string) => name.trim().toLowerCase();

export function professionalSkills(
  groups: ExperienceGroup[],
  projects: ExperienceProject[],
  now = new Date(),
) {
  const today = utcDay(now);
  const periods = projects
    .map((item) => ({ ...participation(item, today), environment: item.project.environment }))
    .filter(({ start, end }) => start <= end);
  return groups.flatMap((group) => {
    const names = new Set(group.skills.map((skill) => normalize(skill.name)));
    const matches = periods.filter(({ environment }) =>
      environment.some(
        (skill) => skill.category_id === group.id && names.has(normalize(skill.name)),
      ),
    );
    const used = new Set(
      matches.flatMap((period) =>
        period.environment
          .filter((tag) => tag.category_id === group.id)
          .map((tag) => normalize(tag.name)),
      ),
    );
    const skills = group.skills.filter((skill) => used.has(normalize(skill.name)));
    const merged = mergePeriods(matches);
    const last = merged.at(-1);
    if (!last) return [];
    const months = merged.reduce((sum, period) => sum + calendarMonths(period), 0);
    return {
      ...group,
      skills,
      years: Math.max(1, Math.ceil(months / 12 - 1e-10)),
      lastUsed: new Date(last.end).getUTCFullYear(),
    };
  });
}
