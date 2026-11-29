import { pool } from "../config/database.ts";
import type { Job } from "../feature/jobs/jobs.schema.ts";

export async function insertJob(job: Job) {
  const query = `
  INSERT INTO jobs (id, title, company, description)
  VALUES ($1,$2,$3,$4)
  RETURNING *
`;

  await pool.query(query, [job.id, job.title, job.company, job.description]);
}

export async function findAllJobs() {
  const result = await pool.query("SELECT * FROM jobs");

  return result.rows;
}
