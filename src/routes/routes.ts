import express from "express";
import { checkHealthController } from "../controllers/health.controller.ts";
import {
  createJobController,
  getJobController,
  getJobsController,
  updateJobController,
} from "../controllers/jobs.controller.ts";

const router = express.Router();

router.get("/api/health", checkHealthController);
router.get("/api/jobs", getJobsController);
router.get("/api/jobs/:id", getJobController);
router.post("/api/jobs", createJobController);
router.patch("/api/jobs/update/:id", updateJobController);

export default router;
