import type { CreateJob } from "../feature/jobs/jobs.schema.ts";
import { findAllJobs, insertJob } from "../repositories/jobs.repository.ts";

export async function getJobs() {
  return findAllJobs();
}

export async function createJob(input: CreateJob) {
  const randomId = crypto.randomUUID();

  const job = { ...input, id: randomId };

  return await insertJob(job);
}
