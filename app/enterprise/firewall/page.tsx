"use client";

import { motion, Variants } from "framer-motion";
import { 
  ShieldAlert, Wifi, Cpu, Lock, 
  Terminal, ShieldBan, AlertTriangle, Radio, 
  ServerCrash, Zap, Download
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

export default function AiOSFirewallModule() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-6xl mx-auto pb-20 animate-in fade-in duration-700">
      
      {/* 🛑 FIREWALL HERO: ACTIVE DEFENSE */}
      <motion.div variants={itemVariants} className="relative bg-[#05050a] border border-rose-900/50 p-8 md:p-12 rounded-4xl shadow-[0_0_50px_rgba(225,29,72,0.15)] mb-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Animated Background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-125 h-125 bg-rose-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-rose-500/50 bg-rose-500/10 text-rose-400 flex items-center gap-2 shadow-[0_0_15px_rgba(244,63,94,0.3)]">
              <ShieldBan className="w-3.5 h-3.5 animate-pulse"/> Engine Status: Armed
            </span>
            <span className="text-slate-500 text-xs font-mono bg-white/5 px-3 py-1 rounded-lg">WinDivert & psutil</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 italic drop-shadow-lg">
            AiOS <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-500 to-orange-500">Firewall</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed mb-8 font-medium">
            The ultimate Endpoint Detection and Response (EDR) weapon. Operating at the lowest levels of the Windows Network Stack and Kernel. Unbypassable, tamper-proof, and cloud-synchronized.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Download Button (Anchor tag to public/downloads) */}
            <a 
              href="/downloads/main.exe" 
              download="AIOS Firewall Setup.exe"
              className="px-8 py-4 bg-linear-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-[0_0_30px_rgba(225,29,72,0.4)] flex items-center gap-3 active:scale-95 group border border-rose-400/50"
            >
              <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" /> 
              Download .exe
            </a>
            
            {/* Admin Panel Button */}
            <button className="px-8 py-4 bg-black/50 hover:bg-rose-950/30 border border-rose-500/30 text-rose-400 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center gap-3 backdrop-blur-md active:scale-95 group">
              <Terminal className="w-4 h-4 group-hover:translate-x-1 transition-transform" /> 
              <a href="https://aiossheild.vercel.app/admin/dashboard" target="_blank" rel="noopener noreferrer">
                Admin Panel
              </a>
            </button>
          </div>
        </div>

        {/* GLOWING SHIELD INDICATOR */}
        <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
          <div className="absolute inset-0 border-2 border-dashed border-rose-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute inset-4 border border-rose-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
          <div className="absolute inset-0 bg-rose-600/10 blur-2xl rounded-full animate-pulse"></div>
          <ShieldAlert className="w-24 h-24 text-rose-500 drop-shadow-[0_0_25px_rgba(244,63,94,1)] relative z-10" />
        </div>
      </motion.div>

      <h2 className="text-2xl font-black text-white uppercase tracking-widest mb-8 text-center flex items-center justify-center gap-3">
        <ServerCrash className="w-6 h-6 text-rose-500" /> Endpoint Architecture
      </h2>

      {/* 🛡️ THE 3 LAYERS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* LAYER 1: NETWORK DEFENSE */}
        <motion.div variants={itemVariants} className="bg-black/40 backdrop-blur-xl border border-white/5 p-8 rounded-4xl hover:border-rose-500/50 transition-all duration-500 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 blur-3xl group-hover:bg-rose-500/20 transition-all"></div>
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="p-3 bg-rose-500/10 rounded-2xl border border-rose-500/20 group-hover:scale-110 transition-transform"><Wifi className="w-6 h-6 text-rose-500" /></div>
            <div>
              <span className="text-[9px] font-black text-rose-500 uppercase tracking-[0.2em]">Layer 1</span>
              <h3 className="text-lg font-black text-white uppercase tracking-widest leading-none mt-1">Network Defense</h3>
            </div>
          </div>
          <p className="text-xs text-slate-400 mb-6 relative z-10 leading-relaxed font-medium">Deep Packet Inspection (DPI) system operating on the Windows Network Stack.</p>
          <div className="space-y-3 relative z-10">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Module</p>
              <p className="text-xs text-cyan-400 font-mono">sniffer.py (PyDivert + Scapy)</p>
            </div>
            <div className="bg-rose-500/5 p-3 rounded-xl border border-rose-500/10">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Action</p>
              <p className="text-xs text-slate-300 font-mono">Intercepts & Drops blacklisted DNS/IP packets mid-air. Bypasses VPNs.</p>
            </div>
          </div>
        </motion.div>

        {/* LAYER 2: APP CONTROL */}
        <motion.div variants={itemVariants} className="bg-black/40 backdrop-blur-xl border border-white/5 p-8 rounded-4xl hover:border-orange-500/50 transition-all duration-500 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl group-hover:bg-orange-500/20 transition-all"></div>
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="p-3 bg-orange-500/10 rounded-2xl border border-orange-500/20 group-hover:scale-110 transition-transform"><Cpu className="w-6 h-6 text-orange-500" /></div>
            <div>
              <span className="text-[9px] font-black text-orange-500 uppercase tracking-[0.2em]">Layer 2</span>
              <h3 className="text-lg font-black text-white uppercase tracking-widest leading-none mt-1">App Control</h3>
            </div>
          </div>
          <p className="text-xs text-slate-400 mb-6 relative z-10 leading-relaxed font-medium">Continuous Anti-Malware loop enforcing strict corporate app policies.</p>
          <div className="space-y-3 relative z-10">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Module</p>
              <p className="text-xs text-cyan-400 font-mono">process_killer.py (psutil)</p>
            </div>
            <div className="bg-orange-500/5 p-3 rounded-xl border border-orange-500/10">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Action</p>
              <p className="text-xs text-slate-300 font-mono">Executes process.kill() instantly on Torrents, Games, or Hacking tools.</p>
            </div>
          </div>
        </motion.div>

        {/* LAYER 3: SELF DEFENSE */}
        <motion.div variants={itemVariants} className="bg-black/40 backdrop-blur-xl border border-white/5 p-8 rounded-4xl hover:border-emerald-500/50 transition-all duration-500 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl group-hover:bg-emerald-500/20 transition-all"></div>
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 group-hover:scale-110 transition-transform"><Lock className="w-6 h-6 text-emerald-500" /></div>
            <div>
              <span className="text-[9px] font-black text-emerald-500 uppercase tracking-[0.2em]">Layer 3</span>
              <h3 className="text-lg font-black text-white uppercase tracking-widest leading-none mt-1">Self-Defense</h3>
            </div>
          </div>
          <p className="text-xs text-slate-400 mb-6 relative z-10 leading-relaxed font-medium">Tamper-proof mechanism protecting the agent from user termination.</p>
          <div className="space-y-3 relative z-10">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Module</p>
              <p className="text-xs text-cyan-400 font-mono">protector.py</p>
            </div>
            <div className="bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/10">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Action</p>
              <p className="text-xs text-slate-300 font-mono">Blocks Task Manager kills. Resurrects agent processes instantly if terminated.</p>
            </div>
          </div>
        </motion.div>

      </div>

      {/* 📡 CLOUD BRIDGE (Re-styled to be full width without logs) */}
      <motion.div variants={itemVariants} className="bg-linear-to-b from-slate-900 to-[#05050a] border border-white/10 p-8 md:p-12 rounded-4xl relative overflow-hidden shadow-[inset_0_0_50px_rgba(255,255,255,0.02)]">
        <Radio className="absolute -right-10 -top-10 w-64 h-64 text-white/5 pointer-events-none" />
        
        <h3 className="text-xl font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3">
          <Radio className="w-6 h-6 text-cyan-400" /> Cloud API Bridge
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="bg-black/60 border border-cyan-500/20 p-6 rounded-3xl hover:border-cyan-500/50 transition-colors">
            <p className="text-sm font-black text-cyan-400 font-mono mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4"/> sync_policies.py
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              Polls Next.js <code className="bg-white/10 px-1.5 py-0.5 rounded text-cyan-300 font-mono">api/admin/policies</code> every 5 mins. Downloads fresh IPs & Blocklists directly to the local <code className="bg-white/10 px-1.5 py-0.5 rounded text-cyan-300 font-mono">setup.json</code> memory core.
            </p>
          </div>
          
          <div className="bg-black/60 border border-rose-500/20 p-6 rounded-3xl hover:border-rose-500/50 transition-colors">
            <p className="text-sm font-black text-rose-500 font-mono mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4"/> report_threat.py
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              The Snitch Protocol. Sends instant Red Flags to the cloud dashboard if the agent detects repeated firewall blocks, unauthorized access, or tamper attempts.
            </p>
          </div>
        </div>
      </motion.div>

    </motion.div>
  );
}