import { createContext, useContext, useState } from 'react';
import { login as loginApi, register as registerApi } from '../api/endpoints/auth.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const persist = (data) => {
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const login = async ({ email, password }) => {
    const data = await loginApi({ email, password });
    persist(data);
    return data.user;
  };

  const register = async ({ name, email, password, role }) => {
    const data = await registerApi({ name, email, password, role });
    persist(data);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    setUser(null);
  };

  // Called after actions that change the logged-in user's own record
  // (e.g. creating a company upgrades role/companyId) so the sidebar
  // reflects the change immediately without requiring a fresh login.
  const updateUser = (patch) => {
    const next = { ...user, ...patch };
    localStorage.setItem('user', JSON.stringify(next));
    setUser(next);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
