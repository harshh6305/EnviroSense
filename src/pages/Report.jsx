import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, MapPin, Send, Check } from 'lucide-react';

export default function Report() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, send data here
  };

  if (submitted) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          className="w-24 h-24 bg-eco-500 rounded-full flex items-center justify-center text-white mb-6"
        >
          <Check size={48} />
        </motion.div>
        <h2 className="text-3xl font-bold mb-2">Report Submitted</h2>
        <p className="text-gray-500 max-w-md">Thank you for contributing to environmental safety. Your report ID is #TR-9928 and is being processed by our AI verification node.</p>
        <button onClick={() => {setSubmitted(false); setStep(1);}} className="mt-8 text-eco-500 hover:underline">Submit another</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">New Incident Report</h1>
        <p className="text-gray-500">Submit environmental hazards for immediate AI verification.</p>
      </div>

      <div className="glass p-8 rounded-3xl relative overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 h-1 bg-gray-200 dark:bg-white/10 w-full">
          <motion.div 
            animate={{ width: `${(step / 3) * 100}%` }} 
            className="h-full bg-eco-500"
          />
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
              <h3 className="text-xl font-semibold">1. Categorize the Issue</h3>
              <div className="grid grid-cols-2 gap-4">
                {['Air Pollution', 'Water Contamination', 'Noise Violation', 'Illegal Waste'].map((type) => (
                  <button type="button" key={type} className="h-24 rounded-xl border-2 border-dashed border-gray-300 dark:border-white/20 hover:border-eco-500 hover:bg-eco-500/5 transition-all font-medium text-gray-500 hover:text-eco-500 focus:ring-2 ring-eco-500 focus:outline-none">
                    {type}
                  </button>
                ))}
              </div>
              <div className="pt-4 flex justify-end">
                <button type="button" onClick={() => setStep(2)} className="bg-white dark:bg-white/10 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Next</button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
              <h3 className="text-xl font-semibold">2. Evidence & Details</h3>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Description</label>
                <textarea className="w-full bg-transparent border border-gray-300 dark:border-white/20 rounded-xl p-4 focus:border-eco-500 focus:ring-0 transition-colors" rows="3" placeholder="Describe what you see or smell..."></textarea>
              </div>

              <div className="border-2 border-dashed border-gray-300 dark:border-white/20 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
                <Camera size={32} className="mb-2" />
                <span className="text-sm">Upload Photo/Video Evidence</span>
              </div>

              <div className="pt-4 flex justify-between">
                <button type="button" onClick={() => setStep(1)} className="text-gray-500">Back</button>
                <button type="button" onClick={() => setStep(3)} className="bg-white dark:bg-white/10 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Next</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
              <h3 className="text-xl font-semibold">3. Location Confirmation</h3>
              
              <div className="h-48 bg-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#4ade80 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
                <div className="flex flex-col items-center text-eco-400">
                  <MapPin size={40} className="animate-bounce" />
                  <span className="font-mono text-sm mt-2">Lat: 24.892 • Lon: 89.221</span>
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button type="button" onClick={() => setStep(2)} className="text-gray-500">Back</button>
                <button type="submit" className="bg-eco-500 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-eco-500/30 hover:shadow-eco-500/50 hover:scale-105 transition-all flex items-center gap-2">
                  <Send size={18} /> Submit Report
                </button>
              </div>
            </motion.div>
          )}
        </form>
      </div>
    </div>
  );
}