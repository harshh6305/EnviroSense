import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, CheckCircle, TrendingUp, Activity } from 'lucide-react';
import { ANALYTICS_DATA, INCIDENTS } from '../data/mockData';

const StatCard = ({ title, value, sub, icon: Icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -5 }}
    className="glass p-6 rounded-3xl relative overflow-hidden"
  >
    <div className={`absolute top-0 right-0 p-4 opacity-10 ${color} text-white rounded-bl-3xl`}>
      <Icon size={64} />
    </div>
    <div className="relative z-10">
      <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${color} bg-opacity-20 text-current`}>
        <Icon size={24} />
      </div>
      <h3 className="text-gray-500 dark:text-gray-400 font-medium text-sm uppercase tracking-wider">{title}</h3>
      <div className="text-3xl font-bold mt-1 mb-2">{value}</div>
      <p className="text-sm text-gray-400">{sub}</p>
    </div>
  </motion.div>
);

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold mb-2">Overview</h1>
          <p className="text-gray-500 dark:text-gray-400">Environmental status and activity summary.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-mono bg-eco-100 dark:bg-eco-900/30 text-eco-700 dark:text-eco-400 px-3 py-1 rounded-full">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-eco-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-eco-500"></span>
          </span>
          System Operational
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Reports" value="1,284" sub="+12% from last week" icon={Activity} color="text-blue-500 bg-blue-500" delay={0.1} />
        <StatCard title="Verified" value="892" sub="72% Verification Rate" icon={CheckCircle} color="text-eco-500 bg-eco-500" delay={0.2} />
        <StatCard title="Active Hazards" value="34" sub="4 Critical Zones" icon={AlertTriangle} color="text-amber-500 bg-amber-500" delay={0.3} />
        <StatCard title="Avg Response" value="4.2h" sub="-1.5h improvement" icon={TrendingUp} color="text-purple-500 bg-purple-500" delay={0.4} />
      </div>

      {/* Analytics & Recent Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 glass p-6 rounded-3xl"
        >
          <h3 className="text-lg font-bold mb-6">Incident Trends</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_DATA}>
                <defs>
                  <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#888888" />
                <YAxis axisLine={false} tickLine={false} stroke="#888888" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderRadius: '12px', border: 'none' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="reports" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorReports)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.6 }}
           className="glass p-6 rounded-3xl flex flex-col"
        >
          <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
          <div className="space-y-4 flex-1 overflow-auto pr-2">
            {INCIDENTS.map((inc) => (
              <div key={inc.id} className="flex gap-4 p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                <div className={`w-2 h-full rounded-full ${
                  inc.severity === 'Critical' ? 'bg-red-500' : 
                  inc.severity === 'High' ? 'bg-orange-500' : 'bg-blue-500'
                }`} />
                <div>
                  <h4 className="font-semibold text-sm group-hover:text-eco-500 transition-colors">{inc.type} Incident</h4>
                  <p className="text-xs text-gray-500">{inc.location} • {inc.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}