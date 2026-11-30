import z from "zod";

const schemaProps = {
  id: z.uuid(),
  title: z.string().trim().min(1),
  company: z.string().trim().min(1),
  description: z.string().trim().min(1),
  status: z.enum(["applied", "saved", "interviewing", "rejected"]),
  salaryMin: z.number().optional(),
  salaryMax: z.number().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
};

export const createJobSchema = z.object({
  title: schemaProps.title,
  company: schemaProps.company,
  description: schemaProps.description,
  salaryMin: schemaProps.salaryMin,
  salaryMax: schemaProps.salaryMax,
});

export const updateJobSchema = z.object({
  title: schemaProps.title,
  company: schemaProps.company,
  description: schemaProps.description,
  status:schemaProps.status,
  salaryMin: schemaProps.salaryMin,
  salaryMax: schemaProps.salaryMax,
});

export const jobSchema = z.object({
  ...createJobSchema,
  id: schemaProps.id,
}).shape;

export const jobByIdSchema = z.uuid();

export type CreateJob = z.infer<typeof createJobSchema>;
export type UpdateJob = z.infer<typeof updateJobSchema>;
export type Job = z.infer<typeof jobSchema>;
