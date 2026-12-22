import { createContext, useContext, useMemo, useState } from 'react';
import api from '../api/client';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('ecom_user')); } catch { return null; } });
  const login = async (credentials) => { const { data } = await api.post('/auth/login', credentials); localStorage.setItem('ecom_token', data.token); localStorage.setItem('ecom_user', JSON.stringify(data.user)); setUser(data.user); };
  const register = async (details) => { const { data } = await api.post('/auth/register', details); localStorage.setItem('ecom_token', data.token); localStorage.setItem('ecom_user', JSON.stringify(data.user)); setUser(data.user); };
  const logout = () => { localStorage.removeItem('ecom_token'); localStorage.removeItem('ecom_user'); setUser(null); };
  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
