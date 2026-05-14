"use client";
import { useState, useEffect } from 'react';
import { ActivityIcon, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export default function StatusPage() {
  const [endpoints, setEndpoints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEndpoints();
    const interval = setInterval(fetchEndpoints, 30000); // 30 sec refresh for public
    return () => clearInterval(interval);
  }, []);

  const fetchEndpoints = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/endpoints`);
      const data = await res.json();
      const endpointsWithLogs = await Promise.all(
        data.map(async (ep) => {
          const logRes = await fetch(`${API_BASE_URL}/endpoints/${ep.id}/logs?limit=60`);
          const logs = await logRes.json();
          return { ...ep, latestLog: logs[0] || null, history: logs.reverse() };
        })
      );
      setEndpoints(endpointsWithLogs);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-[#050508] flex items-center justify-center text-white font-mono animate-pulse">Loading system status...</div>;

  const activeCount = endpoints.filter(ep => ep.is_active).length;
  const healthyCount = endpoints.filter(ep => ep.is_active && ep.latestLog?.is_success).length;
  const isAllHealthy = activeCount > 0 && activeCount === healthyCount;

  return (
    <div className="min-h-screen bg-[#050508] text-white font-sans selection:bg-blue-500/30 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-900/20 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-24 relative z-10">
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <ActivityIcon size={18} className="text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Pulse<span className="font-light text-gray-400">Status</span></span>
          </div>
          <a href="/" className="text-sm text-gray-400 hover:text-white transition-colors border border-white/10 hover:border-white/30 rounded-full px-4 py-1.5">Go to App</a>
        </header>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`p-8 rounded-3xl mb-12 border flex items-center gap-5 ${isAllHealthy ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'}`}>
          {isAllHealthy ? <CheckCircle2 size={40} className="text-emerald-500" /> : <AlertTriangle size={40} className="text-yellow-500" />}
          <div>
            <h1 className="text-3xl font-bold">{isAllHealthy ? 'All Systems Operational' : 'Partial System Outage'}</h1>
            <p className={`text-sm mt-1 ${isAllHealthy ? 'text-emerald-500/70' : 'text-yellow-500/70'}`}>Last updated {new Date().toLocaleTimeString()}</p>
          </div>
        </motion.div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold mb-6 text-white/90">Service Uptime (Last 60 Checks)</h2>
          {endpoints.map((ep) => {
            const uptimePercent = ep.history.length > 0 
              ? ((ep.history.filter(l => l.is_success).length / ep.history.length) * 100).toFixed(1) 
              : '100.0';

            return (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={ep.id} className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl hover:bg-white/[0.04] transition-colors">
                <div className="flex justify-between items-end mb-4">
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${ep.latestLog?.is_success ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-red-500 animate-pulse'}`}></span>
                    <h3 className="font-bold text-lg">{ep.name}</h3>
                  </div>
                  <span className="font-mono text-sm text-emerald-400">{uptimePercent}% uptime</span>
                </div>
                
                <div className="flex gap-[2px] h-10 w-full mt-2">
                  {ep.history.map((log, idx) => (
                    <div key={idx} className={`flex-1 rounded-[1px] ${log.is_success ? 'bg-emerald-500' : 'bg-red-500'} opacity-80 hover:opacity-100 transition-opacity cursor-help`} title={`${new Date(log.created_at + 'Z').toLocaleString()} - ${Math.round(log.response_time_ms)}ms`}></div>
                  ))}
                  {Array.from({length: Math.max(0, 60 - ep.history.length)}).map((_, idx) => (
                    <div key={`empty-${idx}`} className="flex-1 rounded-[1px] bg-white/5"></div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-3 font-medium uppercase tracking-wider">
                  <span>60 checks ago</span>
                  <span>Today</span>
                </div>
              </motion.div>
            )
          })}
          {endpoints.length === 0 && (
            <div className="text-gray-500 text-center py-12 border border-dashed border-white/10 rounded-2xl">No monitored services available.</div>
          )}
        </div>

      </div>
    </div>
  )
}
