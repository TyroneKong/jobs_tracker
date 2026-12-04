import { pool } from "../config/database.ts";
import type { Job, UpdateJob } from "../feature/jobs/jobs.schema.ts";
import { InvalidSalaryRangeError } from "../shared/validation.utils.ts";
import mapJobRowToJob, { mapHistoryRowToHistory } from "./jobs.mapper.ts";
import type { HistoryRow, InsertJob, JobRow } from "./jobs.repository.types.ts";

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
  const fieldKeys = fieldAndValues.map(([k, _]) => k);
  const fieldString = fieldKeys.join(",");
  const values = fieldAndValues.map(([_, v]) => v);

  const parameterNums = values.map((_, i) => `$${i + 1}`).join(",");

  const parameterId = values.length + 1;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const currentQuery = await client.query<JobRow>(
      `SELECT * FROM jobs WHERE id = $1 FOR UPDATE`,
      [id],
    );
    if (currentQuery.rows.length === 0) {
      await client.query("ROLLBACK");
      return null;
    }

    const updateQuery = `UPDATE jobs SET (${fieldString})= ROW(${parameterNums}) ,updated_at = CURRENT_TIMESTAMP  WHERE id = $${parameterId} RETURNING *`;

    const updatedRow = (
      await client.query<JobRow>(updateQuery, [...values, id])
    ).rows[0];
    if (!updatedRow) {
      throw new Error("Failed to update the job");
    }

    const previousStatus = currentQuery.rows[0].status;
    const updatedStatus = updatedRow.status;

    if (updatedStatus !== previousStatus) {
      const randomId = crypto.randomUUID();
      const queryHistory = `INSERT INTO job_status_history (id,job_id, new_status, previous_status) VALUES($1,$2,$3,$4)`;
      await client.query(queryHistory, [
        randomId,
        currentQuery.rows[0].id,
        updatedStatus,
        previousStatus,
      ]);
    }
    await client.query("COMMIT");
    return mapJobRowToJob(updatedRow);
  } catch (err) {
    await client.query("ROLLBACK");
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
  } finally {
    client.release();
  }
}

export async function findAllJobs() {
  const result = await pool.query<JobRow>("SELECT * FROM jobs");

  return result.rows.map(mapJobRowToJob);
}

export async function findJobById(id: string) {
  const query = `SELECT * FROM jobs WHERE id = $1`;

  const result = await pool.query<JobRow>(query, [id]);

  if (result.rows.length > 0) {
    return mapJobRowToJob(result.rows[0]);
  }
  return null;
}

export async function deleteJobById(id: string) {
  const query = "DELETE FROM jobs WHERE id = $1";

  const result = await pool.query(query, [id]);

  return Boolean(result.rowCount);
}

export async function findHistoryById(id: string) {
  const historyQuery = `SELECT h.id, h.job_id, h.previous_status,h.new_status,h.changed_at FROM jobs AS j LEFT JOIN job_status_history AS h ON j.id = h.job_id  WHERE j.id = $1 ORDER BY changed_at ASC`;
  const rows = (await pool.query<HistoryRow>(historyQuery, [id])).rows;

  if (rows.length === 0) {
    return null;
  }

  const history = rows.filter((row) => row.id !== null);

  return mapHistoryRowToHistory(history);
}
