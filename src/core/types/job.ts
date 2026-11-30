export type JobRow = {
  id: string;
  title: string;
  company: string;
  description: string;
  salary_min: number | null;
  salary_max: number | null;
  created_at: Date;
  updated_at: Date;
};
