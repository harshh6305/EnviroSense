import React from 'react';
import { motion } from 'framer-motion';
import { USERS } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

export default function Login({ setUser }) {
  const navigate = useNavigate();

  const handleLogin = (role) => {
    setUser(USERS[role]);
    navigate('/dashboard');
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-50 dark:bg-dark-bg relative overflow-hidden">
      {/* Animated Background Blobs */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-0 left-0 w-96 h-96 bg-eco-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" 
      />
      <motion.div 
        animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" 
      />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-tr from-eco-500 to-teal-400 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-eco-500/30">
            E
          </div>
          <h1 className="text-3xl font-bold mb-2">EnviroSense</h1>
          <p className="text-gray-500 dark:text-gray-400">Environmental Intelligence System</p>
        </div>

        <div className="space-y-4">
          <p className="text-xs font-mono uppercase text-center text-gray-400 mb-4">Select Simulation Role</p>
          
          <button 
            onClick={() => handleLogin('citizen')}
            className="w-full group relative overflow-hidden rounded-xl p-4 border border-eco-200 dark:border-eco-900 hover:border-eco-500 transition-all bg-white dark:bg-white/5 hover:shadow-lg hover:shadow-eco-500/10"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-lg">Citizen User</span>
              <span className="text-xs bg-eco-100 dark:bg-eco-900/50 text-eco-700 dark:text-eco-300 px-2 py-1 rounded">Simulate</span>
            </div>
            <p className="text-sm text-gray-500 text-left mt-1">Report incidents, view local risks, earn badges.</p>
          </button>

          <button 
            onClick={() => handleLogin('admin')}
            className="w-full group relative overflow-hidden rounded-xl p-4 border border-blue-200 dark:border-blue-900 hover:border-blue-500 transition-all bg-white dark:bg-white/5 hover:shadow-lg hover:shadow-blue-500/10"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-lg">Authority Admin</span>
              <span className="text-xs bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">Simulate</span>
            </div>
            <p className="text-sm text-gray-500 text-left mt-1">Verify reports, manage zones, analyze data.</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
}