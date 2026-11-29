import { type Request, type Response } from "express";

export function checkHealthController(req: Request, res: Response) {
  res.status(200).json({ message: "ok" });
}
