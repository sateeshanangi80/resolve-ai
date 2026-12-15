import { create } from "axios";

// EAS builds can run without the developer's .env.local file.
const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim() || "https://resolve-ai-api-fraz.onrender.com";
const baseURL = apiUrl.replace(/\/+$/, "").replace(/\/api$/, "") + "/api";

const api = create({
  baseURL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
