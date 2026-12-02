import { pool } from "../config/database.ts";
import type { Job, UpdateJob } from "../feature/jobs/jobs.schema.ts";
import { InvalidSalaryRangeError } from "../shared/validation.utils.ts";
import mapJobRowToJob from "./jobs.mapper.ts";
import type { InsertJob, JobRow } from "./jobs.repository.types.ts";

const SALARY_CONSTRAINT_ERROR_CODE = "23514";
const ERROR_CONSTRAINT = "chk_salary_range";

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

export async function updateJob(
  job: UpdateJob,
  id: string,
): Promise<Job | null> {
  const fieldAndValues = Object.entries(mapper(job)).filter(
    ([_, v]) => v !== undefined,
  );

  if (fieldAndValues.length === 0) {
    throw new Error("no fields to update");
  }

  const fieldString = fieldAndValues.map(([k, _]) => k).join(",");
  const values = fieldAndValues.map(([_, v]) => v);

  const parameterNums = values.map((_, i) => `$${i + 1}`).join(",");

  const parameterId = values.length + 1;

  const query = `UPDATE jobs SET (${fieldString})= ROW(${parameterNums}) ,updated_at = CURRENT_TIMESTAMP  WHERE id = $${parameterId} RETURNING *`;

  try {
    const result = await pool.query<JobRow>(query, [...values, id]);

    const row = result.rows[0];

    return row ? mapJobRowToJob(row) : null;
  } catch (err) {
    if (
      err instanceof Error &&
      "code" in err &&
      err.code === SALARY_CONSTRAINT_ERROR_CODE &&
      "constraint" in err &&
      err.constraint === ERROR_CONSTRAINT
    ) {
      throw new InvalidSalaryRangeError();
    }
    throw err;
  }
}

export async function findAllJobs() {
  const result = await pool.query<JobRow>("SELECT * FROM jobs");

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

export async function deleteJobById(id: string) {
  const query = "DELETE FROM jobs where id = $1";

  const result = await pool.query<JobRow>(query, [id]);

  if (result.rows.length > 0) {
    return mapJobRowToJob(result.rows[0]);
  }
  return null;
}
