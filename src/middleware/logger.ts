import type { Request, Response, NextFunction } from "express";
import { InvalidSalaryRangeError } from "../shared/validation.utils.ts";

export const logger = function customLogger(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.log(`request url:${req.url}`);
  console.log(`request method:${req.method}`);
  next();
};

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.error(err);
  if (res.headersSent) {
    return next(err);
  }
  if (err instanceof InvalidSalaryRangeError) {
    return res.status(400).json({ message: err.message });
  }

  if (
    err instanceof SyntaxError &&
    "type" in err &&
    err.type === "entity.parse.failed"
  ) {
    res.status(400).json({ message: "something" });
    return;
  }

  res.status(500).json({ message: "internal server error" });
}
