import axios from "axios";

// Create axios instance with default config
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "/api", // Ensure the base URL is correct
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Include credentials if needed
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // Ensure the token is stored in localStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // Add the token to the Authorization header
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;
    if (response) {
      switch (response.status) {
        case 401:
          localStorage.removeItem("token");
          window.location.href = "/login";
          break;
        case 403:
          window.location.href = "/unauthorized";
          break;
        case 404:
          console.error("Resource not found:", response.data.message);
          break;
        case 500:
          console.error("Server error:", response.data.message);
          break;
        default:
          console.error("Error:", response.data.message);
      }
    } else if (error.request) {
      console.error("Network error:", error.message);
    } else {
      console.error("Error:", error.message);
    }
    return Promise.reject(error);
  },
);

// Export the API service
const apiService = {
  getPrescriptions: () => api.get("/prescriptions"),
  getAppointments: () => api.get("/admin/appointments"),
  getDoctors: () => api.get("/admin/doctors"),
  getPatients: () => api.get("/admin/patients"),
  getDepartments: () => api.get("/admin/departments"),
  getMessages: () => api.get("/contact"),
  deleteMessage: (id) => api.delete(`/contact/${id}`),
  updateMessageStatus: (id, data) => api.patch(`/contact/${id}`, data),
  updateAppointmentStatus: (id, data) => api.patch(`/admin/appointments/${id}/status`, data),
  updateDoctorStatus: (id, data) => api.put(`/doctors/${id}`, data),
  updateDoctorApproval: (id, data) => api.patch(`/doctors/${id}/approval`, data),
  getDoctorAppointments: (id) => api.get(`/admin/doctors/${id}/appointments`),
  getDoctorPrescriptions: (id) => api.get(`/admin/doctors/${id}/prescriptions`),
  getPatientAppointments: (id) => api.get(`/admin/patients/${id}/appointments`),
  getPatientPrescriptions: (id) => api.get(`/admin/patients/${id}/prescriptions`),
};

export default apiService;
