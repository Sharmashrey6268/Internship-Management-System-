import { apiClient } from "./apiClient";

export const uploadReport = (formData) =>
  apiClient.post("/api/reports/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getAllReports = () => apiClient.get("/api/reports/all");

export const acceptReport = (reportId) =>
  apiClient.post("/api/reports/accept", { reportId });

export const rejectReport = (reportId, reason) =>
  apiClient.post("/api/reports/reject", { reportId, reason });


export const getStudentReports = (enrollmentNo) =>
  apiClient.get(`/api/reports/student/${enrollmentNo}`);