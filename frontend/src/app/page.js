"use client";

import { useState, useEffect, useRef } from 'react';
import { Activity, Plus, Server, CheckCircle2, XCircle, Clock, Trash2, LineChart as LineChartIcon, BrainCircuit, Globe, MapPin, ShieldAlert, Play, Pause, Download, LogOut, AlertTriangle, Info, Zap, ArrowRight, ActivityIcon, Network, ChevronRight } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// --- MOCK DATA FOR ENTERPRISE UI SECTIONS ---
const MOCK_INCIDENTS = [
  { id: 1, type: 'CRITICAL', service: 'Payment API', msg: 'Connection timeout to primary DB cluster', time: 'Just now' },
  { id: 2, type: 'WARNING', service: 'Auth Service', msg: 'Spike in invalid token requests', time: '2m ago' },
  { id: 3, type: 'RECOVERY', service: 'User Service', msg: 'Latency returned to normal (<200ms)', time: '15m ago' },
  { id: 4, type: 'INFO', service: 'API Gateway', msg: 'Auto-scaled to 12 instances', time: '1h ago' },
];

export default function App() {
  const [view, setView] = useState('landing'); // 'landing', 'login', 'dashboard'

  if (view === 'landing') return <LandingPage onNavigate={setView} />;
  if (view === 'login') return <LoginScreen onLogin={() => setView('dashboard')} onBack={() => setView('landing')} />;
  return <EnterpriseDashboard onLogout={() => setView('landing')} />;
}

function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-[#050508] text-white font-sans selection:bg-blue-500/30 overflow-hidden relative">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none"></div>

      <nav className="border-b border-white/5 bg-black/20 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <ActivityIcon size={18} className="text-white" />
            </div>
            <span className="font-bold text-2xl tracking-tight">Pulse</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#docs" className="hover:text-white transition-colors">Documentation</a>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('login')} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Sign In</button>
            <button onClick={() => onNavigate('login')} className="bg-white text-black hover:bg-gray-200 px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)]">Get Started</button>
          </div>
        </div>
      </nav>

      <div className="max-w-[1200px] mx-auto px-6 pt-32 pb-24 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span> Pulse V2 is now live
          </div>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-[1.1]">
            Absolute Visibility.<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Zero Configuration.</span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            The enterprise-grade observability platform that detects downtime, tracks P99 latency, and generates AI post-mortems before your customers even notice.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => onNavigate('login')} className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 px-8 rounded-full transition-all shadow-[0_0_30px_rgba(79,70,229,0.4)] hover:shadow-[0_0_40px_rgba(79,70,229,0.6)] transform hover:-translate-y-1 flex items-center justify-center gap-2">
              Start Monitoring Free <ArrowRight size={18} />
            </button>
            <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-4 px-8 rounded-full transition-all flex items-center justify-center gap-2">
              Book a Demo
            </button>
          </div>
        </motion.div>
      </div>

      <div id="features" className="max-w-[1200px] mx-auto px-6 py-24 relative z-10 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Engineered for Scale</h2>
          <p className="text-gray-400 max-w-xl mx-auto">Drop legacy tools. Pulse provides everything a modern SRE team needs in a single, beautiful dashboard.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <Globe className="text-blue-400" size={32} />, title: "Global Node Routing", desc: "Simulate pings from US-East, EU-Central, and Asia-South to track geographic latency overhead." },
            { icon: <BrainCircuit className="text-purple-400" size={32} />, title: "AI Post-Mortems", desc: "Instantly generate root-cause analysis reports when services recover, saving hours of debugging." },
            { icon: <Zap className="text-yellow-400" size={32} />, title: "Z-Score Anomalies", desc: "Advanced distributed queues detect micro-latency spikes long before an actual outage occurs." },
            { icon: <ShieldAlert className="text-red-400" size={32} />, title: "Deep Body Assertions", desc: "Don't just check status codes. We parse JSON payloads to ensure your API returns the correct data." },
            { icon: <Server className="text-emerald-400" size={32} />, title: "Distributed Webhooks", desc: "Integrate instantly with Slack, PagerDuty, or custom pipelines with millisecond latency." },
            { icon: <LineChartIcon className="text-indigo-400" size={32} />, title: "P99 Telemetry", desc: "Track P50, P90, and P99 metrics with massive WebGL charts and real-time socket streams." },
          ].map((feat, i) => (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} key={i} className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl hover:bg-white/[0.05] transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">{feat.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <footer className="border-t border-white/5 bg-black/40 py-12 text-center text-sm text-gray-500 relative z-10">
        <p>© 2026 Pulse Observability Inc. All rights reserved.</p>
        <p className="mt-2">Built for enterprise reliability.</p>
      </footer>
    </div>
  );
}

function LoginScreen({ onLogin, onBack }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-[#050508] flex items-center justify-center p-4 text-white overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-card w-full max-w-md p-10 rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(37,99,235,0.1)] relative z-10 bg-white/[0.02] backdrop-blur-2xl"
      >
        <button onClick={onBack} className="absolute top-6 left-6 text-gray-500 hover:text-white transition-colors" title="Back to Home">
          <ArrowRight className="rotate-180" size={20} />
        </button>

        <div className="text-center mb-10">
          <motion.div
            animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <div className="w-16 h-16 rounded-full border border-blue-500/30 flex items-center justify-center bg-blue-500/10 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
              <Activity className="text-blue-400" size={32} />
            </div>
          </motion.div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Pulse Observability</h1>
          <p className="text-gray-400 mt-2 text-sm tracking-wide">Enterprise API Intelligence</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-6">
          <div className="space-y-4">
            {!isLogin && (
              <>
                <input type="text" required placeholder="Full Name" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600" />
                <input type="text" required placeholder="Organization Name" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600" />
              </>
            )}
            <input type="email" required placeholder="Work Email" defaultValue={isLogin ? "admin@enterprise.com" : ""} className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600" />
            <input type="password" required placeholder="Password" defaultValue={isLogin ? "••••••••" : ""} className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600" />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 px-4 rounded-xl transition-all shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] transform hover:-translate-y-0.5">
            {isLogin ? "Authenticate Access" : "Create Workspace"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button type="button" onClick={() => setIsLogin(!isLogin)} className="text-sm text-gray-500 hover:text-white transition-colors">
            {isLogin ? "Don't have an account? Sign up here." : "Already have an account? Sign in."}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

function EnterpriseDashboard({ onLogout }) {
  const [endpoints, setEndpoints] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEndpoint, setNewEndpoint] = useState({ name: '', url: '', method: 'GET', environment: 'Production', expected_status: 200, expected_keyword: '', headers: '{}', body: '', webhook_url: '' });
  const [selectedEndpoint, setSelectedEndpoint] = useState(null);
  const [endpointLogs, setEndpointLogs] = useState([]);
  const [aiInsight, setAiInsight] = useState("");
  const [isGeneratingInsight, setIsGeneratingInsight] = useState(false);
  const [feed, setFeed] = useState(MOCK_INCIDENTS);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [cmdSearch, setCmdSearch] = useState('');

  useEffect(() => {
    fetchEndpoints();
    const interval = setInterval(fetchEndpoints, 10000);

    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
      if (e.key === 'Escape') setIsCommandPaletteOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
    }
  }, []);

  // Live Graph Polling for the Details Modal
  useEffect(() => {
    if (!selectedEndpoint) return;
    const fetchLogs = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/endpoints/${selectedEndpoint.id}/logs?limit=50`);
        const logs = await res.json();
        setEndpointLogs(logs.reverse().map(log => ({
          time: new Date(log.created_at + 'Z').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          latency: Math.round(log.response_time_ms || 0),
          success: log.is_success,
          error_message: log.error_message
        })));
      } catch (e) {}
    };
    
    const interval = setInterval(fetchLogs, 5000); // 5s graph update
    return () => clearInterval(interval);
  }, [selectedEndpoint?.id]);

  const fetchEndpoints = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/endpoints`);
      const data = await res.json();
      const endpointsWithLogs = await Promise.all(
        data.map(async (ep) => {
          const logRes = await fetch(`${API_BASE_URL}/endpoints/${ep.id}/logs?limit=30`);
          const logs = await logRes.json();
          return { ...ep, latestLog: logs[0] || null, heatmapLogs: logs.reverse() };
        })
      );
      setEndpoints(endpointsWithLogs);

      // Inject real errors into the mock incident feed dynamically
      const failing = endpointsWithLogs.filter(ep => ep.is_active && ep.latestLog && !ep.latestLog.is_success);
      if (failing.length > 0) {
        setFeed(prev => {
          const newEvent = { id: Date.now(), type: 'CRITICAL', service: failing[0].name, msg: `Health check failed: ${failing[0].latestLog.error_message || 'Unknown error'}`, time: 'Just now' };
          return [newEvent, ...prev].slice(0, 8);
        });
      }
    } catch (error) { }
  };

  const handleAddEndpoint = async (e) => {
    e.preventDefault();
    try {
      try { JSON.parse(newEndpoint.headers || "{}"); } catch { alert("Invalid JSON headers!"); return; }
      await fetch(`${API_BASE_URL}/endpoints`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newEndpoint) });
      setIsModalOpen(false);
      setNewEndpoint({ name: '', url: '', method: 'GET', environment: 'Production', expected_status: 200, expected_keyword: '', headers: '{}', body: '', webhook_url: '' });
      fetchEndpoints();
    } catch (error) { }
  };

  const openEndpointDetails = async (ep) => {
    setSelectedEndpoint(ep);
    try {
      const res = await fetch(`${API_BASE_URL}/endpoints/${ep.id}/logs?limit=50`);
      const logs = await res.json();
      setEndpointLogs(logs.reverse().map(log => ({
        time: new Date(log.created_at + 'Z').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        latency: Math.round(log.response_time_ms || 0),
        success: log.is_success,
        error_message: log.error_message
      })));
    } catch (error) { }
  };

  const handleChaosInjection = async (ep) => {
    try {
      await fetch(`${API_BASE_URL}/endpoints/${ep.id}/chaos`, { method: 'POST' });
      openEndpointDetails(ep);
      fetchEndpoints();
    } catch (error) { }
  };

  const handleToggleEndpoint = async (e, id) => {
    e.stopPropagation();
    try {
      await fetch(`${API_BASE_URL}/endpoints/${id}/toggle`, { method: 'PUT' });
      fetchEndpoints();
    } catch (error) {}
  };

  const handleDeleteEndpoint = async (e, id) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this monitor?')) {
      try {
        await fetch(`${API_BASE_URL}/endpoints/${id}`, { method: 'DELETE' });
        if (selectedEndpoint && selectedEndpoint.id === id) setSelectedEndpoint(null);
        fetchEndpoints();
      } catch (error) {}
    }
  };

  const handleExportCSV = () => {
    if (!selectedEndpoint || !endpointLogs.length) return;
    const headers = "Time,Status,Latency(ms),Error Message\n";
    const rows = endpointLogs.map(l => `${l.time},${l.success ? 'OK' : 'FAIL'},${l.latency},"${l.error_message || ''}"`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedEndpoint.name.replace(/\s+/g, '_')}_telemetry.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const generateAIInsight = () => {
    setIsGeneratingInsight(true);
    setTimeout(() => {
      const isFailing = endpointLogs.some(l => !l.success);
      setAiInsight({
        status: isFailing ? "CRITICAL" : "OPTIMAL",
        message: isFailing 
          ? "Root Cause Detected: Database connection pool saturation on eu-west node." 
          : "SLA maintained. Service is operating at peak efficiency.",
        metrics: isFailing 
          ? ["Latency increased by 430%", "CPU spiked to 94%", "Probable cause: Database bottleneck (92% confidence)"]
          : ["Latency stable", "CPU at 42%", "No bottlenecks detected"],
        impact: isFailing
          ? { users: "18,400", revenue: "$4,200/hr", conversion: "Drops by 18%" }
          : null
      });
      setIsGeneratingInsight(false);
    }, 1500);
  };

  const activeCount = endpoints.filter(ep => ep.is_active).length;
  const healthyCount = endpoints.filter(ep => ep.is_active && ep.latestLog?.is_success).length;
  const failingCount = activeCount - healthyCount;
  const slaScore = activeCount === 0 ? "0.00" : ((healthyCount / activeCount) * 100).toFixed(2);

  // P99 Analytics
  const sortedLatencies = endpointLogs.filter(l => l.success).map(l => l.latency).sort((a, b) => a - b);
  const p99 = sortedLatencies.length > 0 ? sortedLatencies[Math.floor(sortedLatencies.length * 0.99)] : "--";
  const p90 = sortedLatencies.length > 0 ? sortedLatencies[Math.floor(sortedLatencies.length * 0.90)] : "--";
  const p50 = sortedLatencies.length > 0 ? sortedLatencies[Math.floor(sortedLatencies.length * 0.50)] : "--";

  // Sparkline mock data
  const sparklineData = Array.from({ length: 10 }, () => ({ value: Math.random() * 100 + 50 }));

  return (
    <div className="min-h-screen bg-[#050508] text-white font-sans selection:bg-blue-500/30 overflow-hidden relative pb-20">
      {/* Abstract Background Elements */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/10 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Top Navigation */}
      <nav className="border-b border-white/5 bg-black/20 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <ActivityIcon size={18} className="text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Pulse<span className="font-light text-gray-400">Enterprise</span></span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-gray-300">System Operational</span>
            </div>
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <div className="w-8 h-8 rounded-full bg-blue-900/50 border border-blue-500/30 flex items-center justify-center text-sm font-bold text-blue-400">A</div>
              <button onClick={onLogout} className="text-gray-500 hover:text-white transition-colors"><LogOut size={18} /></button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto px-6 pt-8">

        {/* 1. Executive Metrics Header */}
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-semibold mb-1 text-white/90">Global Infrastructure Overview</h2>
            <p className="text-gray-400 text-sm">Real-time observability and telemetry telemetry</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black hover:bg-gray-200 px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.15)]"
          >
            <Plus size={18} /> Deploy Monitor
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Active Services", value: activeCount, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
            { label: "Global SLA", value: `${slaScore}%`, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
            { label: "Apdex Score", value: activeCount ? "0.94" : "0.00", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
            { label: "Critical Incidents", value: failingCount, color: failingCount > 0 ? "text-red-400" : "text-gray-400", bg: failingCount > 0 ? "bg-red-500/10" : "bg-gray-500/10", border: failingCount > 0 ? "border-red-500/20" : "border-gray-500/20" },
          ].map((stat, i) => (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} key={i} className="bg-white/[0.02] backdrop-blur-md border border-white/5 rounded-2xl p-5 hover:bg-white/[0.04] transition-colors group">
              <p className="text-gray-400 text-sm font-medium mb-3">{stat.label}</p>
              <div className="flex items-end justify-between">
                <h3 className={`text-4xl font-bold ${stat.color}`}>{stat.value}</h3>
                <div className="w-20 h-10 opacity-50 group-hover:opacity-100 transition-opacity">
                  <ResponsiveContainer width="100%" height="100%"><AreaChart data={sparklineData}><Area type="monotone" dataKey="value" stroke="currentColor" fill="currentColor" className={stat.color} strokeWidth={2} fillOpacity={0.2} /></AreaChart></ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">

            {/* 3. Intelligent Dependency Map */}
            <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
              
              {(() => {
                const failingEndpoint = endpoints.find(ep => ep.is_active && ep.latestLog && !ep.latestLog.is_success);
                const isFailingMap = !!failingEndpoint;
                const rootCauseIdx = isFailingMap ? 2 : -1;
                const mapNodes = ['Frontend UI', 'API Gateway', 'Auth Service', 'Payment API', 'Database Cluster'];
                
                return (
                  <>
                    <div className="flex justify-between items-end mb-8">
                      <div>
                        <h3 className="text-lg font-semibold flex items-center gap-2"><Network size={18} className="text-purple-400" /> Intelligent Dependency Map</h3>
                        <p className="text-sm text-gray-400 mt-1">Live service graph & blast radius analyzer</p>
                      </div>
                      {isFailingMap && (
                        <div className="text-right">
                          <span className="inline-block bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-lg text-xs font-bold mb-1 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                            Blast Radius Detected
                          </span>
                          <p className="text-[10px] text-gray-400 font-medium">Impacting 2 downstream services • 18,400 users affected</p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between px-2 py-4 bg-black/40 rounded-2xl border border-white/5 relative overflow-x-auto custom-scrollbar">
                      {mapNodes.map((node, i) => {
                        const isRootCause = i === rootCauseIdx;
                        const isImpacted = i > rootCauseIdx && rootCauseIdx !== -1;
                        const isHealthy = rootCauseIdx === -1 || i < rootCauseIdx;

                        let ringColor = isHealthy ? 'border-emerald-500/50' : (isRootCause ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]' : 'border-yellow-500/50');
                        let bgColor = isHealthy ? 'bg-emerald-500/10 text-emerald-400' : (isRootCause ? 'bg-red-500/20 text-red-400 animate-pulse' : 'bg-yellow-500/10 text-yellow-400');
                        let icon = isHealthy ? <CheckCircle2 size={16}/> : (isRootCause ? <XCircle size={16}/> : <AlertTriangle size={16}/>);

                        return (
                          <div key={node} className="flex items-center min-w-[120px]">
                            <div className={`flex flex-col items-center justify-center w-28 h-20 rounded-2xl border-2 ${ringColor} ${bgColor} transition-all duration-500 z-10 shrink-0`}>
                              <div className="mb-2">{icon}</div>
                              <span className="text-[10px] font-bold text-center px-1 leading-tight">{node}</span>
                            </div>
                            
                            {i < mapNodes.length - 1 && (
                              <div className="flex-1 flex items-center justify-center min-w-[30px] md:min-w-[40px] relative z-0">
                                <div className={`h-[2px] w-full ${isRootCause || (isImpacted && i !== mapNodes.length - 1) ? 'bg-red-500/50' : 'bg-emerald-500/30'}`}></div>
                                <ChevronRight size={16} className={`absolute ${isRootCause || (isImpacted && i !== mapNodes.length - 1) ? 'text-red-500 animate-pulse' : 'text-emerald-500'}`} />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </>
                )
              })()}
            </div>

            {/* 5. Monitoring Grid */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Server size={18} className="text-blue-400" /> Microservices Fleet</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AnimatePresence>
                  {endpoints.map((ep) => (
                    <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} key={ep.id} onClick={() => openEndpointDetails(ep)} className={`bg-black/40 border ${!ep.is_active ? 'border-gray-500/50 opacity-60' : (ep.latestLog?.is_success ? 'border-white/5 hover:border-blue-500/50' : 'border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.15)]')} rounded-2xl p-5 cursor-pointer backdrop-blur-sm group transition-all`}>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className={`font-bold flex items-center gap-2 ${ep.is_active ? 'text-white/90' : 'text-gray-500'}`}>
                            <span className={`w-2 h-2 rounded-full ${!ep.is_active ? 'bg-gray-600' : (ep.latestLog?.is_success ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]' : 'bg-red-500 animate-pulse')}`}></span>
                            {ep.name} {ep.is_active ? '' : '(Paused)'}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1 truncate max-w-[200px]">{ep.url}</p>
                        </div>
                        <div className="flex gap-2 items-center">
                          <button onClick={(e) => handleToggleEndpoint(e, ep.id)} className="text-gray-500 hover:text-white p-1 rounded transition-colors" title={ep.is_active ? "Pause Monitor" : "Resume Monitor"}>
                            {ep.is_active ? <Pause size={14}/> : <Play size={14}/>}
                          </button>
                          <button onClick={(e) => handleDeleteEndpoint(e, ep.id)} className="text-gray-500 hover:text-red-500 p-1 rounded transition-colors" title="Delete Monitor">
                            <Trash2 size={14}/>
                          </button>
                          <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-md border ${ep.method === 'GET' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-purple-500/10 text-purple-400 border-purple-500/20'}`}>{ep.method}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-white/5">
                        <div>
                          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Latency</p>
                          <p className="font-mono text-sm">{ep.latestLog?.response_time_ms ? `${Math.round(ep.latestLog.response_time_ms)}ms` : '--'}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Status</p>
                          <p className={`font-mono text-sm ${ep.latestLog?.is_success ? 'text-green-400' : 'text-red-400'}`}>{ep.latestLog?.status_code || 'ERR'}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Payload</p>
                          <p className="text-sm">{ep.latestLog?.payload_size_bytes ? `${(ep.latestLog.payload_size_bytes / 1024).toFixed(1)} KB` : '--'}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">SSL Cert</p>
                          <p className={`font-mono text-sm ${ep.latestLog?.ssl_expiry_days ? (ep.latestLog.ssl_expiry_days < 30 ? 'text-orange-400' : 'text-green-400') : 'text-gray-500'}`}>{ep.latestLog?.ssl_expiry_days ? `${ep.latestLog.ssl_expiry_days}d` : 'N/A'}</p>
                        </div>
                      </div>
                      {ep.heatmapLogs && ep.heatmapLogs.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-white/5">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] text-gray-500 uppercase tracking-wider">Uptime History (Last 30)</span>
                            <span className="text-[10px] text-gray-500">{ep.heatmapLogs.filter(l => l.is_success).length}/{ep.heatmapLogs.length} OK</span>
                          </div>
                          <div className="flex gap-[2px] w-full">
                            {ep.heatmapLogs.map((log, idx) => (
                              <div key={idx} className={`flex-1 h-6 rounded-[2px] ${log.is_success ? 'bg-emerald-500/80 hover:bg-emerald-400' : 'bg-red-500/80 hover:bg-red-400'} cursor-help transition-colors`} title={`${new Date(log.created_at + 'Z').toLocaleTimeString()}: ${log.is_success ? 'OK' : 'Failed'}`}></div>
                            ))}
                            {Array.from({ length: Math.max(0, 30 - ep.heatmapLogs.length) }).map((_, idx) => (
                              <div key={`empty-${idx}`} className="flex-1 h-6 rounded-[2px] bg-white/5"></div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {endpoints.length === 0 && (
                  <div className="col-span-2 py-12 border border-dashed border-white/10 rounded-2xl text-center text-gray-500 bg-white/[0.01]">
                    No endpoints configured. Deploy a monitor to begin telemetry.
                  </div>
                )}
              </div>
            </div>

            {/* 6. Live Terminal Console */}
            <div className="bg-[#050508] border border-white/10 rounded-2xl p-0 overflow-hidden font-mono shadow-[0_0_30px_rgba(0,0,0,0.5)] relative">
              <div className="bg-[#0f1117] border-b border-white/10 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500/80"></div><div className="w-3 h-3 rounded-full bg-yellow-500/80"></div><div className="w-3 h-3 rounded-full bg-green-500/80"></div></div>
                  <span className="text-xs text-gray-400 ml-2 font-sans tracking-wide">worker@pulse-core:~</span>
                </div>
                <div className="text-[10px] text-green-400 flex items-center gap-1 bg-green-500/10 px-2 py-0.5 rounded"><ActivityIcon size={10} /> STREAMING</div>
              </div>
              <div className="p-4 h-[250px] overflow-y-auto text-[11px] space-y-1.5 custom-scrollbar">
                {endpoints.map(ep => (ep.heatmapLogs || []).map(l => ({ ...l, epName: ep.name }))).flat().sort((a, b) => new Date(a.created_at) - new Date(b.created_at)).slice(-50).map((log, i) => (
                  <div key={i} className="flex gap-3 hover:bg-white/5 px-2 py-0.5 rounded transition-colors items-center">
                    <span className="text-gray-500">[{new Date(log.created_at + 'Z').toLocaleTimeString()}]</span>
                    <span className={log.is_success ? "text-blue-400" : "text-red-400"}>[INFO]</span>
                    <span className="text-purple-400">[{log.node_location || 'US-East'}]</span>
                    <span className="text-gray-300 flex-1 truncate">PING {log.epName} -&gt; {log.is_success ? "200 OK" : `ERR: ${log.error_message}`}</span>
                    <span className={log.response_time_ms > 500 ? "text-yellow-400" : "text-green-400"}>{Math.round(log.response_time_ms || 0)}ms</span>
                  </div>
                ))}
                {endpoints.length === 0 && <div className="text-gray-500 italic">Waiting for initial telemetry sequence...</div>}
                <div className="text-gray-400 animate-pulse mt-2">_</div>
              </div>
            </div>

          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">

            {/* 4. AI Insights Panel */}
            <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-3xl p-6 backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10"><BrainCircuit size={100} /></div>
              <h3 className="text-lg font-semibold mb-4 text-indigo-300 flex items-center gap-2"><Zap size={18} /> Copilot Analysis</h3>
              <div className="space-y-3 relative z-10">
                <div className="bg-black/40 border border-white/5 rounded-xl p-4 text-sm text-gray-300 leading-relaxed shadow-inner">
                  Analysis indicates persistent 120ms latency overhead from EU-Central nodes routing to US-East database. Consider deploying read-replicas in Frankfurt.
                </div>
                <button className="w-full bg-indigo-600/20 hover:bg-indigo-600/40 border border-indigo-500/30 text-indigo-300 text-xs font-bold py-2.5 rounded-xl transition-colors">
                  View Full Architecture Report
                </button>
              </div>
            </div>

            {/* 2. Live Incident Feed Panel */}
            <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-0 backdrop-blur-md overflow-hidden flex flex-col h-[400px]">
              <div className="p-5 border-b border-white/5 bg-black/20 flex justify-between items-center">
                <h3 className="text-lg font-semibold flex items-center gap-2"><AlertTriangle size={18} className="text-yellow-400" /> Event Stream</h3>
                <span className="flex items-center gap-1 text-[10px] text-green-400 font-medium uppercase tracking-wider bg-green-500/10 px-2 py-1 rounded"><div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div> Live</span>
              </div>
              <div className="p-4 flex-1 overflow-y-auto space-y-3 custom-scrollbar">
                <AnimatePresence>
                  {feed.map(event => (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} key={event.id} className="bg-black/30 border border-white/5 rounded-xl p-3 flex gap-3">
                      <div className={`mt-0.5 ${event.type === 'CRITICAL' ? 'text-red-500' : event.type === 'WARNING' ? 'text-yellow-500' : event.type === 'RECOVERY' ? 'text-green-500' : 'text-blue-500'}`}>
                        {event.type === 'CRITICAL' ? <XCircle size={16} /> : event.type === 'WARNING' ? <AlertTriangle size={16} /> : event.type === 'RECOVERY' ? <CheckCircle2 size={16} /> : <Info size={16} />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-white/90">{event.service}</span>
                          <span className="text-[10px] text-gray-500">{event.time}</span>
                        </div>
                        <p className="text-[11px] text-gray-400 leading-tight">{event.msg}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Detail Modal (Charts Section) */}
      <AnimatePresence>
        {selectedEndpoint && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="bg-[#0f1117] border border-white/10 rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-3 text-white">
                    <LineChartIcon className="text-blue-400" />
                    {selectedEndpoint.name} Telemetry
                  </h2>
                  <p className="text-gray-400 text-sm mt-1">{selectedEndpoint.url}</p>
                </div>
                <div className="flex items-center gap-4">
                  <button onClick={handleExportCSV} className="flex items-center gap-2 text-sm bg-white/5 hover:bg-white/10 text-gray-300 px-3 py-1.5 rounded-lg border border-white/10 transition-colors">
                    <Download size={14} /> Export CSV
                  </button>
                  <button onClick={() => setSelectedEndpoint(null)} className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 transition-colors"><XCircle size={20} /></button>
                </div>
              </div>

              <div className="p-8 overflow-y-auto flex-1">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">P50 Latency</p>
                    <p className="text-2xl font-bold text-white">{p50}<span className="text-sm font-normal text-gray-500 ml-1">ms</span></p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">P90 Latency</p>
                    <p className="text-2xl font-bold text-orange-300">{p90}<span className="text-sm font-normal text-gray-500 ml-1">ms</span></p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">P99 Latency</p>
                    <p className="text-2xl font-bold text-red-400">{p99}<span className="text-sm font-normal text-gray-500 ml-1">ms</span></p>
                  </div>
                </div>

                <div className="flex justify-between items-end mb-6">
                  <h3 className="font-semibold text-lg text-white">Latency Distribution (T=50 checks)</h3>
                  <div className="flex items-center gap-3">
                    <button onClick={() => handleChaosInjection(selectedEndpoint)} className="bg-red-600/20 text-red-400 text-xs px-4 py-2 rounded-lg font-bold border border-red-500/30 hover:bg-red-600/30 transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                      <Zap size={14} /> Inject Chaos
                    </button>
                    <button onClick={generateAIInsight} disabled={isGeneratingInsight} className="bg-indigo-600/20 text-indigo-400 text-xs px-4 py-2 rounded-lg font-bold border border-indigo-500/30 hover:bg-indigo-600/30 transition-colors flex items-center gap-2">
                      {isGeneratingInsight ? <span className="animate-pulse">Analyzing Pattern...</span> : <><BrainCircuit size={14} /> Generate AI Insight</>}
                    </button>
                  </div>
                </div>

                {aiInsight && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`mb-6 p-6 rounded-xl border ${aiInsight.status === 'CRITICAL' ? 'border-red-500/30 bg-red-500/10' : 'border-indigo-500/30 bg-indigo-500/10'} flex gap-4 items-start`}>
                    <BrainCircuit className={aiInsight.status === 'CRITICAL' ? 'text-red-400 mt-1' : 'text-indigo-400 mt-1'} size={24} />
                    <div className="flex-1">
                      <h4 className={`font-bold text-lg mb-1 ${aiInsight.status === 'CRITICAL' ? 'text-red-400' : 'text-indigo-300'}`}>AI Root Cause Engine</h4>
                      <p className="text-sm text-gray-300 leading-relaxed font-medium mb-4">{aiInsight.message}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="text-[10px] uppercase font-bold text-gray-500 mb-2 tracking-wider">System Telemetry</h5>
                          <ul className="space-y-1.5">
                            {aiInsight.metrics.map((m, i) => (
                              <li key={i} className="text-xs text-gray-300 flex items-center gap-2"><div className={`w-1.5 h-1.5 rounded-full ${aiInsight.status === 'CRITICAL' ? 'bg-red-400' : 'bg-indigo-400'}`}></div>{m}</li>
                            ))}
                          </ul>
                        </div>
                        
                        {aiInsight.impact && (
                          <div>
                            <h5 className="text-[10px] uppercase font-bold text-gray-500 mb-2 tracking-wider">Live Business Impact</h5>
                            <div className="grid grid-cols-2 gap-2">
                              <div className="bg-black/30 p-2 rounded-lg border border-white/5">
                                <div className="text-[10px] text-gray-500">Users Affected</div>
                                <div className="font-bold text-red-400">{aiInsight.impact.users}</div>
                              </div>
                              <div className="bg-black/30 p-2 rounded-lg border border-white/5">
                                <div className="text-[10px] text-gray-500">Revenue at Risk</div>
                                <div className="font-bold text-red-400">{aiInsight.impact.revenue}</div>
                              </div>
                              <div className="bg-black/30 p-2 rounded-lg border border-white/5 col-span-2">
                                <div className="text-[10px] text-gray-500">Checkout Conversion</div>
                                <div className="font-bold text-red-400">{aiInsight.impact.conversion}</div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {(() => {
                  const failures = endpointLogs.filter(l => !l.success);
                  if (failures.length > 0 && endpointLogs[endpointLogs.length - 1]?.success) {
                    const lastFailure = failures[failures.length - 1];
                    return (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 bg-red-900/10 border border-red-500/20 rounded-xl p-5 text-sm">
                        <h4 className="text-red-400 font-bold mb-3 flex items-center gap-2"><AlertTriangle size={16} /> Automated Incident Post-Mortem</h4>
                        <div className="space-y-2 text-gray-300">
                          <p><strong className="text-white">Incident Signature:</strong> {lastFailure.error_message || "Target service failed health assertion"}</p>
                          <p><strong className="text-white">Detection Time:</strong> {lastFailure.time}</p>
                          <p><strong className="text-white">Root Cause Analysis (AI):</strong> High probability of database connection exhaustion or network partition. Downstream API failed to return expected status code. Service has since recovered automatically.</p>
                        </div>
                      </motion.div>
                    );
                  }
                  return null;
                })()}

                <div className="h-[400px] w-full bg-black/20 rounded-2xl p-4 border border-white/5">
                  {endpointLogs.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={endpointLogs}>
                        <defs>
                          <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                        <XAxis dataKey="time" stroke="#666" tick={{ fontSize: 12 }} />
                        <YAxis stroke="#666" tick={{ fontSize: 12 }} unit="ms" />
                        <Tooltip contentStyle={{ backgroundColor: '#0f1117', borderColor: '#333', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }} itemStyle={{ color: '#60a5fa' }} />
                        <Area type="monotone" dataKey="latency" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorLatency)" activeDot={{ r: 8, fill: '#60a5fa', stroke: '#0f1117', strokeWidth: 2 }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : <div className="h-full flex items-center justify-center text-gray-500">Awaiting telemetry data sequence...</div>}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 z-50">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#0f1117] border border-white/10 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
              <h2 className="text-xl font-bold">Deploy New Monitor</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white"><XCircle size={20} /></button>
            </div>
            <form onSubmit={handleAddEndpoint} className="p-6 space-y-4">
              <input type="text" required placeholder="Service Name (e.g. Identity Provider)" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500" value={newEndpoint.name} onChange={e => setNewEndpoint({ ...newEndpoint, name: e.target.value })} />
              <input type="url" required placeholder="https://api.internal/v1/health" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500" value={newEndpoint.url} onChange={e => setNewEndpoint({ ...newEndpoint, url: e.target.value })} />
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Method</label>
                  <select className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" value={newEndpoint.method} onChange={e => setNewEndpoint({ ...newEndpoint, method: e.target.value })}>
                    <option>GET</option><option>POST</option><option>PUT</option><option>DELETE</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Expected Status</label>
                  <input type="number" required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" value={newEndpoint.expected_status} onChange={e => setNewEndpoint({ ...newEndpoint, expected_status: parseInt(e.target.value) })} />
                </div>
              </div>

              {(newEndpoint.method === 'POST' || newEndpoint.method === 'PUT') && (
                <div className="pt-2 border-t border-white/5">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Request Body (JSON)</label>
                  <textarea
                    placeholder='{"key": "value"}'
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-xs focus:outline-none focus:border-blue-500 transition-colors"
                    rows={3}
                    value={newEndpoint.body}
                    onChange={e => setNewEndpoint({ ...newEndpoint, body: e.target.value })}
                  />
                </div>
              )}

              <div className="pt-2 border-t border-white/5">
                <label className="block text-sm font-medium text-gray-300 mb-1">Alert Webhook URL (Optional)</label>
                <input type="url" placeholder="https://discord.com/api/webhooks/..." className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors text-sm" value={newEndpoint.webhook_url} onChange={e => setNewEndpoint({ ...newEndpoint, webhook_url: e.target.value })} />
                <p className="text-[10px] text-gray-500 mt-1">We will send an automated POST payload here if the API goes down.</p>
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full bg-white text-black hover:bg-gray-200 py-3 rounded-xl font-bold transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)]">Provision Monitor</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Command Palette (Ctrl+K) */}
      <AnimatePresence>
        {isCommandPaletteOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-start justify-center pt-[15vh]" onClick={() => setIsCommandPaletteOpen(false)}>
            <motion.div initial={{ scale: 0.95, y: -20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: -20 }} onClick={e => e.stopPropagation()} className="bg-[#0f1117] border border-white/10 rounded-2xl w-full max-w-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden">
              <div className="flex items-center px-4 border-b border-white/10">
                <ArrowRight className="text-gray-400" size={18} />
                <input autoFocus type="text" placeholder="Type a command or search services..." className="w-full bg-transparent px-4 py-4 text-white focus:outline-none placeholder:text-gray-500" value={cmdSearch} onChange={e => setCmdSearch(e.target.value)} />
                <span className="text-[10px] border border-white/10 rounded px-1.5 py-0.5 text-gray-500 bg-white/5">ESC</span>
              </div>
              <div className="p-2 custom-scrollbar max-h-[350px] overflow-y-auto">
                <div className="text-[10px] uppercase font-bold text-gray-500 px-3 py-2">Quick Actions</div>
                <div className="px-3 py-3 hover:bg-white/5 rounded-xl cursor-pointer flex items-center gap-3 text-sm text-gray-300 transition-colors" onClick={() => { setIsCommandPaletteOpen(false); setIsModalOpen(true); }}><Plus size={16} className="text-blue-400" /> Deploy Monitor</div>
                <div className="px-3 py-3 hover:bg-white/5 rounded-xl cursor-pointer flex items-center gap-3 text-sm text-gray-300 transition-colors" onClick={() => { setIsCommandPaletteOpen(false); onLogout(); }}><LogOut size={16} className="text-red-400" /> Authenticate Logout</div>

                {endpoints.length > 0 && <div className="text-[10px] uppercase font-bold text-gray-500 px-3 py-2 mt-4 border-t border-white/5 pt-4">Microservices Registry</div>}
                {endpoints.filter(ep => ep.name.toLowerCase().includes(cmdSearch.toLowerCase())).map(ep => (
                  <div key={ep.id} className="px-3 py-3 hover:bg-white/5 rounded-xl cursor-pointer flex justify-between items-center text-sm text-gray-300 transition-colors" onClick={() => { setIsCommandPaletteOpen(false); openEndpointDetails(ep); }}>
                    <div className="flex items-center gap-3"><Server size={16} className="text-indigo-400" /> {ep.name}</div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded ${ep.latestLog?.is_success ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>{ep.latestLog?.is_success ? 'HEALTHY' : 'OUTAGE'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global styles required for custom scrollbar */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
      `}} />
    </div>
  );
}
