import { pool } from "../config/database.ts";
import type { UpdateJob } from "../feature/jobs/jobs.schema.ts";
import mapJobRowToJob from "./jobs.mapper.ts";
import type { InsertJob, JobRow } from "./jobs.repository.types.ts";

export async function insertJob(job: InsertJob): Promise<InsertJob> {
  const query = `
  INSERT INTO jobs (id, title, company, description)
  VALUES ($1,$2,$3,$4)
  RETURNING *
`;

  const result = await pool.query<JobRow>(query, [
    job.id,
    job.title,
    job.company,
    job.description,
  ]);

  if (result.rows.length > 0) {
    return mapJobRowToJob(result.rows[0]);
  }

  throw new Error("failed to insert job");
}

function mapper(job: UpdateJob) {
  return {
    title: job.title,
    company: job.company,
    description: job.description,
    salary_min: job.salaryMin,
    salary_max: job.salaryMax,
    status: job.status,
  };
}

export async function updateJob(job: UpdateJob, id: string) {
  const fieldAndValues = Object.entries(mapper(job)).filter(
    ([_, v]) => v !== undefined,
  );
  const fieldString = fieldAndValues.map(([k, v]) => k).join(",");
  const values = fieldAndValues.map(([_, v]) => v);

  const parameterNums = values.map((_, i) => `$${i + 1}`).join(",");

  const query = `UPDATE jobs SET (${fieldString})= (${parameterNums}) ,updated_at = CURRENT_TIMESTAMP  WHERE id = $4 RETURNING *`;

  const result = await pool.query(query, [...values, id]);

  if (result.rows.length > 0) {
    return mapJobRowToJob(result.rows[0]);
  }
  return null;
}

export async function findAllJobs() {
  const result = await pool.query("SELECT * FROM jobs");

  return result.rows.map(mapJobRowToJob);
}

export async function findJobById(id: string) {
  const query = `SELECT * FROM jobs where id = $1`;

  const result = await pool.query<JobRow>(query, [id]);

  if (result.rows.length > 0) {
    return mapJobRowToJob(result.rows[0]);
  }
  return null;
}
