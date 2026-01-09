// src/services/studentApi.js
import { apiClient } from "./apiClient";

export const getSelfRegistration = (enrollmentNo) =>
  apiClient.get(`/api/student/self-registration/${enrollmentNo}`);

export const createSelfRegistration = (payload) =>
  apiClient.post(`/api/student/self-registration`, payload);

export const getCompanyRegistration = (enrollmentNo) =>
  apiClient.get(`/api/student/company-registration/${enrollmentNo}`);

export const createCompanyRegistration = (payload) =>
  apiClient.post(`/api/student/company-registration`, payload);

export const fetchTeachers = (search) =>
  apiClient.get(`/api/student/teachers`, {
    params: { search },
  });