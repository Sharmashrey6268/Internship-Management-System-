import { apiClient } from "./apiClient";

const BASE = "/api/faculty";

// student submits assignment
export const submitAssignmentRequest = (formData) =>
  apiClient.post(`${BASE}/submissions`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// teacher gets submissions
export const getAssignmentSubmissions = (assignmentId) =>
  apiClient.get(`${BASE}/submissions/${assignmentId}`);

// teacher update status
export const updateSubmissionStatus = (submissionId, body) =>
  apiClient.post(`${BASE}/submissions/${submissionId}/status`, body);

// export csv
export const exportSubmissionsCsv = (assignmentId) =>
  apiClient.get(`${BASE}/submissions/${assignmentId}/export`, { responseType: "blob" });
