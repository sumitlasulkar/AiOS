"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { 
  Send, Mail, MapPin, Phone, ShieldCheck, 
  MessageSquare, Globe, Activity, CheckCircle2 
} from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

// Framer Motion Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Saving query to Firebase
      await addDoc(collection(db, "support_tickets"), {
        ...formData,
        status: "open",
        timestamp: serverTimestamp(),
      });
      
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error("Error submitting ticket:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      variants={containerVariants} 
      initial="hidden" 
      animate="show" 
      className="max-w-6xl mx-auto pb-20"
    >
      {/* HEADER */}
      <motion.div variants={itemVariants} className="text-center mb-16 mt-8 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none"></div>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 uppercase italic">
          Secure Comms
        </h1>
        <p className="text-slate-400 mt-6 text-lg max-w-2xl mx-auto font-medium tracking-wide">
          Establish a direct link with AiOS Command. Our Level-4 technicians are standing by.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* CONTACT INFO CARDS */}
        <div className="space-y-4">
          <motion.div variants={itemVariants} className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl group hover:border-cyan-500/50 transition-all">
            <div className="w-12 h-12 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-white font-black uppercase tracking-widest text-sm mb-1">Secure Mail</h3>
            <p className="text-slate-400 text-sm font-mono">prathamesh.lasulkar@gmail.com</p>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl group hover:border-purple-500/50 transition-all">
            <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Globe className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-white font-black uppercase tracking-widest text-sm mb-1">HQ Location</h3>
            <p className="text-slate-400 text-sm font-mono">COETA, AKOLA</p>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl group hover:border-amber-500/50 transition-all">
            <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-white font-black uppercase tracking-widest text-sm mb-1">Secure Line</h3>
            <p className="text-slate-400 text-sm font-mono">+91 7030765074</p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-6 bg-linear-to-br from-cyan-600/10 to-blue-900/10 border border-cyan-500/20 rounded-3xl">
            <div className="flex items-center gap-3 text-cyan-400 mb-3">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Verified Connection</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium italic">
              All transmissions are protected with AES-256 tactical grade encryption.
            </p>
          </motion.div>
        </div>

        {/* CONTACT FORM */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-8 md:p-10 rounded-4xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>

          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in duration-500 py-10">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6 border border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              </div>
              <h2 className="text-3xl font-black text-white uppercase italic mb-2">Transmission Received</h2>
              <p className="text-slate-400 max-w-sm">Your query has been securely logged. An operative will contact you shortly.</p>
              <button onClick={() => setSubmitted(false)} className="mt-8 text-xs font-black uppercase text-cyan-400 hover:text-white transition-colors">Send another signal</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Agent Name</label>
                  <input 
                    type="text" required placeholder="Enter alias..."
                    className="w-full bg-black/40 border border-slate-800 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-cyan-500/50 transition-all font-mono"
                    value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Secure Email</label>
                  <input 
                    type="email" required placeholder="ops@domain.com"
                    className="w-full bg-black/40 border border-slate-800 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-cyan-500/50 transition-all font-mono"
                    value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Operational Subject</label>
                <input 
                  type="text" required placeholder="Brief description of the query..."
                  className="w-full bg-black/40 border border-slate-800 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-cyan-500/50 transition-all font-mono"
                  value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Intelligence Details</label>
                <textarea 
                  required rows={5} placeholder="Type your detailed message here..."
                  className="w-full bg-black/40 border border-slate-800 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-cyan-500/50 transition-all font-mono resize-none"
                  value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <button 
                type="submit" disabled={isSubmitting}
                className="w-full py-5 bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-lg shadow-cyan-500/20 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <><Activity className="w-5 h-5 animate-spin" /> Transmitting...</>
                ) : (
                  <><Send className="w-5 h-5" /> Deploy Intelligence</>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}