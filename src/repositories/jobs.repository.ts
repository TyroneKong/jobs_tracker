import { pool } from "../config/database.ts";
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
