import { createContext, useContext, useEffect, useState } from 'react';
import { Auth } from '../api/services';

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('mhd_token');
    if (!token) { setLoading(false); return; }
    Auth.me()
      .then(({ user }) => setUser(user))
      .catch(() => localStorage.removeItem('mhd_token'))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const { token, user } = await Auth.login({ email, password });
    localStorage.setItem('mhd_token', token);
    setUser(user);
  };

  const register = async (name, email, password) => {
    const { token, user } = await Auth.register({ name, email, password });
    localStorage.setItem('mhd_token', token);
    setUser(user);
  };

  const logout = async () => {
    try { await Auth.logout(); } catch {}
    localStorage.removeItem('mhd_token');
    setUser(null);
  };

  return (
    <AuthCtx.Provider value={{ user, setUser, loading, login, register, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}
