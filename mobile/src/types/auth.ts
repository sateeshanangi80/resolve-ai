export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Customer" | "SupportAgent" | "Admin";
}

export interface LoginResponse {
  data: {
    user: User;
    accessToken: string;
  };
}
