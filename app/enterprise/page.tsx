"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { 
  ShieldCheck, Lock, Activity, Settings, 
  Cpu, Zap, Fingerprint, Globe, Terminal, 
  ChevronRight, ArrowRight, MousePointer2 
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

// Framer Motion Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function EnterpriseFrontPage() {
  const { role } = useAuth();
  const [activeTab, setActiveTab] = useState<string | null>(null);

  // Restricted Access Logic
  if (role !== "admin") {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center text-center p-6">
        <div className="w-24 h-24 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center mb-6 animate-pulse">
          <Lock className="w-12 h-12 text-rose-500" />
        </div>
        <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">Clearance Required</h2>
        <p className="text-slate-500 mt-2 max-w-md uppercase font-bold text-[10px] tracking-[0.3em]">
          Enterprise clearance level 4 missing. Unauthorized access logged.
        </p>
      </div>
    );
  }

  return (
    <motion.div 
      variants={containerVariants} 
      initial="hidden" 
      animate="show" 
      className="max-w-6xl mx-auto pb-24"
    >
      {/* 🚀 ENTERPRISE HERO SECTION */}
      <motion.div variants={itemVariants} className="relative mb-16 text-center md:text-left">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full mb-4">
              <Zap className="w-3 h-3 text-amber-500" />
              <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest">v4.0 Enterprise Suite</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase italic leading-none">
              AiOS <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-500">Enterprise</span>
            </h1>
            <p className="text-slate-400 mt-4 text-lg font-medium tracking-wide max-w-xl">
              Central command for tactical infrastructure, decentralized authentication, and global security policies.
            </p>
          </div>
          
          <div className="hidden md:grid grid-cols-2 gap-4">
             <div className="p-4 bg-slate-900/50 border border-white/5 rounded-2xl">
                <p className="text-[10px] font-bold text-slate-500 uppercase mb-1 tracking-widest">Server Load</p>
                <p className="text-xl font-black text-emerald-400">Normal</p>
             </div>
             <div className="p-4 bg-slate-900/50 border border-white/5 rounded-2xl">
                <p className="text-[10px] font-bold text-slate-500 uppercase mb-1 tracking-widest">Uptime</p>
                <p className="text-xl font-black text-cyan-400">99.9%</p>
             </div>
          </div>
        </div>
      </motion.div>

      {/* 🛠️ PRODUCT SELECTION GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Product 1: AiOS Auth */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -10 }}
          className="group relative bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-8 rounded-4xl shadow-2xl overflow-hidden cursor-pointer"
          onClick={() => setActiveTab('auth')}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/15 transition-all"></div>
          <div className="w-14 h-14 bg-cyan-500/20 text-cyan-400 rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-cyan-500/20">
            <Fingerprint className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">AiOS Auth</h3>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">
            Decentralized identity management with Multi-Factor Neural Authentication.
          </p>
          <div className="flex items-center text-xs font-black text-cyan-400 uppercase tracking-widest group-hover:gap-2 transition-all">
            <a href="/enterprise/auth">Launch Module</a> <ArrowRight className="w-4 h-4" />
          </div>
        </motion.div>

        {/* Product 2: AiOS Firewall */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -10 }}
          className="group relative bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-8 rounded-4xl shadow-2xl overflow-hidden cursor-pointer"
          onClick={() => setActiveTab('firewall')}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-3xl group-hover:bg-rose-500/15 transition-all"></div>
          <div className="w-14 h-14 bg-rose-500/20 text-rose-500 rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-rose-500/20">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">AiOS Firewall</h3>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">
            Tactical packet filtering and real-time intrusion prevention systems.
          </p>
          <div className="flex items-center text-xs font-black text-rose-500 uppercase tracking-widest group-hover:gap-2 transition-all">
            <a href="/enterprise/firewall">Open Perimeter </a><ArrowRight className="w-4 h-4" />
          </div>
        </motion.div>

        {/* Product 3: Policy Maker */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -10 }}
          className="group relative bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-8 rounded-4xl shadow-2xl overflow-hidden cursor-pointer"
          onClick={() => setActiveTab('policy')}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl group-hover:bg-amber-500/15 transition-all"></div>
          <div className="w-14 h-14 bg-amber-500/20 text-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-amber-500/20">
            <Settings className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Policy Maker</h3>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">
            Define global access rules and organization-wide security protocols.
          </p>
          <div className="flex items-center text-xs font-black text-amber-500 uppercase tracking-widest group-hover:gap-2 transition-all">
            <a href="/enterprise/policy">Edit Protocols</a> <ArrowRight className="w-4 h-4" />
          </div>
        </motion.div>

      </div>

      {/* ⚡ ACTIVE MODULE STATUS (Simple Animation) */}
      <motion.div 
        variants={itemVariants}
        className="mt-12 p-8 bg-black/40 backdrop-blur-2xl border border-white/5 rounded-4xl flex items-center justify-between"
      >
        <div className="flex items-center gap-6">
          <div className="relative">
             <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping absolute"></div>
             <div className="w-3 h-3 bg-emerald-500 rounded-full relative"></div>
          </div>
          <div>
            <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Global Threat Status</p>
            <p className="text-white font-mono text-sm">All systems nominal. No breaches detected in last 24h.</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 text-slate-600 font-mono text-[10px]">
          <Cpu className="w-4 h-4" /> CPU_TEMP: 42°C | <Globe className="w-4 h-4" /> REGION: ASIA_PACIFIC
        </div>
      </motion.div>

      {/* FOOTER INFO */}
      <p className="text-center text-slate-600 text-[9px] uppercase tracking-[0.4em] mt-12">
        Tactical Cyber Defense Suite // AlphaShield Enterprise Edition
      </p>

    </motion.div>
  );
}