// Backend/src/routes/superAdminRoutes.js
import express from "express";
import {
  getSuperadminMetrics,
  getAllStudents,
  getStudentDetails,
  getAllFaculty,
  getFacultyDetails,
} from "../controllers/superAdminController.js";

const router = express.Router();

// TODO: yahan auth middleware laga sakte ho (JWT etc.)
// router.use(requireSuperAdminAuth);

router.get("/metrics", getSuperadminMetrics);
router.get("/students", getAllStudents);
router.get("/students/:enrollmentNo", getStudentDetails);
router.get("/faculty", getAllFaculty);
router.get("/faculty/:enrollmentNo", getFacultyDetails);

export default router;
