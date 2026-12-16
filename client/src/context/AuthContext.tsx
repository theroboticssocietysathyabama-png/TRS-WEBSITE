import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import type { AdminUser } from '../types';
import { fetchCurrentSession, logoutUser } from '../services/authService';
import { setCsrfToken, purgeLegacyAuthStorage } from '../services/axiosInstance';

interface AuthContextType {
  admin: AdminUser | null;
  login: (user: AdminUser, csrfToken?: string) => void;
  logout: () => Promise<void>;
  isAdmin: boolean;
  authLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  admin: null,
  login: () => undefined,
  logout: async () => undefined,
  isAdmin: false,
  authLoading: true,
});

function isPrivilegedRole(role?: AdminUser['role']): boolean {
  return role === 'admin' || role === 'superadmin';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  // Hydrate authenticated session exclusively from server-verified HttpOnly cookie
  useEffect(() => {
    let active = true;
    purgeLegacyAuthStorage();

    fetchCurrentSession()
      .then((session) => {
        if (!active) return;
        if (session && isPrivilegedRole(session.role)) {
          setAdmin({
            email: session.email,
            name: session.name,
            role: session.role,
          });
        } else {
          setAdmin(null);
        }
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback((user: AdminUser, csrfToken?: string) => {
    purgeLegacyAuthStorage();
    if (!user || !user.email) {
      setCsrfToken(null);
      setAdmin(null);
      return;
    }
    if (csrfToken) {
      setCsrfToken(csrfToken);
    }
    setAdmin({
      email: user.email,
      name: user.name,
      role: user.role || 'admin',
    });
    setAuthLoading(false);
  }, []);

  const logout = useCallback(async () => {
    await logoutUser();
    setAdmin(null);
  }, []);

  // Stay in sync when axiosInstance clears auth on 401 responses
  useEffect(() => {
    const onAuthCleared = () => {
      setCsrfToken(null);
      setAdmin(null);
    };
    window.addEventListener('trs:auth-cleared', onAuthCleared);
    return () => window.removeEventListener('trs:auth-cleared', onAuthCleared);
  }, []);

  const isAdmin = Boolean(admin && isPrivilegedRole(admin.role));

  return (
    <AuthContext.Provider value={{ admin: isAdmin ? admin : null, login, logout, isAdmin, authLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
