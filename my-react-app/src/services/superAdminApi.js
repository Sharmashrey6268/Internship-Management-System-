import {apiClient} from "./apiClient";

const BASE = "http://localhost:5000/api/superadmin";
// const BASE = "https://internship-management-1-alo4.onrender.com/api/superadmin";

export const getSuperadminMetricsRequest = () =>
  apiClient.get(`${BASE}/metrics`);

export const getSuperadminStudentsRequest = (search = "") =>
  apiClient.get(`${BASE}/students?search=${search}`);

export const getSuperadminStudentDetailsRequest = (enrollmentNo) =>
  apiClient.get(`${BASE}/students/${enrollmentNo}`);

export const getSuperadminFacultyRequest = (search = "") =>
  apiClient.get(`${BASE}/faculty?search=${search}`);

export const getSuperadminFacultyDetailsRequest = (enrollmentNo) =>
  apiClient.get(`${BASE}/faculty/${enrollmentNo}`);
