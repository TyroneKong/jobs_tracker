import { createJobSchema } from "../feature/jobs/jobs.schema.ts";
import { type Request, type Response } from "express";
import { createJob, getJobs } from "../services/jobs.service.ts";

export async function getJobController(req: Request, res: Response) {
  const jobs = await getJobs();
  return res.status(200).json(jobs);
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
