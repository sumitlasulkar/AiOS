"use client";

import { useState } from "react";
import Script from "next/script";

interface PasswordReport {
  score: number;
  strength_label: string;
  crack_time: string;
  leak_history: string;
  vulnerabilities: string[];
  improvement_tips: string[];
  verdict: string;
}

export default function PasswordIntelligence() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<PasswordReport | null>(null);
  const [error, setError] = useState("");

  const analyzePassword = async () => {
    if (!password.trim()) {
      setError("Bhai, password field khali hai!");
      return;
    }

    setLoading(true);
    setReport(null);
    setError("");

    // --- AGGRESSIVE MACHINE-ONLY PROMPT ---
    const prompt = `[SYSTEM]: You are a Password Forensic Machine. 
    [TARGET]: "${password}"
    [COMMAND]: Analyze entropy and breach history. 
    [STRICT_RULE]: Return ONLY a raw JSON object. NO conversation. NO markdown. NO backticks.
    
    EXPECTED_JSON_SCHEMA:
    {
      "score": number,
      "strength_label": "WEAK" | "AVERAGE" | "STRONG" | "UNBREAKABLE",
      "crack_time": "string",
      "leak_history": "string",
      "vulnerabilities": ["string"],
      "improvement_tips": ["string"],
      "verdict": "string"
    }`;

    try {
      const response = await (window as any).puter.ai.chat(prompt);
      
      // LOG: Check console (F12) to see exactly what AI is sending
      let responseText = typeof response === "string" ? response : (response?.text || response?.message?.content || "");
      console.log("SENTINEL_RAW_FEED:", responseText);

      // --- THE IRON-CLAD PARSER ---
      // 1. Markdown blocks saaf karna
      let sanitized = responseText.replace(/```json|```/g, "").trim();
      
      // 2. Outermost curly braces dhoondhna
      const start = sanitized.indexOf('{');
      const end = sanitized.lastIndexOf('}');

      if (start !== -1 && end !== -1) {
        const jsonContent = sanitized.substring(start, end + 1);
        const parsedData: PasswordReport = JSON.parse(jsonContent);
        
        // Final integrity check
        if (parsedData && typeof parsedData.score === 'number') {
          setReport(parsedData);
        } else {
          throw new Error("Neural data corrupted.");
        }
      } else {
        throw new Error("AI bypassed structural format. Try again!");
      }

    } catch (e: any) {
      console.error("Forensic Link Error:", e);
      setError(e.message || "Intelligence Link Failed.");
    } finally {
      setLoading(false);
    }
  };

  const getThemeColors = (score: number) => {
    if (score <= 35) return "text-rose-500 border-rose-500/30 bg-rose-500/5";
    if (score <= 70) return "text-amber-400 border-amber-400/30 bg-amber-400/5";
    return "text-cyan-400 border-cyan-400/30 bg-cyan-400/5";
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 py-16 px-4 font-mono selection:bg-blue-500/30">
      <Script src="https://js.puter.com/v2/" strategy="lazyOnload" />

      <div className="max-w-5xl mx-auto relative">
        {/* Neon Background Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative bg-slate-900/30 backdrop-blur-3xl border border-slate-800/60 rounded-[3rem] p-8 md:p-14 shadow-2xl">
          
          {/* Dashboard Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950 border border-slate-800 text-blue-400 text-[10px] font-black tracking-[0.4em] uppercase mb-6 shadow-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              Neural Password Sentinel Active
            </div>
            <h2 className="text-6xl font-black text-white mb-2 tracking-tighter uppercase italic">
              PASS <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-500">SENTINEL</span>
            </h2>
            <p className="text-slate-500 text-[10px] font-bold tracking-[0.6em] uppercase">Complexity • Breach • Entropy</p>
          </div>

          {/* User Interface Area */}
          <div className="max-w-2xl mx-auto space-y-6 mb-20">
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <input 
                type="text" 
                placeholder="Intercept target password pattern..."
                className="relative w-full bg-[#03060c] border border-slate-800 rounded-2xl px-6 py-5 text-lg text-blue-50 placeholder-slate-800 focus:outline-none focus:border-blue-500/50 transition-all shadow-inner"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && analyzePassword()}
              />
            </div>

            <button 
              onClick={analyzePassword}
              disabled={loading}
              className={`w-full py-5 rounded-2xl font-black text-[11px] text-white uppercase tracking-[0.5em] transition-all duration-500 shadow-2xl border border-white/5 ${
                loading 
                  ? "bg-slate-800 text-slate-500 cursor-wait animate-pulse" 
                  : "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20 active:scale-[0.98]"
              }`}
            >
              {loading ? "Decrypting Intelligence Data..." : "Execute Forensic Scan"}
            </button>
            
            {error && <p className="text-center text-rose-500 text-[10px] font-black uppercase tracking-widest mt-6 animate-pulse">{error}</p>}
          </div>

          {/* Forensic Results Display */}
          {report && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
              
              {/* Score Module */}
              <div className="lg:col-span-5 bg-slate-950/60 border border-slate-800/50 rounded-[2.5rem] p-10 text-center flex flex-col justify-center shadow-inner relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-5 italic text-[8px] font-black select-none">DATA_VAULT_ENCRYPTION_LVL</div>
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 italic">Neural Security Index</p>
                 <h4 className="text-8xl font-black text-white tracking-tighter mb-6">{report.score}</h4>
                 <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden mb-6 border border-white/5">
                    <div 
                      className={`h-full transition-all duration-1000 ease-out ${report.score < 50 ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]'}`} 
                      style={{ width: `${report.score}%` }}
                    ></div>
                 </div>
                 <div className="mt-4">
                    <span className={`px-5 py-2 rounded-xl font-black text-[11px] tracking-widest uppercase italic border ${getThemeColors(report.score)}`}>
                      {report.strength_label}
                    </span>
                 </div>
              </div>

              {/* Data Intelligence Module */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-slate-950/40 border border-slate-800/50 rounded-4xl p-8">
                  <div className="grid grid-cols-2 gap-6 mb-10 border-b border-slate-800/50 pb-8">
                    <div>
                      <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-2 italic">Crack Complexity</p>
                      <p className="text-xl font-black text-blue-400 italic">~ {report.crack_time}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-2 italic">Breach Likelihood</p>
                      <p className="text-xs font-bold text-slate-300 uppercase tracking-tighter">{report.leak_history}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-pulse"></span> Weak Vectors
                      </p>
                      <ul className="space-y-2">
                        {report.vulnerabilities.map((v, i) => (
                          <li key={i} className="text-[11px] text-slate-400 bg-red-500/5 p-3 rounded-xl border border-red-500/10 italic">
                            {v}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span> Hardening Tips
                      </p>
                      <ul className="space-y-2">
                        {report.improvement_tips.map((tip, i) => (
                          <li key={i} className="text-[11px] text-slate-200 bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/10">
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-600/5 border border-blue-500/20 rounded-2xl p-6 text-center shadow-lg shadow-blue-500/5">
                   <p className="text-[11px] text-slate-500 font-bold uppercase tracking-[0.4em] italic leading-relaxed">
                     System Verdict: {report.verdict}
                   </p>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { animation: slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}} />
    </div>
  );
}