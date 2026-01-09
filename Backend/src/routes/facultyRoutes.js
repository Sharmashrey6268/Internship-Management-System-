// // backend/src/routes/facultyRoutes.js
// import { Router } from "express";
// import {
//   getFacultyStudents,
//   getFacultyStats,
//   getPendingCompanies,
//   approveCompany,
//   rejectCompany,
//   getApprovedInternships,
//   getAssignments,
// } from "../controllers/facultyController.js";

// const router = Router();

// router.get("/students/:teacherId", getFacultyStudents);
// router.get("/stats/:teacherId", getFacultyStats);
// router.get("/approved-internships/:teacherId", getApprovedInternships);
// router.get("/assignments/:teacherId", getAssignments);

// router.get("/pending-companies", getPendingCompanies);
// router.post("/approve-company/:companyId", approveCompany);
// router.post("/reject-company/:companyId", rejectCompany);

// export default router;





import { Router } from "express";
import { upload } from "../middleware/upload.js";

// Faculty + assignments in one controller
import {
  resolveMentorKey,
  getFacultyStudents,
  getFacultyStats,
  getPendingCompanies,
  approveCompany,
  rejectCompany,
  getApprovedInternships,
  createAssignment,
  getAssignments,
  getStudentAssignments
} from "../controllers/facultyController.js";

// Assignment submissions
import {
  submitAssignment,
  getAssignmentSubmissions,
  updateSubmissionStatus,
  exportSubmissionsCsv
} from "../controllers/assignmentController.js";

const router = Router();

/* ------------------------------------------
    FACULTY → STUDENTS
-------------------------------------------*/
router.get("/students/:teacherId", getFacultyStudents);

/* ------------------------------------------
    FACULTY → DASHBOARD STATS
-------------------------------------------*/
router.get("/stats/:teacherId", getFacultyStats);

/* ------------------------------------------
    FACULTY → COMPANY APPROVALS
-------------------------------------------*/
router.get("/companies/pending", getPendingCompanies);
router.post("/company/approve/:companyId", approveCompany);
router.post("/company/reject/:companyId", rejectCompany);

/* ------------------------------------------
    FACULTY → APPROVED INTERNSHIPS
-------------------------------------------*/
router.get("/internships/:teacherId", getApprovedInternships);

/* ------------------------------------------
    ASSIGNMENTS (Teacher Creates + Lists)
-------------------------------------------*/
router.post("/assignments", upload.single("file"), createAssignment);
router.get("/assignments/:teacherId", getAssignments);

/* ------------------------------------------
    STUDENT → ASSIGNMENTS (Student Side)
-------------------------------------------*/
router.get("/student-assignments/:enrollment", getStudentAssignments);

/* ------------------------------------------
    ASSIGNMENT SUBMISSIONS (Student Upload)
-------------------------------------------*/
router.post("/submissions", upload.single("file"), submitAssignment);

/* ------------------------------------------
    FACULTY → VIEW SUBMISSIONS
-------------------------------------------*/
router.get("/submissions/:assignmentId", getAssignmentSubmissions);

/* ------------------------------------------
    FACULTY → APPROVE / REJECT SUBMISSION
-------------------------------------------*/
router.post("/submissions/:submissionId/status", updateSubmissionStatus);

/* ------------------------------------------
    EXPORT CSV REPORT
-------------------------------------------*/
router.get("/submissions/:assignmentId/export", exportSubmissionsCsv);

export default router;
