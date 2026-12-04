import express from "express";
import { checkHealthController } from "../controllers/health.controller.ts";
import {
  createJobController,
  deleteJobController,
  getJobController,
  getJobHistoryByIdController,
  getJobsController,
  updateJobController,
} from "../controllers/jobs.controller.ts";

const router = express.Router();

router.get("/api/health", checkHealthController);
router.get("/api/jobs", getJobsController);
router.get("/api/jobs/:id", getJobController);
router.post("/api/jobs", createJobController);
router.patch("/api/jobs/:id", updateJobController);
router.delete("/api/jobs/:id", deleteJobController);
router.get("/api/jobs/:id/history", getJobHistoryByIdController);

export default router;
