import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZONES } from '../data/mockData';
import { Wind, Droplets, Volume2, Trash2 } from 'lucide-react';

const HexZone = ({ zone, onClick }) => {
  // Determine color based on risk score
  const getColor = (score) => {
    if (score > 80) return 'fill-red-500/50 hover:fill-red-500/80 stroke-red-400';
    if (score > 50) return 'fill-orange-500/50 hover:fill-orange-500/80 stroke-orange-400';
    return 'fill-eco-500/30 hover:fill-eco-500/60 stroke-eco-400';
  };

  // Pseudo-random position for the grid effect
  const row = Math.floor(Math.random() * 5);
  const col = Math.floor(Math.random() * 8);

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: Math.random() * 0.5 }}
      onClick={() => onClick(zone)}
      className="cursor-pointer"
    >
      <circle 
        cx={100 + (col * 100) + (row % 2 * 50)} 
        cy={100 + (row * 85)} 
        r="40" 
        className={`${getColor(zone.riskScore)} transition-all duration-300 stroke-2`}
      />
      <text 
        x={100 + (col * 100) + (row % 2 * 50)} 
        y={100 + (row * 85)} 
        textAnchor="middle" 
        dy=".3em" 
        className="fill-white font-mono text-xs pointer-events-none"
      >
        {zone.riskScore}
      </text>
    </motion.g>
  );
};

export default function MapPage() {
  const [selectedZone, setSelectedZone] = useState(null);

  return (
    <div className="h-[calc(100vh-140px)] w-full relative rounded-3xl overflow-hidden glass border-0">
      {/* Map Controls */}
      <div className="absolute top-6 left-6 z-20 flex gap-2">
        {['Air', 'Water', 'Noise', 'Waste'].map(type => (
          <button key={type} className="bg-white/90 dark:bg-black/80 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur shadow-lg hover:bg-eco-500 hover:text-white transition-all">
            {type}
          </button>
        ))}
      </div>

      {/* The Visual "Map" */}
      <div className="w-full h-full bg-slate-900 relative">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#4ade80 1px, transparent 1px)', backgroundSize: '20px 20px' }} 
        />
        
        <svg className="w-full h-full">
          {ZONES.map((zone) => (
            <HexZone key={zone.id} zone={zone} onClick={setSelectedZone} />
          ))}
        </svg>
      </div>

      {/* Selected Zone Overlay */}
      <AnimatePresence>
        {selectedZone && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="absolute top-0 right-0 h-full w-80 glass border-l border-white/10 p-6 z-30"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Zone Analysis</h2>
              <button onClick={() => setSelectedZone(null)} className="text-gray-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-6">
              <div className="text-center p-6 bg-white/5 rounded-2xl">
                <div className="text-5xl font-mono font-bold mb-2 text-white">{selectedZone.riskScore}</div>
                <div className="text-xs uppercase tracking-widest text-gray-400">Risk Score</div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-2">Detailed Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="flex items-center gap-2"><Wind size={16}/> AQI</span>
                    <span className="font-mono text-yellow-400">{selectedZone.aqi}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="flex items-center gap-2"><TrendingUp size={16}/> Trend</span>
                    <span className={`font-mono ${selectedZone.trend === 'up' ? 'text-red-400' : 'text-eco-400'}`}>
                      {selectedZone.trend === 'up' ? 'Worsening' : 'Improving'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                <h5 className="text-blue-400 font-semibold mb-1 text-sm">Predictive Insight</h5>
                <p className="text-xs text-gray-300 leading-relaxed">
                  AI models predict a 15% increase in particulate matter over the next 48h due to forecasted stagnant wind conditions.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}