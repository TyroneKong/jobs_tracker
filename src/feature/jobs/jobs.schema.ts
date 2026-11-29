import z from "zod";

export const createJobSchema = z.object({
  title: z.string().trim().min(1),
  company: z.string().trim().min(1),
});

export const jobSchema = z.object({
  id: z.string(),
  title: z.string().trim().min(1),
  company: z.string().trim().min(1),
});

export type CreateJob = z.infer<typeof createJobSchema>;
export type Job = z.infer<typeof jobSchema>;
