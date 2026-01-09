// backend/src/routes/studentRoutes.js
import { Router } from "express";
import {
  getSelfRegistration,
  createSelfRegistration,
  getCompanyRegistration,
  createCompanyRegistration,
  listTeachers,  
} from "../controllers/studentController.js";

const router = Router();

// Self registration
router.get("/self-registration/:enrollmentNo", getSelfRegistration);
router.post("/self-registration", createSelfRegistration);

// Company registration
router.get("/company-registration/:enrollmentNo", getCompanyRegistration);
router.post("/company-registration", createCompanyRegistration);

router.get("/teachers", listTeachers);
export default router;
