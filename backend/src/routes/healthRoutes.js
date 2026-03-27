import express from "express";
import {
  addHealthData,
  getPatientData,
  getAlerts
} from "../controllers/healthController.js";

import auth from "../middleware/authMiddleware.js";
import role from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/health", auth, role("care_manager"), addHealthData);
router.get("/patient/:id", auth, getPatientData);
router.get("/alerts", auth, role("parent", "care_manager"), getAlerts);

export default router;