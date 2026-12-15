import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import { isAxiosError } from "axios";
import api from "../services/api";
import type { User } from "../types/auth";

import { refreshSession, getCurrentUser } from "../services/authService";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const login = (user: User, token: string) => {
    setUser(user);

    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  };

  const loadSession = () =>
    refreshSession()
      .then(token => {
        api.defaults.headers.common.Authorization = `Bearer ${token}`;
        return getCurrentUser();
      })
      .then(setUser)
      .catch((error: unknown) => {
        setUser(null);
        delete api.defaults.headers.common.Authorization;
        if (isAxiosError(error) && error.response?.status !== 401) {
          console.log("Session restoration:", error.response?.status || error.message);
        }
      })
      .finally(() => setIsLoading(false));

  const restoreSession = async () => {
    setIsLoading(true);
    await loadSession();
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setUser(null);
      delete api.defaults.headers.common.Authorization;
    }
  };

  useEffect(() => {
    void loadSession();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        restoreSession,
        isLoading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
