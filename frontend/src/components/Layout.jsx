import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const links = [
  { to: '/', label: 'Dashboard', icon: '🌿' },
  { to: '/dialysis', label: 'Dialysis', icon: '💧' },
  { to: '/medications', label: 'Medicines', icon: '💊' },
  { to: '/reports', label: 'Reports', icon: '📈' },
  { to: '/timeline', label: 'Timeline', icon: '🧭' },
  { to: '/admissions', label: 'Admissions', icon: '🧾' },
  { to: '/wellness', label: 'Wellness', icon: '🌸' },
  { to: '/profile', label: 'Profile', icon: '👤' },
];

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="md:w-64 md:min-h-screen md:border-r border-mint-100 dark:border-[#1a2a2a] bg-white/70 dark:bg-[#0f1818] backdrop-blur">
        <div className="p-5 flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-mint-400 to-aqua-400" />
          <div>
            <div className="font-semibold">My Health Diary</div>
            <div className="text-xs text-gray-500">Care that feels human.</div>
          </div>
        </div>
        <nav className="px-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm whitespace-nowrap transition ${
                  isActive
                    ? 'bg-gradient-to-r from-mint-100 to-aqua-100 dark:from-[#1a2a2a] dark:to-[#162626] text-mint-700 dark:text-mint-300 font-medium'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-mint-50 dark:hover:bg-[#142020]'
                }`}>
              <span>{l.icon}</span>{l.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:block p-4 mt-6">
          <button onClick={toggle} className="btn-ghost w-full text-left">{dark ? '☀️ Light mode' : '🌙 Dark mode'}</button>
          <button onClick={() => { logout(); nav('/login'); }} className="btn-ghost w-full text-left">↩ Logout</button>
          <div className="mt-4 text-xs text-gray-400">Signed in as<br/><span className="text-gray-600 dark:text-gray-300">{user?.email}</span></div>
        </div>
      </aside>
      <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full">{children}</main>
    </div>
  );
}
