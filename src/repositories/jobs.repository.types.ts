import type { JobStatus } from "../core/types/jobs.types.ts";

export type JobRow = {
  id: string;
  title: string;
  company: string;
  description: string;
  status: JobStatus;
  salary_min: number | null;
  salary_max: number | null;
  created_at: Date;
  updated_at: Date;
};

export type InsertJob = Pick<
  JobRow,
  "id" | "title" | "company" | "description"
>;

export type HistoryRow = {
  id: string;
  job_id: string;
  previous_status: JobStatus;
  new_status: JobStatus;
  changed_at: Date;
};
