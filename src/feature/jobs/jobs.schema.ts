import z from "zod";

export const schema = z.object({
  id: z.uuid(),
  title: z.string().trim().min(1),
  company: z.string().trim().min(1),
  description: z.string().trim().min(1),
  status: z.enum(["applied", "saved", "interviewing", "rejected", "offered"]),
  salaryMin: z.number().int().nonnegative().nullable().optional(),
  salaryMax: z.number().int().nonnegative().nullable().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createJobSchema = z.object({
  title: schema.shape.title,
  company: schema.shape.company,
  description: schema.shape.description,
});

export const updateJobSchema = schema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  })
  .refine(
    (data) => {
      if (data.salaryMin === null || data.salaryMax === null) {
        return true;
      }

      return Number(data.salaryMin) <= Number(data.salaryMax);
    },
    {
      message: "Minimum salary cannot exceed maximum salary",
      path:['salaryMin']
    },
  );

export const jobSchema = schema.partial();

export const jobByIdSchema = z.uuid();

export type CreateJob = z.infer<typeof createJobSchema>;
export type UpdateJob = z.infer<typeof updateJobSchema>;
export type Job = z.infer<typeof jobSchema>;
