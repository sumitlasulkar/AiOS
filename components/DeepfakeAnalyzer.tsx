"use client";

import { useState } from "react";
import Script from "next/script";

interface ReportData {
  verdict: string;
  confidence: string;
  findings: string[];
}

export default function DeepfakeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [caseIdInput, setCaseIdInput] = useState<string>("");
  const [finalCaseId, setFinalCaseId] = useState<string>("");
  
  // NAYA STATE: Analysis Mode ke liye
  const [analysisMode, setAnalysisMode] = useState<string>("DEEPFAKE");

  const [loading, setLoading] = useState<boolean>(false);
  const [report, setReport] = useState<ReportData | null>(null);
  const [error, setError] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setImagePreview(URL.createObjectURL(selectedFile));
      setReport(null); 
      setError("");
    }
  };

  const analyzeMedia = async () => {
    if (!file) {
      setError("Bhai, pehle koi image select kar lo!");
      return;
    }

    setLoading(true);
    setReport(null);
    setError("");

    const generatedId = caseIdInput.trim() !== "" 
      ? caseIdInput.toUpperCase() 
      : "KDCGC-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    
    setFinalCaseId(generatedId);

    // SMART PROMPT LOGIC: User ke selection ke hisab se AI ko alag instructions jayenge
    let prompt = "";
    
    if (analysisMode === "DEEPFAKE") {
      prompt = `Act as an expert digital forensics AI. Analyze this image to determine if it is a "DEEPFAKE" (face manipulation/swap) or "AUTHENTIC". Focus heavily on facial boundaries, skin tone matching, eye reflections, and unnatural blurring around the jawline or neck.
      You MUST respond strictly in VALID JSON format:
      { "verdict": "DEEPFAKE" or "AUTHENTIC", "confidence": "98%", "findings": ["point 1", "point 2", "point 3"] }`;
    } else {
      prompt = `Act as an expert digital forensics AI. Analyze this image to determine if it is "AI_GENERATED" (completely synthetic, e.g., Midjourney/DALL-E) or a "REAL_PHOTOGRAPH". Focus heavily on background logical consistency, text/letters making sense, weird finger/limb counts, unnatural hyper-smooth textures, and physics errors.
      You MUST respond strictly in VALID JSON format:
      { "verdict": "AI_GENERATED" or "REAL_PHOTOGRAPH", "confidence": "98%", "findings": ["point 1", "point 2", "point 3"] }`;
    }

    try {
      const response = await (window as any).puter.ai.chat(prompt, file);
      
      let responseText = "";
      if (typeof response === "string") {
        responseText = response;
      } else if (response && typeof response === "object") {
        responseText = response.text || response.message?.content || response.message || response.content || JSON.stringify(response);
      }

      if (!responseText || responseText === "{}" || responseText.trim() === "") {
        throw new Error("API Returned Empty Data.");
      }

      let cleanJson = responseText;
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        cleanJson = jsonMatch[0];
      }

      const parsedData: ReportData = JSON.parse(cleanJson);
      setReport(parsedData);
    } catch (err) {
      console.error("API Error:", err);
      setError("Analysis fail ho gaya. Console (F12) check karo.");
    } finally {
      setLoading(false);
    }
  };

  const downloadCertificate = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <Script src="https://js.puter.com/v2/" strategy="lazyOnload" />

      {/* --- Main App UI --- */}
      <div className="max-w-4xl mx-auto bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-[0_0_40px_rgba(30,58,138,0.1)] p-8 no-print">
        
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-indigo-500 mb-3 tracking-tight">
            UNIVERSAL FORENSICS HUB
          </h2>
          <p className="text-slate-400 text-sm tracking-wide uppercase">
            KDCGC Image Authentication System
          </p>
        </div>
        
        <div className="max-w-xl mx-auto space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Case ID Input */}
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 hover:border-slate-600 transition-colors">
              <label className="block text-cyan-400 text-xs font-bold mb-2 uppercase tracking-wider">
                Case ID (Optional)
              </label>
              <input
                type="text"
                placeholder="Auto-Generate"
                value={caseIdInput}
                onChange={(e) => setCaseIdInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-mono text-sm"
              />
            </div>

            {/* NAYA: Analysis Mode Dropdown */}
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 hover:border-slate-600 transition-colors">
              <label className="block text-cyan-400 text-xs font-bold mb-2 uppercase tracking-wider">
                Select Scan Mode
              </label>
              <select
                value={analysisMode}
                onChange={(e) => setAnalysisMode(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 cursor-pointer font-medium text-sm appearance-none"
              >
                <option value="DEEPFAKE">Deepfake Scan (Face Swap)</option>
                <option value="AI_GEN">AI Generation (Full Image)</option>
              </select>
            </div>
          </div>

          {/* Upload Area */}
          <div className="relative group cursor-pointer mt-4">
            <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 to-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-slate-900 border-2 border-dashed border-slate-700 rounded-2xl p-8 text-center hover:border-cyan-500/50 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="block w-full text-sm text-slate-400 file:mr-4 file:py-2.5 file:px-6 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-cyan-500/10 file:text-cyan-400 hover:file:bg-cyan-500/20 cursor-pointer mx-auto"
              />
            </div>
          </div>

          {imagePreview && (
            <div className="mt-4 flex flex-col items-center animate-fade-in">
              <div className="p-2 bg-slate-800 rounded-xl border border-slate-700 shadow-inner">
                <img src={imagePreview} alt="Target" className="h-48 w-auto rounded-lg object-contain" />
              </div>
            </div>
          )}

          <button
            onClick={analyzeMedia}
            disabled={loading}
            className={`w-full py-4 px-6 rounded-xl text-white font-bold tracking-wider uppercase transition-all duration-300 ${
              loading 
                ? "bg-slate-800 text-slate-400 border border-slate-700 cursor-not-allowed animate-pulse" 
                : "bg-linear-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] transform hover:-translate-y-1"
            }`}
          >
            {loading ? "Processing Neural Scan..." : `Initialize ${analysisMode === "DEEPFAKE" ? "Face" : "AI"} Analysis`}
          </button>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3">
              <span className="text-red-400">⚠️</span>
              <p className="text-red-400 text-sm font-medium">{error}</p>
            </div>
          )}
        </div>
      </div>

      {/* --- Certificate UI --- */}
      {report && (
        <div className="max-w-4xl mx-auto mt-12 animate-slide-up">
          <div className="flex justify-end mb-6 no-print">
            <button 
              onClick={downloadCertificate} 
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white py-2.5 px-5 rounded-lg shadow-lg transition-colors font-medium text-sm"
            >
              Export Secure PDF
            </button>
          </div>

          <div className="flex justify-center">
            <div id="certificate-area" className="w-full max-w-3xl bg-[#fdfbf7] text-slate-900 border-12 border-double border-slate-800 p-12 shadow-2xl relative overflow-hidden">
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none text-7xl font-black whitespace-nowrap">
                {report.verdict.replace('_', ' ')}
              </div>

              <div className="text-center border-b-2 border-slate-300 pb-6 mb-8">
                <h1 className="text-4xl font-serif font-black text-slate-900 tracking-widest uppercase">Certificate of Analysis</h1>
                <p className="text-xs tracking-[0.3em] text-slate-500 mt-3 uppercase font-bold">KDCGC Digital Forensics Division</p>
              </div>

              <div className="flex justify-between items-end mb-10">
                <div className="space-y-1">
                  <p className="text-slate-600 text-sm"><strong className="text-slate-900 uppercase text-xs tracking-wider">Date:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  <p className="text-slate-600 text-sm"><strong className="text-slate-900 uppercase text-xs tracking-wider">Case ID:</strong> {finalCaseId}</p>
                  <p className="text-slate-600 text-sm"><strong className="text-slate-900 uppercase text-xs tracking-wider">Scan Mode:</strong> {analysisMode === "DEEPFAKE" ? "Facial Manipulation" : "Generative AI Detection"}</p>
                </div>
                <div className={`px-4 py-3 border-4 font-black text-xl tracking-widest uppercase ${
                  report.verdict.includes('AUTHENTIC') || report.verdict.includes('REAL') 
                  ? 'border-green-700 text-green-700' 
                  : 'border-red-700 text-red-700'
                }`}>
                  {report.verdict.replace('_', ' ')}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-bold text-sm tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-2 mb-4">Executive Summary</h3>
                <p className="text-slate-700 leading-relaxed text-sm">
                  The provided digital media evidence has been thoroughly analyzed utilizing advanced AI vision models. Based on the {analysisMode === "DEEPFAKE" ? "facial boundary and texture analysis" : "background consistency and artifact inspection"}, the system has determined the media to be <strong className={`font-black uppercase ${report.verdict.includes('AUTHENTIC') || report.verdict.includes('REAL') ? 'text-green-700' : 'text-red-700'}`}>{report.verdict.replace('_', ' ')}</strong> with a statistical confidence score of <strong className="text-slate-900">{report.confidence}</strong>.
                </p>
              </div>

              <div className="mb-12">
                <h3 className="font-bold text-sm tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-2 mb-4">Forensic Findings</h3>
                <ul className="space-y-3">
                  {report.findings.map((finding: string, index: number) => (
                    <li key={index} className="flex items-start text-sm text-slate-700">
                      <span className="mr-3 text-slate-400">0{index + 1}.</span>
                      {finding}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-16 pt-8 flex justify-between items-end relative">
                <div className="text-center">
                  <div className="w-40 border-b border-slate-800 mb-2"></div>
                  <p className="text-[10px] tracking-widest text-slate-500 uppercase font-bold">Automated Forensics AI</p>
                </div>
                
                <div className="absolute right-0 bottom-0 transform -translate-y-4 -rotate-12 opacity-90">
                  <div className={`w-28 h-28 border-4 rounded-full flex flex-col items-center justify-center font-black text-xs tracking-widest uppercase text-center ${
                    report.verdict.includes('AUTHENTIC') || report.verdict.includes('REAL') 
                    ? 'border-green-800 text-green-800' 
                    : 'border-red-800 text-red-800'
                  }`}>
                    <span>Official</span>
                    <span className="text-sm my-1">{report.verdict.includes('AUTHENTIC') || report.verdict.includes('REAL') ? 'CLEAN' : 'FLAGGED'}</span>
                    <span>Seal</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body { background: white !important; }
          body * { visibility: hidden; }
          #certificate-area, #certificate-area * { visibility: visible; }
          #certificate-area { 
            position: absolute; 
            left: 50%; 
            top: 0; 
            transform: translateX(-50%);
            width: 100%; 
            max-width: 800px;
            box-shadow: none !important; 
            border: 8px double #1e293b !important;
            margin: 0 !important;
          }
          .no-print { display: none !important; }
        }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
      `}} />
    </div>
  );
}