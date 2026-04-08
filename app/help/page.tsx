"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { 
  LifeBuoy, ShieldAlert, Key, Terminal, 
  ChevronDown, MessageCircle, FileText, Cpu, ArrowRight, MessageSquare 
} from "lucide-react";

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

// FAQ Data
const faqs = [
  {
    id: 1,
    question: "How do I upgrade my Agent clearance to Enterprise Admin?",
    answer: "To upgrade your clearance level, navigate to the Enterprise tab and submit a 'Clearance Upgrade Request'. Our verification team will review your organization's credentials within 24-48 hours."
  },
  {
    id: 2,
    question: "How does AiOS secure my operational threat logs?",
    answer: "All operational data and threat logs are secured using AES-256 end-to-end encryption. Only authenticated squad members with the correct decryption keys can access the raw telemetry."
  },
  {
    id: 3,
    question: "How do I earn AiOS Reputation (XP) points?",
    answer: "You earn XP by actively participating in the ecosystem. Deploying signals (posts) grants 10 XP, transmitting secure intel (messages) grants 2 XP, and joining operational squads yields 50 XP."
  },
  {
    id: 4,
    question: "I lost my secure passkey. Can I recover my account?",
    answer: "For security reasons, AiOS employs zero-knowledge architecture. You must use the 'Forgot Passkey' protocol on the AiOS Gate. A highly encrypted reset link will be transmitted to your verified email."
  },
  {
    id: 5,
    question: "How do I add new operatives to my active squad?",
    answer: "Enterprise Admins can generate secure, time-sensitive invite tokens from the Squad Dashboard. New operatives can enter this token to securely join your comm-link."
  }
];

export default function HelpSection() {
  const router = useRouter();
  const [queryText, setQueryText] = useState("");
  const [activeFaq, setActiveFaq] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  const handleRaiseQuery = () => {
    // Ye direct user ko contact page par bhej dega ticket raise karne ke liye
    router.push("/contact");
  };

  return (
    <motion.div 
      variants={containerVariants} 
      initial="hidden" 
      animate="show" 
      className="max-w-4xl mx-auto pb-20"
    >
      
      {/* HEADER & RAISE QUERY BAR */}
      <motion.div variants={itemVariants} className="text-center mb-12 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/20 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="inline-flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xl border border-slate-700 rounded-3xl shadow-[0_0_30px_rgba(34,211,238,0.2)] mb-6">
          <LifeBuoy className="w-10 h-10 text-cyan-400" />
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 uppercase italic">
          Support Center
        </h1>
        <p className="text-slate-400 mt-4 text-sm md:text-base font-medium tracking-wide max-w-xl mx-auto">
          Access the central knowledge base, troubleshoot neural link issues, and get assistance from senior AiOS operatives.
        </p>

        {/* INTERACTIVE RAISE QUERY BAR */}
        <div className="mt-8 max-w-2xl mx-auto relative group">
          <div className="absolute inset-0 bg-cyan-500/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
          <div className="relative flex items-center bg-slate-900/80 backdrop-blur-xl border border-slate-700 rounded-2xl p-2 shadow-2xl">
            <MessageSquare className="w-6 h-6 text-slate-400 ml-4 group-focus-within:text-cyan-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Describe your issue to raise a secure query..." 
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRaiseQuery()}
              className="flex-1 bg-transparent border-none text-white px-4 py-3 outline-none placeholder-slate-500 font-mono text-sm"
            />
            <button 
              onClick={handleRaiseQuery}
              className="bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 px-6 py-3 rounded-xl text-white font-black uppercase text-xs tracking-widest transition-all shadow-[0_0_15px_rgba(34,211,238,0.4)]"
            >
              Raise Query
            </button>
          </div>
        </div>
      </motion.div>

      {/* QUICK CATEGORIES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <motion.button variants={itemVariants} className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl hover:bg-slate-800/60 hover:border-cyan-500/50 transition-all group text-left">
          <Key className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-white font-black uppercase tracking-widest text-sm mb-2">Access & Auth</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Passkeys, Neural IDs, and 2FA authentication protocols.</p>
        </motion.button>

        <motion.button variants={itemVariants} className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl hover:bg-slate-800/60 hover:border-purple-500/50 transition-all group text-left">
          <Terminal className="w-8 h-8 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-white font-black uppercase tracking-widest text-sm mb-2">Module Config</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Setup guides for Enterprise Defense tools.</p>
        </motion.button>

        <motion.button variants={itemVariants} className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl hover:bg-slate-800/60 hover:border-amber-500/50 transition-all group text-left">
          <ShieldAlert className="w-8 h-8 text-amber-400 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-white font-black uppercase tracking-widest text-sm mb-2">Threat Reports</h3>
          <p className="text-xs text-slate-400 leading-relaxed">How to interpret and export forensic cyber threat logs.</p>
        </motion.button>
      </div>

      {/* STATIC FAQ ACCORDION */}
      <motion.div variants={itemVariants} className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-8 rounded-4xl shadow-xl mb-8">
        <h2 className="text-xl font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
          <FileText className="w-6 h-6 text-cyan-400" /> Frequently Asked Questions
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div 
              key={faq.id} 
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${activeFaq === faq.id ? 'border-cyan-500/50 bg-slate-800/50' : 'border-slate-700/50 bg-black/20 hover:border-slate-500'}`}
            >
              <button 
                onClick={() => toggleFaq(faq.id)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-sm font-bold text-slate-200 pr-4">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${activeFaq === faq.id ? 'rotate-180 text-cyan-400' : ''}`} />
              </button>
              
              <AnimatePresence>
                {activeFaq === faq.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 pb-5 text-sm text-slate-400 leading-relaxed border-t border-slate-700/50 pt-4 mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </motion.div>

      {/* CONTACT SUPPORT CTA */}
      <motion.div variants={itemVariants} className="bg-linear-to-br from-cyan-600/20 to-purple-800/20 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-4xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_30px_rgba(34,211,238,0.1)] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="w-16 h-16 bg-black/40 rounded-2xl border border-white/10 flex items-center justify-center shrink-0">
            <Cpu className="w-8 h-8 text-cyan-400 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest">System Offline?</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm">If you cannot find the solution here, initiate a direct comm-link with our Level-4 engineering team.</p>
          </div>
        </div>
        <button 
          onClick={() => router.push('/contact')}
          className="relative z-10 w-full md:w-auto px-8 py-4 bg-slate-900 hover:bg-black border border-cyan-500/50 rounded-xl text-cyan-400 font-black uppercase text-xs tracking-widest transition-all flex items-center justify-center gap-3 group"
        >
          <MessageCircle className="w-4 h-4" /> Open Support Ticket
          <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
        </button>
      </motion.div>

    </motion.div>
  );
}