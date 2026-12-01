import z from "zod";

export const schema = z.object({
  id: z.uuid(),
  title: z.string().trim().min(1),
  company: z.string().trim().min(1),
  description: z.string().trim().min(1),
  status: z.enum(["applied", "saved", "interviewing", "rejected", "offered"]),
  salaryMin: z.number().optional(),
  salaryMax: z.number().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createJobSchema = z.object({
  title: schema.shape.title,
  company: schema.shape.company,
  description: schema.shape.description,
});

export const updateJobSchema = schema.partial();

export const jobSchema = schema.partial();

export const jobByIdSchema = z.uuid();

export type CreateJob = z.infer<typeof createJobSchema>;
export type UpdateJob = z.infer<typeof updateJobSchema>;
export type Job = z.infer<typeof jobSchema>;
