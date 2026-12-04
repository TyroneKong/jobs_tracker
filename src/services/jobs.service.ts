import type { CreateJob, UpdateJob } from "../feature/jobs/jobs.schema.ts";
import {
  deleteJobById,
  findAllJobs,
  findHistoryById,
  findJobById,
  insertJob,
  updateJob,
} from "../repositories/jobs.repository.ts";

export async function getJobs() {
  return findAllJobs();
}

export async function getJob(id: string) {
  return findJobById(id);
}

export async function deleteJob(id: string) {
  return deleteJobById(id);
}

export async function createJob(input: CreateJob) {
  const randomId = crypto.randomUUID();

  const job = { ...input, id: randomId };

  return insertJob(job);
}

export async function updateJobById(input: UpdateJob, id: string) {
  return updateJob(input, id);
}

export async function getJobHistoryById(id: string) {
  return findHistoryById(id);
}
