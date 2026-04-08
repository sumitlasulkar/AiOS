"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { auth, db } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { 
  User, Mail, Briefcase, Calendar, ShieldCheck, 
  LogOut, Edit3, Save, X, Activity 
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const { user, role, username, job, age, loading } = useAuth();
  
  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [editJob, setEditJob] = useState(job || "");
  const [editAge, setEditAge] = useState(age || "");
  const [isSaving, setIsSaving] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/"); // Logout karke Login/Home par bhej do
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      // Firestore mein user document update kar rahe hain
      await updateDoc(doc(db, "users", user.uid), {
        job: editJob,
        age: editAge,
      });
      setIsEditing(false);
      // Note: Ideal app mein update ke baad context ko refresh karte hain, 
      // par page reload ya auth state listener se ye automatically sync ho jayega next load pe.
      window.location.reload(); // Quick sync fix for now
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center animate-pulse">
        <Activity className="w-10 h-10 text-cyan-500 animate-spin" />
      </div>
    );
  }

  if (!user) {
    router.push("/");
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* HEADER SECTION */}
      <div className="mb-8">
        <h1 className="text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-500 uppercase italic">
          Agent Dossier
        </h1>
        <p className="text-slate-400 mt-2 font-medium tracking-wide">
          Manage your identity, role access, and secure connection.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: PROFILE CARD & LOGOUT */}
        <div className="space-y-6">
          <div className="relative overflow-hidden bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            {/* Banner Background */}
            <div className="h-24 bg-linear-to-r from-cyan-600/40 to-purple-600/40 w-full relative">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
            </div>
            
            <div className="p-6 pt-0 relative flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-2xl bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-black text-white text-4xl shadow-[0_0_20px_rgba(34,211,238,0.5)] -mt-12 mb-4 border-4 border-[#050505] z-10 relative">
                {username ? username.charAt(0).toUpperCase() : "U"}
                {role === "admin" && (
                  <div className="absolute -bottom-2 -right-2 bg-amber-500 w-6 h-6 rounded-full border-4 border-[#050505] flex items-center justify-center" title="Admin">
                    <ShieldCheck className="w-3 h-3 text-black" />
                  </div>
                )}
              </div>
              
              <h2 className="text-2xl font-black text-white uppercase tracking-wider">{username}</h2>
              <p className={`text-xs font-bold tracking-widest uppercase mt-1 ${role === 'admin' ? 'text-amber-400' : 'text-cyan-400'}`}>
                {role === 'admin' ? 'Enterprise Admin' : 'Field Agent'}
              </p>
            </div>
          </div>

          {/* LOGOUT BUTTON */}
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 py-4 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/30 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-[0_0_15px_rgba(244,63,94,0.1)] hover:shadow-[0_0_25px_rgba(244,63,94,0.3)] active:scale-95"
          >
            <LogOut className="w-5 h-5" /> Sever Neural Link (Logout)
          </button>
        </div>

        {/* RIGHT COLUMN: DETAILS & EDIT FORM */}
        <div className="lg:col-span-2 relative overflow-hidden bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
            <h3 className="text-xl font-black text-white uppercase flex items-center gap-2">
              <User className="w-5 h-5 text-purple-400" /> Identity Parameters
            </h3>
            
            {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)} 
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <Edit3 className="w-4 h-4" /> Edit Parameters
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={() => setIsEditing(false)} className="p-2 text-slate-400 hover:text-rose-400 transition-colors"><X className="w-5 h-5" /></button>
                <button onClick={handleSaveProfile} disabled={isSaving} className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all disabled:opacity-50">
                  {isSaving ? <Activity className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
                </button>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {/* Email (Non-editable) */}
            <div className="bg-black/20 p-4 rounded-2xl border border-white/5">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2 mb-2">
                <Mail className="w-3 h-3" /> Registered Email (Locked)
              </label>
              <p className="text-slate-300 font-mono text-sm">{user?.email}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Job Title */}
              <div className="bg-black/20 p-4 rounded-2xl border border-white/5">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2 mb-2">
                  <Briefcase className="w-3 h-3" /> Current Assignment (Job)
                </label>
                {isEditing ? (
                  <input 
                    type="text" 
                    value={editJob} 
                    onChange={(e) => setEditJob(e.target.value)}
                    className="w-full bg-slate-900 border border-cyan-500/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none font-mono"
                    placeholder="e.g. Cybersecurity Analyst"
                  />
                ) : (
                  <p className="text-white font-bold text-sm">{job}</p>
                )}
              </div>

              {/* Age */}
              <div className="bg-black/20 p-4 rounded-2xl border border-white/5">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2 mb-2">
                  <Calendar className="w-3 h-3" /> Age Classification
                </label>
                {isEditing ? (
                  <input 
                    type="number" 
                    value={editAge} 
                    onChange={(e) => setEditAge(e.target.value)}
                    className="w-full bg-slate-900 border border-cyan-500/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none font-mono"
                    placeholder="e.g. 25"
                  />
                ) : (
                  <p className="text-white font-bold text-sm">{age}</p>
                )}
              </div>
            </div>
            
            {/* System Clearance Box */}
            <div className="mt-8 p-5 bg-linear-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-cyan-500/20 rounded-xl"><ShieldCheck className="w-6 h-6 text-cyan-400" /></div>
              <div>
                <p className="text-xs font-black text-cyan-400 uppercase tracking-widest">Clearance Level Validated</p>
                <p className="text-[10px] text-slate-400 mt-1">Your Neural ID and Authentication tokens are securely synced with the central AiOS database.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}