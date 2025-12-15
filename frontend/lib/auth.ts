import Cookies from "js-cookie";
import apiClient from "./api";
import { User, AuthResponse } from "../types";

// Token management functions
export const getToken = (): string | undefined => {
  return Cookies.get("token");
};

export const setToken = (token: string): void => {
  Cookies.set("token", token, { expires: 7 }); // Expires in 7 days
};

export const removeToken = (): void => {
  Cookies.remove("token");
};

// User management functions
export const getUser = (): User | null => {
  const userStr = Cookies.get("user");
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch (error) {
      console.error("Error parsing user from cookie:", error);
      return null;
    }
  }
  return null;
};

export const setUser = (user: User): void => {
  Cookies.set("user", JSON.stringify(user), { expires: 7 }); // Expires in 7 days
};

export const removeUser = (): void => {
  Cookies.remove("user");
};

// Authentication functions
export const login = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  try {
    const response = await apiClient.post<AuthResponse>("/auth/login", {
      email,
      password,
    });
    const { accessToken, user } = response.data;

    setToken(accessToken);
    setUser(user);

    return response.data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

export const register = async (
  username: string,
  email: string,
  password: string
): Promise<AuthResponse> => {
  try {
    const response = await apiClient.post<AuthResponse>("/auth/register", {
      username,
      email,
      password,
    });
    const { accessToken, user } = response.data;

    setToken(accessToken);
    setUser(user);

    return response.data;
  } catch (error) {
    console.error("Registration error:", error);
    throw error;
  }
};

export const logout = (): void => {
  removeToken();
  removeUser();
  // Redirect to login page
  window.location.href = "/login";
};

export const getCurrentUser = async (): Promise<User> => {
  try {
    const response = await apiClient.get<User>("/auth/me");
    setUser(response.data);
    return response.data;
  } catch (error) {
    console.error("Get current user error:", error);
    throw error;
  }
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!getToken();
};
