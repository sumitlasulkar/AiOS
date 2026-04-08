"use client";

import { useState } from "react";
import Script from "next/script";

interface ScanResult {
  risk_level: "SECURE" | "SPAM" | "PHISHING" | "SCAM";
  confidence: string;
  threat_type: string;
  red_flags: string[];
  recommendation: string;
}

export default function MessageSentinel() {
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [report, setReport] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string>("");

  const analyzeMessage = async () => {
    if (!content.trim()) {
      setError("Bhai, pehle email ya message ka text toh paste karo!");
      return;
    }

    setLoading(true);
    setReport(null);
    setError("");

    const prompt = `Act as a world-class Cyber-Forensics Analyst specialized in Social Engineering and Phishing detection. 
    Analyze the following text from an Email, SMS, or E-commerce site for threats:
    
    TEXT: "${content}"

    Check for:
    1. Fake Urgency (e.g., "Account will be deleted in 1 hour")
    2. Too good to be true offers (e.g., "iPhone 15 for 500 rupees")
    3. Suspicious CTA (Clicking unknown links)
    4. Poor Grammar/Spelling often found in offshore scams.
    5. Impersonation of brands (Amazon, Flipkart, Banks).

    You MUST respond strictly in VALID JSON format:
    {
      "risk_level": "SECURE" or "SPAM" or "PHISHING" or "SCAM",
      "confidence": "95%",
      "threat_type": "Identity Theft / Financial Fraud / Junk",
      "red_flags": ["Reason 1", "Reason 2", "Reason 3"],
      "recommendation": "What should the user do?"
    }`;

    try {
      const response = await (window as any).puter.ai.chat(prompt);
      
      let responseText = "";
      if (typeof response === "string") {
        responseText = response;
      } else if (response && typeof response === "object") {
        responseText = response.text || response.message?.content || response.message || response.content || JSON.stringify(response);
      }

      let cleanJson = responseText;
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        cleanJson = jsonMatch[0];
      }

      const parsedData: ScanResult = JSON.parse(cleanJson);
      setReport(parsedData);
    } catch (err) {
      console.error("Sentinel Error:", err);
      setError("AI analysis fail ho gayi. Wapas try karo!");
    } finally {
      setLoading(false);
    }
  };

  const getRiskStyles = (level: string) => {
    switch (level) {
      case "SECURE": return "text-green-400 border-green-500/30 bg-green-500/5";
      case "SPAM": return "text-yellow-400 border-yellow-500/30 bg-yellow-500/5";
      case "PHISHING": 
      case "SCAM": return "text-red-400 border-red-500/30 bg-red-500/5";
      default: return "text-slate-400 border-slate-700 bg-slate-800/20";
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 py-12 px-4 font-sans">
      <Script src="https://js.puter.com/v2/" strategy="lazyOnload" />

      <div className="max-w-4xl mx-auto bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl">
        
        <div className="text-center mb-8">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-rose-500 mb-2 tracking-tight">
            AiOS MESSAGE SENTINEL
          </h2>
          <p className="text-slate-500 text-xs uppercase tracking-[0.2em] font-bold">
            Email • SMS • E-Commerce Fraud Detector
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          
          {/* Text Input Area */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-orange-400 uppercase tracking-widest ml-1">
              Paste Content to Analyze
            </label>
            <textarea
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Example: Dear User, your bank account is locked. Click here to verify or iPhone 15 at 99% discount only on this link..."
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-slate-200 placeholder-slate-700 focus:outline-none focus:border-orange-500/50 transition-all resize-none text-sm leading-relaxed"
            />
          </div>

          <button
            onClick={analyzeMessage}
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest transition-all duration-500 ${
              loading 
                ? "bg-slate-800 text-slate-500 border border-slate-700 animate-pulse" 
                : "bg-linear-to-r from-orange-600 to-rose-600 hover:from-orange-500 hover:to-rose-500 shadow-[0_0_25px_rgba(244,63,94,0.2)] text-white"
            }`}
          >
            {loading ? "Scanning for Deception..." : "Run Security Scan"}
          </button>

          {error && <p className="text-red-500 text-xs text-center font-bold">{error}</p>}

          {/* Report Display */}
          {report && (
            <div className={`mt-8 rounded-2xl border p-6 animate-in fade-in slide-in-from-bottom-4 duration-500 ${getRiskStyles(report.risk_level)}`}>
              
              <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-tighter opacity-60">Verdict</p>
                  <h3 className="text-3xl font-black tracking-tighter uppercase italic">{report.risk_level}</h3>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-tighter opacity-60">Threat Type</p>
                  <p className="text-sm font-bold">{report.threat_type}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] font-bold uppercase mb-2 opacity-80 underline decoration-2">Detected Red Flags:</h4>
                  <ul className="space-y-1">
                    {report.red_flags.map((flag, i) => (
                      <li key={i} className="text-sm flex items-center gap-2">
                        <span className="opacity-50">●</span> {flag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <h4 className="text-[10px] font-bold uppercase mb-1 opacity-80">Security Recommendation:</h4>
                  <p className="text-sm italic opacity-90">{report.recommendation}</p>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}