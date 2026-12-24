export interface Cv {
  id: string;
  name: string;
  education: string | null;
  description: string | null;
  created_at: string;
  user_id: string;
  user: {
    email: string;
    profile: { first_name: string; last_name: string } | null;
    position: { name: string } | null;
  };
  skills: CvSkill[];
  languages: CvLanguage[];
  projects: CvProject[];
}

export interface CvSkill {
  id: string;
  skill_id: string;
  mastery: string | null;
  cv_id: string;
  skill: {
    id: string;
    name: string;
    category_id: string;
    category: {
      id: string;
      name: string;
    };
  };
}

export interface CvLanguage {
  id: string;
  language: { name: string };
  proficiency: string;
  cv_id: string;
}
export interface CvProject {
  project: Pick<
    import("../../cv-projects/model/cv-projects.type").AvailableProject,
    "start_date" | "end_date" | "environment"
  >;
  id: string;
  name: string;
  internal_name: string;
  description: string;
  responsibilities: string;
  domain: string;
  start_date: string;
  end_date: string | null;
  cv_id: string;
  project_id: string;
}
export interface CreateCvData {
  name: string;
  education?: string;
  description?: string;
}
export type UpdateCvData = Partial<CreateCvData>;
export interface GetCvsParams {
  userId?: string;
  search?: string;
  sortBy?: "name" | "created_at";
  order?: "asc" | "desc";
}
export interface CvsResponse {
  cvs: Cv[];
}
export interface CvResponse {
  cv: Cv;
}

export interface CvMessageResponse {
  message: string;
}
