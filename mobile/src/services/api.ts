import { create } from "axios";

const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, "");

const api = create({
  baseURL: apiUrl && `${apiUrl.replace(/\/api$/, "")}/api`,
  timeout: 15000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
