import { apiClient } from "./apiClient";

export const loginRequest = (enrollmentNo, password) => {
  return apiClient.post("/api/auth/login", {
    enrollmentNo,
    password,
  });
};

export const changePasswordRequest = (userId, role, newPassword) => {
  return apiClient.post("/api/auth/change-password", {
    userId, 
    role,
    newPassword,
  });
};


export const superAdminLoginRequest = (email, password) => {
  return apiClient.post("/auth/superadmin-login", {
    enrollmentNo: email,
    password,
  });
};  