import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { clearAuth, getAuth, setAuth } from "./auth-helper";
import { getMe } from "./api-auth";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [auth, setAuthState] = useState(getAuth());

  useEffect(() => {
    if (!auth?.token) return;
    getMe()
      .then((user) => {
        const next = { token: auth.token, user };
        setAuth(next);
        setAuthState(next);
      })
      .catch((err) => {
        if (err.status === 401) setAuthState(null);
      });
  }, []);

  const login = useCallback((token, user) => {
    const next = { token, user };
    setAuth(next);
    setAuthState(next);
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setAuthState(null);
  }, []);

  const updateUser = useCallback((user, token) => {
    setAuthState((prev) => {
      const next = { token: token || prev?.token, user };
      setAuth(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      user: auth?.user || null,
      token: auth?.token || null,
      isAuthenticated: Boolean(auth?.token),
      isAdmin: auth?.user?.role === "admin",
      login,
      logout,
      updateUser,
    }),
    [auth, login, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
