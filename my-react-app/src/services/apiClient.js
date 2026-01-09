import axios from "axios";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "https://internship-management-1-alo4.onrender.com" ;

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
});
