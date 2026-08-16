import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { AdminUser } from '../types';

interface AuthContextType {
  admin: AdminUser | null;
  login: (user: AdminUser) => void;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
  admin: null,
  login: () => undefined,
  logout: () => undefined,
  isAdmin: false,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(() => {
    try {
      const raw = sessionStorage.getItem('trs_adm');
      return raw ? (JSON.parse(raw) as AdminUser) : null;
    } catch { return null; }
  });

  useEffect(() => {
    if (admin) {
      sessionStorage.setItem('trs_adm', JSON.stringify(admin));
      sessionStorage.setItem('trs_jwt', admin.token);
    } else {
      sessionStorage.removeItem('trs_adm');
      sessionStorage.removeItem('trs_jwt');
    }
  }, [admin]);

  const logout = () => setAdmin(null);

  return (
    <AuthContext.Provider value={{ admin, login: setAdmin, logout, isAdmin: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
