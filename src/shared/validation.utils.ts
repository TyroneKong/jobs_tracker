import type { $ZodIssue } from "zod/v4/core";

export function errorMapper(errors: $ZodIssue[]) {
  return errors.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join(".") : null,
    message: issue.message,
  }));
}
