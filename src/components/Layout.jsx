import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Map, FileWarning, Settings, LogOut, Sun, Moon, ShieldAlert } from 'lucide-react';

export default function Layout({ user, setUser, theme, toggleTheme }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Map, label: 'Live Map', path: '/map' },
    { icon: FileWarning, label: 'Reports', path: '/reports' },
    ...(user?.role === 'admin' ? [{ icon: ShieldAlert, label: 'Admin Console', path: '/admin' }] : []),
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={{ width: 240 }}
        animate={{ width: isSidebarOpen ? 240 : 80 }}
        className="glass z-20 hidden md:flex flex-col border-r border-r-gray-200 dark:border-r-white/10"
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-eco-400 to-eco-600 flex items-center justify-center text-white font-bold">
            E
          </div>
          {isSidebarOpen && (
            <motion.span 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="font-bold text-xl tracking-tight"
            >
              EnviroSense
            </motion.span>
          )}
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-eco-500/10 text-eco-600 dark:text-eco-400' 
                    : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5'
                }`
              }
            >
              <item.icon size={22} />
              {isSidebarOpen && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-white/10">
          <button 
            onClick={toggleTheme}
            className="flex items-center gap-4 px-4 py-3 w-full rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            {isSidebarOpen && <span>Theme</span>}
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-4 px-4 py-3 w-full rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute inset-0 bg-gradient-to-br from-eco-50/50 via-transparent to-blue-50/30 dark:from-eco-950/30 dark:to-blue-900/10 pointer-events-none" />
        <div className="p-6 md:p-10 max-w-7xl mx-auto relative z-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}