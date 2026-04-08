"use client";

import { motion, Variants } from "framer-motion";
import { 
  Gavel, Globe, Cpu, Database, 
  Blocks, Zap, Download, Settings2, 
  Network, ShieldAlert, ServerCog
} from "lucide-react";

// Framer Motion Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function AiOSPolicyModule() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-6xl mx-auto pb-20 animate-in fade-in duration-700">
      
      {/* 🛑 POLICY MAKER HERO: THE SUPREME COMMAND */}
      <motion.div variants={itemVariants} className="relative bg-[#0a0510] border border-amber-900/50 p-8 md:p-12 rounded-4xl shadow-[0_0_50px_rgba(245,158,11,0.1)] mb-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Animated Background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-125 h-125 bg-amber-600/10 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-500/50 bg-amber-500/10 text-amber-400 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              <Gavel className="w-3.5 h-3.5 animate-pulse"/> Zero-Trust Architecture
            </span>
            <span className="text-slate-500 text-xs font-mono bg-white/5 px-3 py-1 rounded-lg border border-white/10">Firebase + Extension + Python</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 italic drop-shadow-lg">
            AiOS <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 via-orange-500 to-purple-500">Policy Maker</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed mb-8 font-medium">
            The Central Brain of your organization. Define global access rules once, and watch them enforce instantly across Dual-Layer defenses: The Frontline Browser Extension and the OS-Level Deep Packet Inspector.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Download Extension Button */}
            <a 
              href="/downloads/AiOS_Shield_Extension.zip" 
              download="AiOS_Shield_Extension.zip"
              className="px-8 py-4 bg-linear-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-[0_0_30px_rgba(245,158,11,0.4)] flex items-center gap-3 active:scale-95 group border border-amber-400/50"
            >
              <Blocks className="w-4 h-4 group-hover:rotate-12 transition-transform" /> 
              Deploy Extension
            </a>
            
            {/* Admin Dashboard Button */}
            <button className="px-8 py-4 bg-black/50 hover:bg-purple-950/30 border border-purple-500/30 text-purple-400 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center gap-3 backdrop-blur-md active:scale-95 group">
              <Settings2 className="w-4 h-4 group-hover:rotate-90 transition-transform duration-500" /> 
              <a href="https://aiossheild.vercel.app/admin/policies" target="_blank">Policy Dashboard</a>
            </button>
          </div>
        </div>

        {/* GLOWING BRAIN / RULE INDICATOR */}
        <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
          <div className="absolute inset-0 border-2 border-dashed border-amber-500/30 rounded-full animate-[spin_12s_linear_infinite]"></div>
          <div className="absolute inset-4 border-2 border-purple-500/20 rounded-full animate-[spin_8s_linear_infinite_reverse]"></div>
          <div className="absolute inset-0 bg-amber-600/10 blur-2xl rounded-full animate-pulse"></div>
          <Database className="w-24 h-24 text-amber-500 drop-shadow-[0_0_25px_rgba(245,158,11,0.8)] relative z-10" />
        </div>
      </motion.div>

      <h2 className="text-2xl font-black text-white uppercase tracking-widest mb-8 text-center flex items-center justify-center gap-3">
        <Network className="w-6 h-6 text-amber-500" /> Multi-Layered Enforcement
      </h2>

      {/* 🛡️ THE 3 PILLARS ARCHITECTURE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* PILLAR 1: THE BRAIN */}
        <motion.div variants={itemVariants} className="bg-black/40 backdrop-blur-xl border border-white/5 p-8 rounded-4xl hover:border-amber-500/50 transition-all duration-500 group relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl group-hover:bg-amber-500/20 transition-all"></div>
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20 group-hover:scale-110 transition-transform"><ServerCog className="w-6 h-6 text-amber-500" /></div>
            <div>
              <span className="text-[9px] font-black text-amber-500 uppercase tracking-[0.2em]">Source of Truth</span>
              <h3 className="text-lg font-black text-white uppercase tracking-widest leading-none mt-1">The Brain</h3>
            </div>
          </div>
          <p className="text-xs text-slate-400 mb-6 relative z-10 leading-relaxed font-medium flex-1">Central Admin Panel where IT Managers define rules. Saved instantly to Firebase DB via Next.js API.</p>
          <div className="space-y-3 relative z-10 mt-auto">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Endpoints</p>
              <p className="text-xs text-amber-400 font-mono">app/admin/policies/page.tsx</p>
            </div>
          </div>
        </motion.div>

        {/* PILLAR 2: LAYER 1 (EXTENSION) */}
        <motion.div variants={itemVariants} className="bg-black/40 backdrop-blur-xl border border-white/5 p-8 rounded-4xl hover:border-cyan-500/50 transition-all duration-500 group relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl group-hover:bg-cyan-500/20 transition-all"></div>
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="p-3 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 group-hover:scale-110 transition-transform"><Globe className="w-6 h-6 text-cyan-500" /></div>
            <div>
              <span className="text-[9px] font-black text-cyan-500 uppercase tracking-[0.2em]">Layer 1 Defense</span>
              <h3 className="text-lg font-black text-white uppercase tracking-widest leading-none mt-1">Frontline Guard</h3>
            </div>
          </div>
          <p className="text-xs text-slate-400 mb-6 relative z-10 leading-relaxed font-medium flex-1">Chromium Extension utilizing DeclarativeNetRequest to block unauthorized URLs natively in the browser.</p>
          <div className="space-y-3 relative z-10 mt-auto">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">The Slap</p>
              <p className="text-xs text-cyan-400 font-mono">content.js ➔ "ACCESS DENIED"</p>
            </div>
          </div>
        </motion.div>

        {/* PILLAR 3: LAYER 2 (PYTHON SNIFFER) */}
        <motion.div variants={itemVariants} className="bg-black/40 backdrop-blur-xl border border-white/5 p-8 rounded-4xl hover:border-purple-500/50 transition-all duration-500 group relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl group-hover:bg-purple-500/20 transition-all"></div>
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20 group-hover:scale-110 transition-transform"><ShieldAlert className="w-6 h-6 text-purple-500" /></div>
            <div>
              <span className="text-[9px] font-black text-purple-500 uppercase tracking-[0.2em]">The Brahmastra</span>
              <h3 className="text-lg font-black text-white uppercase tracking-widest leading-none mt-1">Deep Inspector</h3>
            </div>
          </div>
          <p className="text-xs text-slate-400 mb-6 relative z-10 leading-relaxed font-medium flex-1">OS-Level packet interception. If the user bypasses the extension, Python sniffs and drops the DNS packets mid-air.</p>
          <div className="space-y-3 relative z-10 mt-auto">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Result</p>
              <p className="text-xs text-purple-400 font-mono">ERR_CONNECTION_TIMED_OUT</p>
            </div>
          </div>
        </motion.div>

      </div>

      {/* 🔄 THE SYNC MECHANISM */}
      <motion.div variants={itemVariants} className="bg-linear-to-r from-amber-900/20 via-[#0a0510] to-purple-900/20 border border-white/10 p-8 md:p-12 rounded-4xl relative overflow-hidden shadow-[inset_0_0_50px_rgba(245,158,11,0.05)] text-center">
        <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 text-amber-500/5 pointer-events-none" />
        
        <h3 className="text-xl font-black text-white uppercase tracking-widest mb-4 flex items-center justify-center gap-3 relative z-10">
          <Zap className="w-6 h-6 text-amber-500" /> Continuous Sync Architecture
        </h3>
        
        <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium relative z-10 mb-8">
          Both the <code className="bg-white/10 text-amber-400 px-1.5 py-0.5 rounded font-mono">sync_policies.py</code> and the Extension's <code className="bg-white/10 text-amber-400 px-1.5 py-0.5 rounded font-mono">background.js</code> actively poll the Firebase Database. Whether you push a policy update at midnight from your phone or via the dashboard, the entire fleet synchronizes within 5 minutes.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative z-10">
          <div className="px-6 py-3 bg-black/60 border border-amber-500/30 rounded-2xl flex items-center gap-3">
             <Database className="w-4 h-4 text-amber-500" />
             <span className="text-xs font-black text-slate-300 uppercase tracking-widest">Firebase DB</span>
          </div>
          
          <div className="hidden md:flex gap-1 items-center">
            <div className="w-2 h-2 bg-slate-600 rounded-full animate-ping"></div>
            <div className="w-8 h-px bg-slate-600"></div>
            <div className="w-2 h-2 bg-slate-600 rounded-full animate-ping" style={{animationDelay: '0.2s'}}></div>
            <div className="w-8 h-px bg-slate-600"></div>
            <div className="w-2 h-2 bg-slate-600 rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
          </div>

          <div className="flex gap-4">
            <div className="px-6 py-3 bg-black/60 border border-cyan-500/30 rounded-2xl flex items-center gap-3">
              <Globe className="w-4 h-4 text-cyan-500" />
              <span className="text-xs font-black text-slate-300 uppercase tracking-widest">Extension</span>
            </div>
            <div className="px-6 py-3 bg-black/60 border border-purple-500/30 rounded-2xl flex items-center gap-3">
              <Cpu className="w-4 h-4 text-purple-500" />
              <span className="text-xs font-black text-slate-300 uppercase tracking-widest">OS Engine</span>
            </div>
          </div>
        </div>

      </motion.div>

    </motion.div>
  );
}