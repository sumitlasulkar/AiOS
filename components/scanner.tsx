"use client";

import { useState } from "react";
import Script from "next/script";

export default function StegoScanner() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState(""); // Naya state error dikhane ke liye

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
      setError("");
    }
  };

  const runStegoScan = async () => {
    if (!file) {
      alert("Bhai, pehle image toh select karo!");
      return;
    }
    
    setLoading(true);
    setResult(null);
    setError("");

    const prompt = `Act as a Digital Forensics Expert. Analyze this image for Steganography (hidden data/malware).
    Check for:
    1. Bit-depth inconsistencies and LSB (Least Significant Bit) noise.
    2. Anomalies in image headers and metadata padding.
    3. Statistical variance that suggests a hidden payload.

    Return ONLY a VALID JSON object:
    {
      "status": "CLEAN" or "FLAGGED",
      "threat_score": "0-100",
      "findings": ["Point 1", "Point 2"],
      "verdict": "One line forensic summary"
    }
    Do not add any text before or after the JSON.`;

    try {
      // Puter.js call
      const response = await (window as any).puter.ai.chat(prompt, file);
      
      // F12 console mein dekhne ke liye ki AI ne kya bheja
      console.log("Stego Raw Response:", response);

      let responseText = "";
      if (typeof response === "string") {
        responseText = response;
      } else if (response && typeof response === "object") {
        responseText = response.text || response.message?.content || response.message || response.content || JSON.stringify(response);
      }

      if (!responseText || responseText.trim() === "") {
        throw new Error("AI ne koi data nahi bheja.");
      }

      // JSON Extract karne ka robust tareeka
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        const parsedData = JSON.parse(jsonMatch[0]);
        setResult(parsedData);
      } else {
        throw new Error("AI ne result format (JSON) mein nahi diya. Wapas try karo!");
      }

    } catch (e: any) {
      console.error("Stego Scan Error:", e);
      setError(e.message || "Scan fail ho gaya. Console check karo!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 font-sans">
      <Script src="https://js.puter.com/v2/" strategy="lazyOnload" />
      
      <div className="bg-slate-900/60 backdrop-blur-xl border border-purple-500/20 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
        {/* Glow Decor */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold tracking-widest uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
            Forensic Intelligence Module
          </div>
          <h2 className="text-4xl font-black text-white mb-2 tracking-tighter uppercase italic">
            STEGO <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-500">X-RAY</span>
          </h2>
          <p className="text-slate-500 text-xs font-medium tracking-wide">SCANNING PIXEL ANOMALIES & HIDDEN PAYLOADS</p>
        </div>

        <div className="space-y-6">
          {/* File Upload Area */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-purple-600 to-indigo-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative bg-slate-950 border-2 border-dashed border-slate-800 rounded-2xl p-6 text-center hover:border-purple-500/40 transition-all">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {!preview ? (
                <div className="space-y-2">
                  <p className="text-sm text-slate-400 font-bold uppercase tracking-tighter">Select Evidence Image</p>
                  <p className="text-[10px] text-slate-600 uppercase tracking-widest italic font-mono">PNG, JPG, WEBP</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <img src={preview} alt="Evidence" className="h-32 rounded-lg border border-purple-500/30 shadow-lg object-contain" />
                  <p className="text-[10px] text-purple-400 font-mono tracking-tighter truncate max-w-xs">{file?.name}</p>
                </div>
              )}
            </div>
          </div>
          
          <button 
            onClick={runStegoScan}
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-black text-xs text-white tracking-[0.3em] uppercase transition-all duration-300 shadow-xl ${
              loading 
                ? "bg-slate-800 text-slate-500 cursor-not-allowed animate-pulse" 
                : "bg-linear-to-r from-purple-600 to-indigo-600 hover:scale-[1.02] shadow-purple-900/20 active:scale-95"
            }`}
          >
            {loading ? "Decrypting Bitstream..." : "Initialize Neural Scan"}
          </button>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-center">
              <p className="text-rose-400 text-xs font-bold uppercase tracking-widest">{error}</p>
            </div>
          )}
        </div>

        {/* Forensic Report Area */}
        {result && (
          <div className={`mt-8 p-6 rounded-3xl border-2 animate-in fade-in slide-in-from-bottom-4 duration-500 ${
            result.status === 'CLEAN' ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-rose-500/5 border-rose-500/20 shadow-rose-900/20 shadow-2xl'
          }`}>
            <div className="flex justify-between items-start border-b border-slate-800/50 pb-4 mb-4">
              <div>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Status</p>
                <h4 className={`text-2xl font-black uppercase italic tracking-tighter ${result.status === 'CLEAN' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {result.status === 'CLEAN' ? '🛡️ AUTHENTIC' : '🚨 MALICIOUS'}
                </h4>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Threat Index</p>
                <p className={`text-xl font-mono font-black ${result.status === 'CLEAN' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {result.threat_score}%
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-[9px] font-black text-slate-500 uppercase mb-2 tracking-widest italic">Forensic Findings:</p>
                <p className="text-sm text-slate-300 font-medium italic leading-relaxed">"{result.verdict}"</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                {result.findings && result.findings.map((f: string, i: number) => (
                  <div key={i} className="text-[10px] text-slate-400 bg-slate-950/50 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
                    <span className={`w-1.5 h-1.5 rounded-full ${result.status === 'CLEAN' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]'}`}></span>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { animation: slide-up 0.5s ease-out forwards; }
      `}} />
    </div>
  );
}