import {
  createJobSchema,
  jobByIdSchema,
  updateJobSchema,
} from "../feature/jobs/jobs.schema.ts";
import { type Request, type Response } from "express";
import {
  createJob,
  deleteJob,
  getJob,
  getJobHistoryById,
  getJobs,
  updateJobById,
} from "../services/jobs.service.ts";
import { errorMapper } from "../shared/validation.utils.ts";

export async function getJobsController(req: Request, res: Response) {
  const jobs = await getJobs();
  return res.status(200).json(jobs);
}

export async function getJobController(req: Request, res: Response) {
  const result = jobByIdSchema.safeParse(req.params.id);

  if (!result.success) {
    return res.status(400).json({ message: "invalid id format" });
  }

  const job = await getJob(result.data);

  if (!job) {
    return res.status(404).json({ message: "job not found" });
  }

  return res.status(200).json(job);
}

export async function createJobController(req: Request, res: Response) {
  const input = createJobSchema.safeParse(req.body);

  if (!input.success) {
    res.status(400).json({ message: "invalid inputs" });
    return;
  }
  const job = await createJob(input.data);

  res.status(201).json(job);
}

export async function updateJobController(req: Request, res: Response) {
  const input = updateJobSchema.safeParse(req.body);

  if (!input.success) {
    res.status(400).json({
      message: "Validation failed",
      errors: errorMapper(input.error.issues),
    });
    return;
  }

  const id = jobByIdSchema.safeParse(req.params.id);

  if (!id.success) {
    return res.status(400).json({ message: "invalid uuid" });
  }

  const job = await updateJobById(input.data, id.data);

  if (!job) {
    return res.status(400).json({ message: "job not found" });
  }

  return res.status(200).json(job);
}

export async function deleteJobController(req: Request, res: Response) {
  const id = jobByIdSchema.safeParse(req.params.id);

  if (!id.success) {
    return res.status(400).json({ message: "invalid uuid" });
  }

  const deleted = await deleteJob(id.data);

  if (!deleted) {
    return res.status(404).json({ message: "job not found" });
  }

  return res.status(204).end();
}

export async function getJobHistoryByIdController(req: Request, res: Response) {
  const id = jobByIdSchema.safeParse(req.params.id);

  if (!id.success) {
    return res.status(400).json({ message: "invalid uuid" });
  }

  const history = await getJobHistoryById(id.data);

  if (!history) {
    return res.status(404).json({ message: "job not found" });
  }
  return res.status(200).json(history);
}
