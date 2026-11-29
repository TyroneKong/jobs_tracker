import express from "express";
import { checkHealthController } from "../controllers/health.controller.ts";
import {
  createJobController,
  getJobController,
} from "../controllers/jobs.controller.ts";

const router = express.Router();

router.get("/api/health", checkHealthController);
router.get("/api/jobs", getJobController);
router.post("/api/jobs", createJobController);

export default router;
