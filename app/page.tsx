"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Mail, LockKeyhole, Lock, UserCircle, ChevronRight } from "lucide-react";
import Script from "next/script";

// Firebase Imports
import { auth, db } from "@/lib/firebase";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  onAuthStateChanged 
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function Home() {
  const router = useRouter();
  
  // States
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [usernameInput, setUsernameInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  // 1. Check if user is already logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push("/dashboard");
      } else {
        setIsCheckingSession(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  // 2. Handle Login / Sign Up
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setAuthError("");

    try {
      if (authMode === "signup") {
        const userCredential = await createUserWithEmailAndPassword(auth, emailInput, passwordInput);
        const user = userCredential.user;
        const role = emailInput.toLowerCase().includes("admin") ? "admin" : "user";
        
        await setDoc(doc(db, "users", user.uid), {
          email: user.email,
          username: usernameInput || user.email?.split('@')[0], 
          role: role,
          createdAt: new Date().toISOString()
        });
      } else {
        await signInWithEmailAndPassword(auth, emailInput, passwordInput);
      }
      router.push("/dashboard");
    } catch (err: any) {
      if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password") {
        setAuthError("Invalid credentials. Access denied.");
      } else if (err.code === "auth/email-already-in-use") {
        setAuthError("Agent already registered. Please sign in.");
      } else if (err.code === "auth/weak-password") {
        setAuthError("Passkey too weak. Require 6+ characters.");
      } else {
        setAuthError(err.message || "Authentication Failed.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Loading Screen
  if (isCheckingSession) {
    return (
      <div className="min-h-screen bg-[#02040a] flex items-center justify-center font-mono">
        <div className="flex flex-col items-center gap-6 animate-pulse">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-cyan-500/10 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-cyan-500 border-t-transparent border-b-transparent rounded-full animate-spin"></div>
            <ShieldCheck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-cyan-500" />
          </div>
          <p className="text-cyan-500 text-[10px] tracking-[0.5em] uppercase font-black">Syncing Neural Link...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#02040a] flex items-center justify-center font-sans relative overflow-hidden selection:bg-cyan-500/30">
      <Script src="https://js.puter.com/v2/" strategy="beforeInteractive" />
      
      {/* Immersive Background FX */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none"></div>

      <div className="z-10 bg-slate-900/40 backdrop-blur-3xl border border-slate-800/60 p-8 md:p-12 rounded-[2.5rem] shadow-[0_0_60px_rgba(0,0,0,0.6)] w-full max-w-md mx-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 relative overflow-hidden group">
        
        {/* Inner subtle glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

        {/* Logo */}
        <div className="flex justify-center mb-8 relative">
          <div className="w-20 h-20 bg-linear-to-br from-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.4)] relative z-10 transform hover:scale-105 transition-transform duration-500">
            <ShieldCheck className="w-10 h-10 text-white" />
          </div>
          <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-30 animate-pulse rounded-full"></div>
        </div>
        
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic drop-shadow-md">
            AiOS <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400">Gate</span>
          </h1>
          <p className="text-slate-400 text-[10px] font-black tracking-[0.4em] uppercase mt-2">Zero-Trust Authentication</p>
        </div>

        {/* Sleek Auth Toggle */}
        <div className="flex p-1.5 bg-slate-950/60 rounded-2xl mb-8 border border-slate-800 shadow-inner">
          <button 
            type="button"
            onClick={() => { setAuthMode("login"); setAuthError(""); }}
            className={`flex-1 py-2.5 text-[11px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${authMode === "login" ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.1)]" : "text-slate-500 hover:text-slate-300"}`}
          >
            Sign In
          </button>
          <button 
            type="button"
            onClick={() => { setAuthMode("signup"); setAuthError(""); }}
            className={`flex-1 py-2.5 text-[11px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${authMode === "signup" ? "bg-purple-500/20 text-purple-400 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.1)]" : "text-slate-500 hover:text-slate-300"}`}
          >
            Register
          </button>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleAuthSubmit} className="space-y-5">
          
          {/* Username Input (With Animation) */}
          {authMode === "signup" && (
            <div className="relative group animate-in fade-in slide-in-from-top-4 duration-500">
              <UserCircle className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-purple-400 transition-colors" />
              <input 
                type="text" 
                required
                placeholder="Agent Alias (Username)"
                className="w-full bg-slate-950/60 border border-slate-800 rounded-2xl pl-14 pr-5 py-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-purple-500/60 focus:shadow-[0_0_20px_rgba(168,85,247,0.15)] font-mono transition-all"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
              />
            </div>
          )}

          {/* Email Input */}
          <div className="relative group">
            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
            <input 
              type="email" 
              required
              placeholder="Agent Email Address"
              className="w-full bg-slate-950/60 border border-slate-800 rounded-2xl pl-14 pr-5 py-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:shadow-[0_0_20px_rgba(34,211,238,0.15)] font-mono transition-all"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
            />
          </div>
          
          {/* Password Input */}
          <div className="relative group">
            <LockKeyhole className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
            <input 
              type="password" 
              required
              placeholder="Secure Passkey"
              className="w-full bg-slate-950/60 border border-slate-800 rounded-2xl pl-14 pr-5 py-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:shadow-[0_0_20px_rgba(34,211,238,0.15)] font-mono transition-all"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
            />
          </div>

          {/* Error Display */}
          {authError && (
            <div className="p-4 bg-rose-500/5 border border-rose-500/20 rounded-2xl text-center animate-in fade-in zoom-in-95 duration-300">
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest">{authError}</p>
            </div>
          )}

          {/* Submit Button */}
          <button 
            type="submit"
            disabled={isLoading}
            className="w-full py-4 mt-6 bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 overflow-hidden relative group/btn"
          >
            {/* Button Shine Effect */}
            <div className="absolute top-0 -left-full w-1/2 h-full bg-white/20 skew-x-[-20deg] group-hover/btn:animate-[shine_1s_ease-in-out]"></div>
            
            {isLoading ? (
              <span className="flex items-center gap-3 z-10">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> 
                Authenticating...
              </span>
            ) : (
              <span className="flex items-center gap-2 z-10">
                {authMode === "login" ? "Initialize Session" : "Deploy Identity"} <ChevronRight className="w-4 h-4" />
              </span>
            )}
          </button>
        </form>

        <div className="mt-8 flex flex-col items-center gap-2 border-t border-slate-800/50 pt-6">
          <p className="text-[9px] text-slate-600 text-center uppercase tracking-[0.3em] flex items-center justify-center gap-1.5">
            <Lock className="w-3 h-3 text-slate-500" /> End-To-End Encrypted Link
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shine {
          100% { left: 200%; }
        }
      `}} />
    </div>
  );
}