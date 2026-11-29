import { jobs } from "../data/jobs.ts";
import type { Job } from "../feature/jobs/jobs.schema.ts";

export function insertJob(job: Job) {
  jobs.push({...job});

  return {
    ...job
  }
}

export function findAllJobs() {
  return jobs.map((x) => ({
    ...x,
  }));
}
