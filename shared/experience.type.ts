export interface EnvironmentSkill {
  id: string;
  name: string;
  category_id: string;
}

export interface ExperienceGroup {
  id: string;
  title: string;
  skills: ReadonlyArray<{ name: string }>;
}

export interface ExperienceProject {
  startDate: string | Date;
  endDate: string | Date | null;
  project: {
    start_date: string | Date;
    end_date: string | Date | null;
    environment: EnvironmentSkill[];
  };
}

export interface Period {
  start: number;
  end: number;
}
