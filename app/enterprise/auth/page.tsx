"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion"; // <-- Variants IMPORT KIYA
import { 
  ShieldAlert, Download, Play, KeyRound, Mail, 
  ScanFace, QrCode, BrainCircuit, Unlock, Lock,
  ChevronRight, Activity, Terminal
} from "lucide-react";

// TypeScript FIX: Added explicitly typed Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function AiOSAuthModule() {
  const [kioskLocked, setKioskLocked] = useState(true);

  const simulateUnlock = () => {
    setKioskLocked(false);
    setTimeout(() => setKioskLocked(true), 5000); // Auto lock after 5 secs for demo
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-6xl mx-auto pb-20 animate-in fade-in duration-700">
      
      {/* 🛑 CORE SETUP: KIOSK TRAP HERO */}
      <motion.div variants={itemVariants} className="relative bg-black/60 backdrop-blur-2xl border border-slate-800 p-10 rounded-[3rem] shadow-2xl mb-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
        <div className={`absolute inset-0 transition-opacity duration-1000 ${kioskLocked ? 'bg-rose-500/5' : 'bg-emerald-500/5'}`}></div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border flex items-center gap-2 ${kioskLocked ? 'bg-rose-500/20 text-rose-400 border-rose-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'}`}>
              {kioskLocked ? <><Lock className="w-3 h-3"/> Kiosk Trap: Active</> : <><Unlock className="w-3 h-3"/> System: Unlocked</>}
            </span>
            <span className="text-slate-500 text-xs font-mono">Bouncer.exe Running</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4 italic">
            AiOS <span className={kioskLocked ? "text-rose-500" : "text-emerald-500"}>Identity Gate</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            The ultimate perimeter defense. Before auth begins, the C++ <span className="text-cyan-400 font-mono">Bouncer.exe</span> traps the OS. The screen goes black. No escapes. You must pass the 4-Layer Multi-Factor Authentication via the React UI to regain control.
          </p>

          {/* ACTION BUTTONS (Updated with Actual File Download) */}
          <div className="flex flex-wrap items-center gap-4">
            <a 
              href="/downloads/AIOS%20Shield%20Agent%20Setup%200.0.0.exe" 
              download="AIOS Shield Agent Setup 0.0.0.exe"
              className="px-6 py-4 bg-linear-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-[0_0_20px_rgba(225,29,72,0.3)] flex items-center gap-3 active:scale-95 group"
            >
              <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" /> 
              Download .exe (The Bouncer)
            </a>
            
            <button 
              onClick={simulateUnlock}
              className="px-6 py-4 bg-slate-900 border border-cyan-500/50 hover:bg-cyan-900/30 text-cyan-400 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center gap-3 active:scale-95 group"
            >
              <Play className="w-4 h-4 group-hover:translate-x-1 transition-transform" /> 
              <a href="https://aiossheild.vercel.app/admin/register" target="_blank">Admin Dashboard Demo</a>
              
            </button>
          </div>
        </div>

        {/* VISUAL KIOSK INDICATOR */}
        <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-dashed border-slate-700 flex items-center justify-center shadow-inner">
          <div className={`absolute inset-0 rounded-full blur-2xl ${kioskLocked ? 'bg-rose-500/20' : 'bg-emerald-500/20'}`}></div>
          {kioskLocked ? (
            <Lock className="w-20 h-20 text-rose-500 animate-pulse drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]" />
          ) : (
            <Unlock className="w-20 h-20 text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
          )}
        </div>
      </motion.div>

      <h2 className="text-2xl font-black text-white uppercase tracking-widest mb-8 text-center flex items-center justify-center gap-3">
        <ShieldAlert className="w-6 h-6 text-cyan-400" /> 4-Layer MFA Matrix
      </h2>

      {/* 🛡️ 4-LAYER MFA GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        
        {/* MODE 1: PASSWORD */}
        <motion.div variants={itemVariants} className="bg-slate-900/50 backdrop-blur-xl border border-slate-700 p-8 rounded-3xl hover:border-cyan-500/50 transition-all group">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-cyan-500/10 rounded-xl group-hover:scale-110 transition-transform"><KeyRound className="w-6 h-6 text-cyan-400" /></div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest">Mode 1: Base Login</h3>
          </div>
          <p className="text-sm text-slate-400 mb-4">Standard Email and Password authentication.</p>
          <div className="space-y-2 text-xs font-mono text-slate-300">
            <p><span className="text-cyan-500">Flow:</span> Electron <ChevronRight className="w-3 h-3 inline"/> Next.js API <ChevronRight className="w-3 h-3 inline"/> Firebase Client</p>
            <p><span className="text-rose-500">Security:</span> Incorrect credentials lock the screen permanently in black state.</p>
          </div>
        </motion.div>

        {/* MODE 2: OTP */}
        <motion.div variants={itemVariants} className="bg-slate-900/50 backdrop-blur-xl border border-slate-700 p-8 rounded-3xl hover:border-purple-500/50 transition-all group">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-purple-500/10 rounded-xl group-hover:scale-110 transition-transform"><Mail className="w-6 h-6 text-purple-400" /></div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest">Mode 2: 6-Digit OTP</h3>
          </div>
          <p className="text-sm text-slate-400 mb-4">Email MFA fallback using Nodemailer integration.</p>
          <div className="space-y-2 text-xs font-mono text-slate-300">
            <p><span className="text-purple-500">Generate:</span> Call to <code className="bg-black/50 px-1 rounded text-purple-300">api/auth/otp/generate</code> (5-min expiry in Firestore).</p>
            <p><span className="text-emerald-500">Verify:</span> Call to <code className="bg-black/50 px-1 rounded text-emerald-300">api/auth/otp/verify</code>. Rejects on mismatch.</p>
          </div>
        </motion.div>

        {/* MODE 3: FACE SCAN (WOW FACTOR) */}
        <motion.div variants={itemVariants} className="bg-slate-900/50 backdrop-blur-xl border border-slate-700 p-8 rounded-3xl hover:border-amber-500/50 transition-all group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl"></div>
          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="p-3 bg-amber-500/10 rounded-xl group-hover:scale-110 transition-transform"><ScanFace className="w-6 h-6 text-amber-400" /></div>
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-widest leading-none">Mode 3: Biometrics</h3>
              <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded">The Wow Factor</span>
            </div>
          </div>
          <p className="text-sm text-slate-400 mb-4 relative z-10">Webcam activates with live bounding box. Base64 image sent to Face++ API.</p>
          <div className="space-y-2 text-xs font-mono text-slate-300 relative z-10">
            <p><span className="text-amber-500">Flow:</span> <code className="bg-black/50 px-1 rounded">api/auth/face/verify</code> compares live token vs saved Admin FaceToken.</p>
            <p><span className="text-emerald-500">Accuracy:</span> Requires 80-90%+ Confidence Score to pass.</p>
          </div>
        </motion.div>

        {/* MODE 4: QR LOGIN */}
        <motion.div variants={itemVariants} className="bg-slate-900/50 backdrop-blur-xl border border-slate-700 p-8 rounded-3xl hover:border-emerald-500/50 transition-all group">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl group-hover:scale-110 transition-transform"><QrCode className="w-6 h-6 text-emerald-400" /></div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest">Mode 4: Seamless QR</h3>
          </div>
          <p className="text-sm text-slate-400 mb-4">Enterprise SSO experience. Scan via mobile to unlock desktop.</p>
          <div className="space-y-2 text-xs font-mono text-slate-300">
            <p><span className="text-emerald-500">Create:</span> UUID Session QR generated via <code className="bg-black/50 px-1 rounded">api/auth/qr/create</code>.</p>
            <p><span className="text-cyan-500">Poll:</span> Desktop checks <code className="bg-black/50 px-1 rounded">api/auth/qr/check</code> every 2 seconds for mobile approval.</p>
          </div>
        </motion.div>

      </div>

      {/* 🧠 ARCHITECTURE INSIGHTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* THE BRAIN */}
        <motion.div variants={itemVariants} className="bg-linear-to-br from-slate-900 to-black border border-slate-800 p-8 rounded-3xl relative overflow-hidden">
          <BrainCircuit className="absolute -right-6 -bottom-6 w-48 h-48 text-white/5 pointer-events-none" />
          <h3 className="text-lg font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-400" /> The Brain: useAuth.js
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            The Electron frontend never talks directly to the database. The custom <code className="text-cyan-400 bg-cyan-500/10 px-1 rounded">useAuth.js</code> hook acts as a secure bridge. All login requests hit this bridge, which securely handles Fetch calls to Next.js APIs, keeping business logic entirely abstracted and secure.
          </p>
        </motion.div>

        {/* THE UNLOCK PROTOCOL */}
        <motion.div variants={itemVariants} className="bg-linear-to-br from-cyan-900/20 to-emerald-900/20 border border-cyan-500/30 p-8 rounded-3xl relative overflow-hidden">
          <Activity className="absolute -right-6 -bottom-6 w-48 h-48 text-cyan-500/5 pointer-events-none" />
          <h3 className="text-lg font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
            <Unlock className="w-5 h-5 text-emerald-400" /> The Unlock Protocol
          </h3>
          <ol className="text-sm text-slate-400 leading-relaxed space-y-2 list-decimal list-inside marker:text-cyan-500 marker:font-black">
            <li>Any 1 of 4 Auth methods passes successfully.</li>
            <li>React App triggers the unlock event.</li>
            <li><code className="text-emerald-400 bg-emerald-500/10 px-1 rounded">main.js</code> executes <code className="text-cyan-400 bg-cyan-500/10 px-1 rounded">stopLockScreen()</code>.</li>
            <li>C++ Kiosk process is killed via <code className="text-rose-400 bg-rose-500/10 px-1 rounded">kill()</code>.</li>
            <li>The AiOS Status Dashboard is revealed.</li>
          </ol>
        </motion.div>

      </div>

    </motion.div>
  );
}