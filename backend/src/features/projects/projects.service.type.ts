export interface CreateProjectData {
  name: string;
  domain: string;
  start_date: string;
  end_date?: string | null;
  description: string;
  skillIds?: string[];
}
export type UpdateProjectData = Partial<CreateProjectData>;
