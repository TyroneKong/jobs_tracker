import {
  createJobSchema,
  jobByIdSchema,
  updateJobSchema,
} from "../feature/jobs/jobs.schema.ts";
import { type Request, type Response } from "express";
import {
  createJob,
  getJob,
  getJobs,
  updateJobById,
} from "../services/jobs.service.ts";
import type { ZodIssue } from "zod/v3";
import type { $ZodIssue } from "zod/v4/core";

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

  console.log(JSON.stringify(job));

  res.status(201).json(job);
}

function errorMapper(errors: $ZodIssue[]) {
  return errors.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join(".") : null,
    message: issue.message,
  }));
}

export async function updateJobController(req: Request, res: Response) {
  const input = updateJobSchema.safeParse(req.body);

  if (!input.success) {
    res.status(400).json({
      message: "Validation failed",
      errors: errorMapper(input.error?.issues),
    });
    return;
  }

  const job = await updateJobById(input.data, req.params.id.toString());

  return res.status(200).json(job);
}
