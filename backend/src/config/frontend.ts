const isProduction = process.env.NODE_ENV === "production";
const defaultFrontendOrigin = isProduction
  ? "https://resolve-ai-three-alpha.vercel.app"
  : "http://localhost:5173";

export const frontendOrigins = [
  process.env.FRONTEND_URL?.trim() || defaultFrontendOrigin,
  "http://localhost:8081",
];
