"use client";

import { useState } from "react";
import Script from "next/script";

// Report Data ka structure
interface ThreatReport {
  risk_level: "SAFE" | "SUSPICIOUS" | "MALICIOUS";
  risk_score: string;
  threat_category: string;
  analysis: string[];
}

interface ParsedURLData {
  protocol: string;
  hostname: string;
  pathname: string;
  searchParams: string;
}

export default function WebShield() {
  const [urlInput, setUrlInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [report, setReport] = useState<ThreatReport | null>(null);
  const [parsedData, setParsedData] = useState<ParsedURLData | null>(null);
  const [error, setError] = useState<string>("");

  const analyzeUrl = async () => {
    if (!urlInput.trim()) {
      setError("Bhai, pehle koi URL (link) toh daalo!");
      return;
    }

    setLoading(true);
    setReport(null);
    setParsedData(null);
    setError("");

    // 1. Local URL Parsing (Bina internet ke link ko todna)
    let formattedUrl = urlInput.trim();
    // Agar user ne http:// nahi daala, toh add kar do taaki parser fail na ho
    if (!/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = "http://" + formattedUrl;
    }

    try {
      const urlObj = new URL(formattedUrl);
      setParsedData({
        protocol: urlObj.protocol.replace(":", "").toUpperCase(),
        hostname: urlObj.hostname,
        pathname: urlObj.pathname === "/" ? "None" : urlObj.pathname,
        searchParams: urlObj.search ? urlObj.search : "None",
      });
    } catch (e) {
      setError("Invalid URL format. Sahi link paste karo.");
      setLoading(false);
      return;
    }

    // 2. Puter AI Threat Intelligence Prompt
    const prompt = `Act as an elite Cybersecurity Threat Intelligence API. Analyze this URL for potential security threats (phishing, typosquatting, malware distribution, scam).
    URL to analyze: "${formattedUrl}"
    
    Check for:
    1. Weird TLDs (like .xyz, .top, .tk)
    2. Typosquatting (e.g., paypa1.com instead of paypal.com)
    3. Excessive subdomains or hyphens
    4. Suspicious keywords in path (e.g., /login-secure-update)
    5. HTTP vs HTTPS protocol

    You MUST respond strictly in VALID JSON format using this exact structure:
    {
      "risk_level": "SAFE" or "SUSPICIOUS" or "MALICIOUS",
      "risk_score": "0% to 100%",
      "threat_category": "Phishing / Typosquatting / Spam / Clean",
      "analysis": [
        "Point 1 about domain structure",
        "Point 2 about path or keywords",
        "Point 3 about protocol or overall risk"
      ]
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

      const threatData: ThreatReport = JSON.parse(cleanJson);
      setReport(threatData);
    } catch (err) {
      console.error("URL Analysis Error:", err);
      setError("Threat analysis network timeout. Console check karo.");
    } finally {
      setLoading(false);
    }
  };

  // UI Colors Helper based on Risk Level
  const getRiskColors = (level: string) => {
    switch (level) {
      case "SAFE": return { bg: "bg-green-500/10", border: "border-green-500/50", text: "text-green-400" };
      case "SUSPICIOUS": return { bg: "bg-yellow-500/10", border: "border-yellow-500/50", text: "text-yellow-400" };
      case "MALICIOUS": return { bg: "bg-red-500/10", border: "border-red-500/50", text: "text-red-400" };
      default: return { bg: "bg-slate-800", border: "border-slate-700", text: "text-slate-300" };
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <Script src="https://js.puter.com/v2/" strategy="lazyOnload" />

      <div className="max-w-4xl mx-auto bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-[0_0_40px_rgba(16,185,129,0.05)] p-8">
        
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-500 mb-3 tracking-tight">
            AiOS WEB SHIELD
          </h2>
          <p className="text-slate-400 text-sm tracking-wide uppercase">
            Real-time URL Threat & Phishing Detector
          </p>
        </div>
        
        <div className="max-w-2xl mx-auto space-y-6">
          
          {/* URL Input Area */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-linear-to-b from-emerald-400 to-teal-500"></div>
            <label className="block text-emerald-400 text-xs font-bold mb-3 uppercase tracking-wider pl-2">
              Target URL to Scan
            </label>
            <div className="flex flex-col sm:flex-row gap-3 pl-2">
              <input
                type="text"
                placeholder="https://example-secure-login.com"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && analyzeUrl()}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 font-mono text-sm"
              />
              <button
                onClick={analyzeUrl}
                disabled={loading}
                className={`py-3 px-8 rounded-xl text-white font-bold tracking-wider uppercase transition-all duration-300 ${
                  loading 
                    ? "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed" 
                    : "bg-linear-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                }`}
              >
                {loading ? "Scanning..." : "Scan URL"}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3">
              <span className="text-red-400">⚠️</span>
              <p className="text-red-400 text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Parsed URL Data (The Hacker Vibe) */}
          {parsedData && (
             <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-in">
               <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                 <span className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1">Protocol</span>
                 <span className={`text-sm font-bold ${parsedData.protocol === 'HTTPS' ? 'text-green-400' : 'text-red-400'}`}>{parsedData.protocol}</span>
               </div>
               <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 col-span-2 sm:col-span-1 overflow-hidden">
                 <span className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1">Hostname</span>
                 <span className="text-sm text-slate-300 font-mono truncate block">{parsedData.hostname}</span>
               </div>
               <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 overflow-hidden">
                 <span className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1">Path</span>
                 <span className="text-sm text-slate-300 font-mono truncate block">{parsedData.pathname}</span>
               </div>
               <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 overflow-hidden">
                 <span className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1">Query Params</span>
                 <span className="text-sm text-slate-300 font-mono truncate block">{parsedData.searchParams}</span>
               </div>
             </div>
          )}

          {/* AI Threat Report */}
          {report && (
            <div className={`mt-6 rounded-2xl border p-6 animate-slide-up ${getRiskColors(report.risk_level).bg} ${getRiskColors(report.risk_level).border}`}>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-700/50 pb-4 mb-4 gap-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Threat Assessment</h3>
                  <div className={`text-3xl font-black uppercase tracking-wider ${getRiskColors(report.risk_level).text}`}>
                    {report.risk_level}
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Risk Score / Category</div>
                  <div className="text-lg text-slate-200 font-bold">
                    <span className={getRiskColors(report.risk_level).text}>{report.risk_score}</span> • {report.threat_category}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Heuristic Findings</h4>
                <ul className="space-y-2">
                  {report.analysis.map((point: string, idx: number) => (
                    <li key={idx} className="flex items-start text-sm text-slate-300">
                      <span className={`mr-3 mt-0.5 ${getRiskColors(report.risk_level).text}`}>⯈</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          )}

        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.4s ease-out; }
        .animate-slide-up { animation: slide-up 0.5s ease-out; }
      `}} />
    </div>
  );
}