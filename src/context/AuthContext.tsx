import {
  createContext,
  useState,
  useContext,
  useEffect,
} from "react";

import type { ReactNode } from "react";

import type { User } from "../types/database";

import {
  login as authLogin,
  logout as authLogout,
  getCurrentUser,
} from "../services/auth";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (id: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

interface Props {
  children: ReactNode;
}

export function AuthProvider({ children }: Props) {
  const [user, setUser] = useState<User | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();

    setUser(currentUser);

    setLoading(false);
  }, []);

  function login(id: string) {
    const user = authLogin(id);

    if (!user) return false;

    setUser(user);

    return true;
  }

  function logout() {
    authLogout();

    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}