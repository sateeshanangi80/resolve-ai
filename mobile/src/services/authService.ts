import api from "./api";

import type { LoginPayload, LoginResponse, User } from "../types/auth";

export const loginUser = async (payload: LoginPayload) => {
  const response = await api.post<LoginResponse>("/auth/login", payload);

  return response.data.data;
};

export const refreshSession = async () => {
  const response = await api.post("/auth/refresh");

  return response.data.data.accessToken;
};

export const getCurrentUser = async () => {
  const response = await api.get<{ data: User }>("/auth/me");

  return response.data.data;
};
