import type { JobStatus } from "../core/types/jobs.types.ts";
import type { Job } from "../feature/jobs/jobs.schema.ts";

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

export type InsertJob = Pick<Job, "id" | "title" | "company" | "description">;
