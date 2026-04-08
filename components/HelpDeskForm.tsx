"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, query, orderBy, onSnapshot, where, serverTimestamp } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldAlert, Send, MessageSquareShare, Headset, 
  CheckCircle, History, ChevronRight, Loader2, Info
} from "lucide-react";

export default function HelpDeskSection() {
  const [subTab, setSubTab] = useState("report"); 
  const [formData, setFormData] = useState({ description: "", type: "", amount: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [myCases, setMyCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const currentUserId = "pratham_123";

  // 1. Fetch User's Cases
  useEffect(() => {
    if (subTab !== "status") return;
    const q = query(collection(db, "cases"), where("user_id", "==", currentUserId), orderBy("timestamp", "desc"));
    const unsub = onSnapshot(q, (snap: any) => {
      setMyCases(snap.docs.map((d: any) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [subTab]);

  // 2. Simple Submit Logic
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || !formData.type) return alert("Please fill mandatory fields.");
    
    setLoading(true);
    try {
      await addDoc(collection(db, "cases"), {
        user_id: currentUserId,
        ...formData,
        status: "pending",
        timestamp: serverTimestamp()
      });
      setIsSubmitted(true);
    } catch (e) {
      console.error(e);
      alert("Submission failed. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // 3. Broadcast Logic
  const postToCommunity = async () => {
    try {
      await addDoc(collection(db, "posts"), {
        author_id: currentUserId,
        author_name: "AIOS Alert System",
        content: `🚨 ALERT: ${formData.type} Incident Reported. Details: ${formData.description}.`,
        created_at: serverTimestamp(),
        likes_count: 0,
        comment_count: 0,
        type: "alert"
      });
      alert("Broadcast successful! 📡");
    } catch (e) { console.error(e); }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto pb-20 px-4">
      
      {/* 🚀 NAVIGATION TABS */}
      <div className="flex gap-2 bg-white/3 p-1.5 rounded-2xl border border-white/10 w-fit mx-auto md:mx-0">
        {[
          { id: "report", label: "File Report", icon: ShieldAlert },
          { id: "status", label: "My Cases", icon: History },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setSubTab(tab.id); setIsSubmitted(false); }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs uppercase transition-all duration-300
              ${subTab === tab.id ? "bg-red-500/20 text-red-400 border border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.1)]" : "text-gray-500 hover:text-gray-300"}
            `}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={subTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
          
          {/* --- PLAIN REPORT FORM --- */}
          {subTab === "report" && !isSubmitted && (
            <div className="bg-white/3 backdrop-blur-2xl border border-white/10 p-6 md:p-8 rounded-3xl shadow-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-red-500/10 rounded-xl"><ShieldAlert className="text-red-500" /></div>
                <div>
                  <h2 className="text-xl font-black text-white uppercase tracking-tighter">Cyber Help-Desk</h2>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Official Incident Report</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Category Select */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Threat Category</label>
                  <select 
                    required
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-red-500/30 transition-all"
                  >
                    <option value="" className="bg-[#0a0a0a]">Select Incident Type</option>
                    <option value="Financial Fraud" className="bg-[#0a0a0a]">Financial Fraud</option>
                    <option value="Hacking" className="bg-[#0a0a0a]">Account Hacking</option>
                    <option value="Identity Theft" className="bg-[#0a0a0a]">Identity Theft / Deepfake</option>
                    <option value="Harassment" className="bg-[#0a0a0a]">Cyber Harassment</option>
                  </select>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Incident Description</label>
                  <textarea 
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Describe what happened, dates, and any suspicious links..."
                    className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white focus:border-red-500/30 outline-none h-32 transition-all resize-none"
                  />
                </div>

                {/* Amount */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Financial Loss (INR) - Optional</label>
                  <input 
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    placeholder="0.00"
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-red-500/30"
                  />
                </div>

                <div className="bg-white/5 p-4 rounded-2xl flex gap-3 items-start">
                  <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-gray-500 leading-relaxed italic">Your data is encrypted. Once submitted, our team will review the details and provide the best legal course of action.</p>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Submit Official Report"}
                </button>
              </form>
            </div>
          )}

          {/* --- SUCCESS VIEW --- */}
          {subTab === "report" && isSubmitted && (
            <div className="text-center p-10 bg-white/3 backdrop-blur-xl border border-white/10 rounded-3xl">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Case Registered</h3>
              <p className="text-gray-400 mt-2 max-w-sm mx-auto font-medium">We have received your report. Our agents will reach out to you shortly.</p>
              
              <div className="flex flex-col md:flex-row gap-4 mt-10 justify-center">
                <button onClick={postToCommunity} className="flex items-center justify-center gap-3 bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 px-8 py-4 rounded-2xl font-bold hover:bg-cyan-500/20 transition-all shadow-[0_0_15px_rgba(34,211,238,0.1)]">
                  <MessageSquareShare className="w-5 h-5" /> Post to Community
                </button>
                <button className="flex items-center justify-center gap-3 bg-purple-500/10 border border-purple-500/50 text-purple-400 px-8 py-4 rounded-2xl font-bold hover:bg-purple-500/20 transition-all shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                  <Headset className="w-5 h-5" /> Talk with Human
                </button>
              </div>
            </div>
          )}

          {/* --- MY CASES TAB --- */}
          {subTab === "status" && (
            <div className="space-y-4">
              {myCases.length === 0 ? (
                <div className="text-center py-20 text-gray-600 font-bold uppercase tracking-widest border border-dashed border-white/10 rounded-3xl bg-white/1">
                   No reports filed yet.
                </div>
              ) : (
                myCases.map((c) => (
                  <div key={c.id} className="bg-white/2 backdrop-blur-xl border border-white/10 p-6 rounded-3xl flex justify-between items-center group hover:border-white/20 transition-all">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${c.status === 'pending' ? 'bg-orange-500/20 text-orange-400' : 'bg-green-500/20 text-green-400'}`}>{c.status}</span>
                        <p className="text-white font-bold">{c.type}</p>
                      </div>
                      <p className="text-xs text-gray-400 line-clamp-1">{c.description}</p>
                    </div>
                    <ChevronRight className="text-gray-700 group-hover:text-white transition-all" />
                  </div>
                ))
              )}
            </div>
          )}

        </motion.div>
      </AnimatePresence>
    </div>
  );
}