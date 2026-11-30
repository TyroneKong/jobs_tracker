import { pool } from "../config/database.ts";
import type { JobRow } from "../core/types/job.ts";
import type { Job } from "../feature/jobs/jobs.schema.ts";

function mapJobRowToJob(row: JobRow): Job {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    company: row.company,
    salaryMin: row.salary_min,
    salaryMax: row.salary_max,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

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

  return result.rows.map(mapJobRowToJob);
}
