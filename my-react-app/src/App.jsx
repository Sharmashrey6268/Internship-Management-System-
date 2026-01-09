import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

// STUDENT & AUTH PAGES
import LoginPage from "./pages/LoginPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import StudentDashboard from "./pages/StudentDashboard";
import StudentAssignments from "./components/student/StudentAssignments";
import ReportUploadPage from "./pages/student/ReportUploadPage";

// FACULTY MODULE
import FacultyRoot from "./pages/faculty/FacultyRoot";
import DashboardPage from "./pages/faculty/DashboardPage";
import PendingApprovals from "./pages/faculty/PendingApprovals";
import ApprovedInternships from "./pages/faculty/ApprovedInternships";
import AssignmentsPage from "./pages/faculty/AssignmentsPage";
import StudentsPage from "./pages/faculty/StudentsPage";
import FacultySubmissionsPage from "./pages/faculty/FacultySubmissionsPage";
import ReportReviewPage from "./pages/faculty/ReportReviewPage";

// SUPERADMIN MODULE
import SuperAdminRoot from "./pages/superadmin/SuperAdminRoot";
import SuperAdminDashboardPage from "./pages/superadmin/DashboardPage";
import StudentsListPage from "./pages/superadmin/StudentsList";
import StudentDetailsPage from "./pages/superadmin/StudentDetails";
import FacultyListPage from "./pages/superadmin/FacultyList";
import FacultyDetailsPage from "./pages/superadmin/FacultyDetails";

const LS_USER_KEY = "imp_user";

function App() {
  const [userInfo, setUserInfo] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [firstLogin, setFirstLogin] = useState(false);
  const navigate = useNavigate();

  // ⭐ Load user on page refresh
  useEffect(() => {
    const saved = localStorage.getItem(LS_USER_KEY);
    if (saved) setUserInfo(JSON.parse(saved));
    setLoadingUser(false);
  }, []);

  if (loadingUser) return <div></div>;

  // LOGIN SUCCESS
  const handleLoginSuccess = (data) => {
    const info = {
      userId: data.userId,
      role: data.role,
      enrollmentNo: data.enrollmentNo,
      name: data.name,
      email: data.email,
      token: data.token,
    };

    setUserInfo(info);
    localStorage.setItem(LS_USER_KEY, JSON.stringify(info));

    if (data.firstLogin) {
      setFirstLogin(true);
      navigate("/change-password");
      return;
    }

    if (data.role === "student") navigate("/student/dashboard");
    if (data.role === "teacher") navigate("/faculty/dashboard");
    if (data.role === "superadmin") navigate("/superadmin/dashboard");
  };

  // PASSWORD CHANGE
  const handlePasswordChanged = () => {
    alert("Password changed. Please login again.");
    setUserInfo(null);
    localStorage.removeItem(LS_USER_KEY);
    navigate("/");
  };

  // LOGOUT
  const handleLogout = () => {
    setUserInfo(null);
    localStorage.removeItem(LS_USER_KEY);
    navigate("/");
  };

  return (
    <Routes>

      {/* LOGIN PAGE */}
      <Route path="/" element={<LoginPage onLoginSuccess={handleLoginSuccess} />} />

      {/* CHANGE PASSWORD */}
      <Route
        path="/change-password"
        element={
          firstLogin && userInfo ? (
            <ChangePasswordPage userInfo={userInfo} onDone={handlePasswordChanged} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      {/* STUDENT ROUTES */}
      <Route
        path="/student/dashboard"
        element={
          userInfo?.role === "student" ? (
            <StudentDashboard user={userInfo} onLogout={handleLogout} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/student/assignments"
        element={
          userInfo?.role === "student" ? (
            <StudentAssignments user={userInfo} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/student/upload-report"
        element={
          userInfo?.role === "student" ? (
            <ReportUploadPage user={userInfo} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      {/* FACULTY ROUTES */}
      <Route
        path="/faculty/*"
        element={
          userInfo?.role === "teacher" ? (
            <FacultyRoot user={userInfo} onLogout={handleLogout} />
          ) : <Navigate to="/" replace />
        }
      >
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="pending" element={<PendingApprovals />} />
        <Route path="approved" element={<ApprovedInternships />} />
        <Route path="assignments" element={<AssignmentsPage />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="submissions/:assignmentId" element={<FacultySubmissionsPage />} />
        <Route path="review-reports" element={<ReportReviewPage />} />
      </Route>

      {/* SUPER ADMIN ROUTES */}
     <Route
  path="/superadmin/*"
  element={
    userInfo?.role === "superadmin" ? (
      <SuperAdminRoot user={userInfo} onLogout={handleLogout} />
    ) : (
      <Navigate to="/" replace />
    )
  }
>
  {/* DEFAULT ROUTE → Dashboard */}
  <Route index element={<SuperAdminDashboardPage />} />

  <Route path="dashboard" element={<SuperAdminDashboardPage />} />
  <Route path="students" element={<StudentsListPage />} />
  <Route path="students/:enrollmentNo" element={<StudentDetailsPage />} />
  <Route path="faculty" element={<FacultyListPage />} />
  <Route path="faculty/:enrollmentNo" element={<FacultyDetailsPage />} />
</Route>


      {/* DEFAULT FALLBACK */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
