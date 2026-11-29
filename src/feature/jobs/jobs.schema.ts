import z from "zod";

const schemaProps = {
  id: z.string(),
  title: z.string().trim().min(1),
  company: z.string().trim().min(1),
  description: z.string().trim().min(1),
};

export const createJobSchema = z.object({
  title: schemaProps.title,
  company: schemaProps.company,
  description: schemaProps.description,
});

export const jobSchema = z.object({
  id: schemaProps.id,
...createJobSchema
});

export type CreateJob = z.infer<typeof createJobSchema>;
export type Job = z.infer<typeof jobSchema>;
