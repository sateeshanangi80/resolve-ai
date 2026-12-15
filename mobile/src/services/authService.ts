import api from "./api";

import type { LoginPayload, LoginResponse } from "../types/auth";

export const loginUser = async (payload: LoginPayload) => {
  const response = await api.post<LoginResponse>("/auth/login", payload);

  return response.data.data;
};
