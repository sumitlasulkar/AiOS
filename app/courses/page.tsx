"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, query, where, getCountFromServer } from "firebase/firestore";
import { BarChart3, MessageSquare, FileText, Users, Activity, ShieldCheck, Zap } from "lucide-react";
import { motion, Variants } from "framer-motion"; // <-- Variants IMPORT KIYA
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from "recharts";

// TypeScript FIX: Added explicitly typed Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function AnalyticsPage() {
  const { user, loading: authLoading } = useAuth();
  
  const [stats, setStats] = useState({
    posts: 0,
    messages: 0,
    groups: 0,
    followers: 0,
  });
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      if (!user?.uid) return;
      setIsFetching(true);

      try {
        const qPosts = query(collection(db, "posts"), where("author_id", "==", user.uid));
        const snapPosts = await getCountFromServer(qPosts);
        
        const qMessages = query(collection(db, "messages"), where("senderId", "==", user.uid));
        const snapMessages = await getCountFromServer(qMessages);

        const qGroups = query(collection(db, "chat_groups"), where("members", "array-contains", user.uid));
        const snapGroups = await getCountFromServer(qGroups);

        setStats({
          posts: snapPosts.data().count,
          messages: snapMessages.data().count,
          groups: snapGroups.data().count,
          followers: 0,
        });

      } catch (error) {
        console.error("Error fetching analytics:", error);
      } finally {
        setIsFetching(false);
      }
    };

    if (!authLoading) {
      fetchAnalytics();
    }
  }, [user, authLoading]);

  // Generate dynamic chart data based on real stats
  const areaData = [
    { day: 'Mon', activity: Math.max(2, Math.floor(stats.messages * 0.1)) },
    { day: 'Tue', activity: Math.max(5, Math.floor(stats.messages * 0.3)) },
    { day: 'Wed', activity: Math.max(3, Math.floor(stats.posts * 0.5)) },
    { day: 'Thu', activity: Math.max(8, Math.floor(stats.messages * 0.6)) },
    { day: 'Fri', activity: Math.max(12, Math.floor(stats.posts + stats.messages * 0.4)) },
    { day: 'Sat', activity: Math.max(15, stats.messages + stats.posts) },
    { day: 'Sun', activity: stats.messages + stats.posts + stats.groups }, // Current Peak
  ];

  const radarData = [
    { subject: 'Signals (Posts)', A: stats.posts || 10, fullMark: 100 },
    { subject: 'Comms (Msgs)', A: stats.messages || 10, fullMark: 100 },
    { subject: 'Squads', A: (stats.groups * 10) || 10, fullMark: 100 },
    { subject: 'Reputation', A: Math.min(((stats.posts * 10) + (stats.messages * 2)), 100) || 20, fullMark: 100 },
    { subject: 'Stealth', A: 85, fullMark: 100 }, 
  ];

  if (authLoading || isFetching) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="relative">
          <Activity className="w-12 h-12 text-cyan-500 animate-spin absolute" />
          <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  const aiosScore = (stats.posts * 10) + (stats.messages * 2) + (stats.groups * 50);

  return (
    <motion.div 
      variants={containerVariants} 
      initial="hidden" 
      animate="show" 
      className="max-w-6xl mx-auto pb-20"
    >
      
      {/* HEADER */}
      <motion.div variants={itemVariants} className="mb-8 border-b border-slate-800 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-500 uppercase italic flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-cyan-400" /> Agent Telemetry
          </h1>
          <p className="text-slate-400 mt-2 font-medium tracking-wide">
            Real-time analytics, neural matrices, and performance metrics.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.2)]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Live Sync Active</span>
        </div>
      </motion.div>

      {/* TOP METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        <motion.div variants={itemVariants} className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-xl relative overflow-hidden group hover:border-cyan-500/50 transition-all">
          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-20 transition-opacity"><FileText className="w-32 h-32 text-cyan-400" /></div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 relative z-10">Signals Deployed</p>
          <p className="text-4xl font-black text-white relative z-10">{stats.posts}</p>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded w-fit relative z-10 border border-cyan-500/20">
            <Activity className="w-3 h-3" /> Community Posts
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-xl relative overflow-hidden group hover:border-purple-500/50 transition-all">
          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-20 transition-opacity"><MessageSquare className="w-32 h-32 text-purple-400" /></div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 relative z-10">Intel Transmitted</p>
          <p className="text-4xl font-black text-white relative z-10">{stats.messages}</p>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-purple-400 bg-purple-500/10 px-2 py-1 rounded w-fit relative z-10 border border-purple-500/20">
            <Zap className="w-3 h-3" /> Secure Messages
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-xl relative overflow-hidden group hover:border-amber-500/50 transition-all">
          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-20 transition-opacity"><Users className="w-32 h-32 text-amber-400" /></div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 relative z-10">Squads Joined</p>
          <p className="text-4xl font-black text-white relative z-10">{stats.groups}</p>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-1 rounded w-fit relative z-10 border border-amber-500/20">
            <ShieldCheck className="w-3 h-3" /> Active Comm-Links
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-linear-to-br from-cyan-600/20 to-purple-800/20 backdrop-blur-xl border border-cyan-500/40 p-6 rounded-3xl shadow-[0_0_30px_rgba(34,211,238,0.15)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl"></div>
          <p className="text-xs font-bold text-cyan-200 uppercase tracking-widest mb-1 relative z-10">AiOS Reputation</p>
          <p className="text-4xl font-black text-cyan-400 relative z-10 drop-shadow-md">
            {aiosScore} <span className="text-lg text-cyan-500 ml-1">XP</span>
          </p>
          <div className="mt-4 w-full h-2 bg-black/50 rounded-full overflow-hidden border border-cyan-500/20 relative z-10">
            <div className="h-full bg-linear-to-r from-cyan-400 to-purple-500 w-3/4 shadow-[0_0_15px_rgba(34,211,238,0.8)] relative">
               <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* CHARTS SECTION (Powered by Recharts) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* AREA CHART */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-xl">
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" /> Network Activity Trend (7 Days)
          </h3>
          <div className="h-75 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#22d3ee', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="activity" stroke="#22d3ee" strokeWidth={3} fillOpacity={1} fill="url(#colorActivity)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* RADAR CHART (Agent Profile Matrix) */}
        <motion.div variants={itemVariants} className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-xl flex flex-col">
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-purple-400" /> Agent Skill Matrix
          </h3>
          <div className="flex-1 min-h-62.5 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Agent Stats" dataKey="A" stroke="#a855f7" strokeWidth={2} fill="#a855f7" fillOpacity={0.4} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#a855f7' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}