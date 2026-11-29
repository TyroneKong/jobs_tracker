import type { CreateJob } from "../feature/jobs/jobs.schema.ts";
import { findAllJobs, insertJob } from "../repositories/jobs.repositoty.ts";

export function getJobs() {
  const jobs = findAllJobs();

  return jobs;
}

export function createJob(input: CreateJob) {
  const randomId = crypto.randomUUID();

  const job = { ...input, id: randomId };

  return insertJob(job);
}
