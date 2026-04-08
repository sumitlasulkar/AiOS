"use client";

import { ShieldCheck, Rocket, BrainCircuit, Target, Code2, GlobeLock, Cpu, Zap, Layers } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
      
      {/* HERO SECTION */}
      <div className="relative text-center mb-20 mt-8">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/20 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="inline-flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xl border border-slate-700 rounded-3xl shadow-[0_0_30px_rgba(34,211,238,0.2)] mb-6">
          <ShieldCheck className="w-12 h-12 text-cyan-400" />
        </div>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 uppercase italic">
          AiOS Ecosystem
        </h1>
        <p className="text-slate-400 mt-6 text-lg max-w-2xl mx-auto font-medium tracking-wide">
          Pioneering the next generation of Enterprise Cybersecurity and Agent Training under the umbrella of KDCGC.
        </p>
      </div>

      {/* MISSION & VISION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-8 md:p-10 rounded-4xl shadow-xl relative overflow-hidden group hover:border-cyan-500/50 transition-all duration-500">
          <div className="absolute -right-10 -top-10 opacity-5 group-hover:opacity-10 transition-opacity"><Target className="w-64 h-64 text-cyan-400" /></div>
          <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-4 flex items-center gap-3 relative z-10">
            <Target className="w-8 h-8 text-cyan-400" /> Our Mission
          </h3>
          <p className="text-slate-300 leading-relaxed relative z-10">
            To build a decentralized, zero-trust cybersecurity ecosystem that not only detects advanced threats like Deepfakes and Steganography but also empowers the workforce with the tools needed to neutralize them in real-time.
          </p>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-8 md:p-10 rounded-4xl shadow-xl relative overflow-hidden group hover:border-purple-500/50 transition-all duration-500">
          <div className="absolute -right-10 -top-10 opacity-5 group-hover:opacity-10 transition-opacity"><BrainCircuit className="w-64 h-64 text-purple-400" /></div>
          <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-4 flex items-center gap-3 relative z-10">
            <BrainCircuit className="w-8 h-8 text-purple-400" /> Our Vision
          </h3>
          <p className="text-slate-300 leading-relaxed relative z-10">
            A secure digital frontier where enterprise defense mechanisms and continuous cybersecurity education merge seamlessly, creating an impenetrable layer of human and artificial intelligence.
          </p>
        </div>
      </div>

      {/* THE DUAL ENGINE (AiOS + Thinkhatch) */}
      <div className="mb-20">
        <h2 className="text-3xl font-black text-center text-white uppercase tracking-widest mb-10">The Dual-Engine Approach</h2>
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
          
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-1 bg-linear-to-r from-cyan-500/30 via-slate-700 to-purple-500/30 -translate-y-1/2 z-0"></div>
          
          {/* Tool Card */}
          <div className="w-full md:w-5/12 bg-black/60 backdrop-blur-2xl border border-cyan-500/30 p-8 rounded-3xl shadow-[0_0_40px_rgba(34,211,238,0.1)] z-10 relative text-center group">
            <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
            <div className="w-16 h-16 mx-auto bg-cyan-500/20 text-cyan-400 flex items-center justify-center rounded-2xl mb-6 shadow-inner"><GlobeLock className="w-8 h-8" /></div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest mb-3">AiOS Shield</h3>
            <p className="text-sm text-slate-400">The B2B Enterprise Arsenal. Forensic modules, real-time threat detection, and secure communication channels for active defense.</p>
          </div>

          {/* Sync Icon */}
          <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-900 border-2 border-slate-700 rounded-full flex items-center justify-center z-20 shadow-[0_0_20px_rgba(0,0,0,0.8)] relative animate-pulse">
            <Layers className="w-8 h-8 text-slate-400" />
            <div className="absolute inset-0 rounded-full border-2 border-slate-500/30 animate-[spin_4s_linear_infinite]"></div>
          </div>

          {/* Academy Card */}
          <div className="w-full md:w-5/12 bg-black/60 backdrop-blur-2xl border border-purple-500/30 p-8 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.1)] z-10 relative text-center group">
            <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
            <div className="w-16 h-16 mx-auto bg-purple-500/20 text-purple-400 flex items-center justify-center rounded-2xl mb-6 shadow-inner"><Rocket className="w-8 h-8" /></div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest mb-3">Thinkhatch Academy</h3>
            <p className="text-sm text-slate-400">The Training Ground. Bridging the gap between IT support and Cybersecurity. Upskilling operators to master the AiOS toolset.</p>
          </div>
        </div>
      </div>

      {/* TECH STACK & ARCHITECTURE */}
      <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-10 rounded-4xl shadow-xl text-center">
        <h2 className="text-2xl font-black text-white uppercase tracking-widest mb-8 flex items-center justify-center gap-3">
          <Code2 className="w-6 h-6 text-emerald-400" /> Core Technology Stack
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {["Next.js 14 App Router", "React Server Components", "Firebase Authentication", "Firestore Realtime DB", "Tailwind CSS v4", "Framer Motion", "Recharts Analytics", "Lucide Icons", "Glassmorphism UI"].map((tech, idx) => (
            <div key={idx} className="px-5 py-3 bg-slate-950/80 border border-slate-700/50 text-slate-300 text-sm font-mono rounded-xl hover:border-emerald-500/50 hover:text-emerald-400 transition-all cursor-default">
              {tech}
            </div>
          ))}
        </div>
        <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col items-center">
           <Cpu className="w-10 h-10 text-slate-600 mb-4" />
           <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">Engineered for Scalability and Zero-Latency Performance.</p>
        </div>
      </div>

    </div>
  );
}