import { createContext, useContext, useEffect, useState } from 'react';
const T = createContext(null);
export const useTheme = () => useContext(T);
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem('mhd_theme') === 'dark');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('mhd_theme', dark ? 'dark' : 'light');
  }, [dark]);
  return <T.Provider value={{ dark, toggle: () => setDark(d => !d) }}>{children}</T.Provider>;
}
