import type { CreateJob } from "../feature/jobs/jobs.schema.ts";
import { findAllJobs, findJobById, insertJob } from "../repositories/jobs.repository.ts";
import type { InsertJob } from "../repositories/jobs.repository.types.ts";

export async function getJobs() {
  return findAllJobs();
}

export async function getJob(id:string){
  return findJobById(id)
}

export async function createJob(input: CreateJob) {
  const randomId = crypto.randomUUID();

  const job = { ...input, id: randomId };

  return insertJob(job);
}
