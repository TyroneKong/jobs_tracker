import type { HistoryRow, JobRow } from "./jobs.repository.types.ts";

function mapJobRowToJob(row: JobRow) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    company: row.company,
    status: row.status,
    salaryMin: row.salary_min,
    salaryMax: row.salary_max,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export default mapJobRowToJob;

export function mapHistoryRowToHistory(rows: HistoryRow[]) {
  return rows.map((row) => ({
    id: row.id,
    jobId: row.job_id,
    previousStatus: row.previous_status,
    newStatus: row.new_status,
    changedAt: row.changed_at,
  }));
}
