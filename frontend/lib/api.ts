import axios, {
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosResponse,
} from "axios";
import Cookies from "js-cookie";

// Create axios instance with base URL
const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add Authorization header
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = Cookies.get("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token is invalid or expired, clear it and redirect to login
      Cookies.remove("token");
      Cookies.remove("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;

// Auth API functions
export const register = async (data: { email: string; password: string }) => {
  const response = await apiClient.post("/auth/register", data);
  return response.data;
};

export const login = async (data: { email: string; password: string }) => {
  const response = await apiClient.post("/auth/login", data);
  return response.data;
};

// Notes API functions
export const getNotes = async () => {
  const response = await apiClient.get("/notes");
  return response.data;
};

export const getNote = async (id: string) => {
  const response = await apiClient.get(`/notes/${id}`);
  return response.data;
};

export const createNote = async (data: { title: string; content: string }) => {
  const response = await apiClient.post("/notes", data);
  return response.data;
};

export const updateNote = async (
  id: string,
  data: { title?: string; content?: string }
) => {
  const response = await apiClient.put(`/notes/${id}`, data);
  return response.data;
};

export const deleteNote = async (id: string) => {
  const response = await apiClient.delete(`/notes/${id}`);
  return response.data;
};

// User API functions
export const getUser = async () => {
  const response = await apiClient.get("/auth/me");
  return response.data;
};
