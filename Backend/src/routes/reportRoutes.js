import express from "express";
import { upload } from "../middleware/upload.js";
import {
  uploadReport,
  getAllReports,
  acceptReport,
  rejectReport,
  getStudentReports,
} from "../controllers/reportController.js";

const router = express.Router();

// Student upload
router.post("/upload", upload.single("file"), uploadReport);

// Faculty view all
router.get("/all", getAllReports);

// Faculty update
router.post("/accept", acceptReport);
router.post("/reject", rejectReport);

// Student view own reports
router.get("/student/:enrollment", getStudentReports);


export default router;
