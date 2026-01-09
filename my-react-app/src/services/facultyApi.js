// // src/services/facultyApi.js
// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api/faculty",
//   // if you need headers (auth) add them here
// });

// // teacherId = uuid or enrollment_no
// export const getFacultyStudentsRequest = (teacherId, search = "") =>
//   API.get(`/students/${teacherId}?search=${encodeURIComponent(search)}`);

// export const getFacultyStats = (teacherId) => API.get(`/stats/${teacherId}`);

// export const getPendingCompanies = () => API.get("/pending-companies");

// export const approveCompany = (id) => API.post(`/approve-company/${id}`);

// export const rejectCompany = (id, reason) =>
//   API.post(`/reject-company/${id}`, { reason });

// export const getApprovedInternships = (teacherId) =>
//   API.get(`/approved-internships/${teacherId}`);

// export const getAssignments = (teacherId) => API.get(`/assignments/${teacherId}`);







import { apiClient } from "./apiClient";

// BASE PREFIX
const BASE = "/api/faculty";

// ---------- Pending Companies ----------
export const getPendingCompanies = () =>
  apiClient.get(`${BASE}/companies/pending`);

// ---------- Faculty Students ----------
export const getFacultyStudentsRequest = (teacherEnrollmentNo, search = "") =>
  apiClient.get(`${BASE}/students/${teacherEnrollmentNo}?search=${search}`);


// ---------- Faculty Stats ----------
export const getFacultyStats = (teacherId) =>
  apiClient.get(`${BASE}/stats/${teacherId}`);

// ---------- Approve / Reject Company ----------
export const approveCompanyRequest = (companyId) =>
  apiClient.post(`${BASE}/company/approve/${companyId}`);

export const rejectCompanyRequest = (companyId, reason) =>
  apiClient.post(`${BASE}/company/reject/${companyId}`, { reason });

// ---------- Approved Internships ----------
export const getApprovedInternships = (teacherId) =>
  apiClient.get(`${BASE}/internships/${teacherId}`);

// ---------- Assignments ----------
export const createAssignmentRequest = (formData) =>
  apiClient.post(`${BASE}/assignments`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getAssignments = (teacherId) =>
  apiClient.get(`${BASE}/assignments/${teacherId}`);

export const getStudentAssignments = (enrollmentNo) =>
  apiClient.get(`${BASE}/student-assignments/${enrollmentNo}`);
