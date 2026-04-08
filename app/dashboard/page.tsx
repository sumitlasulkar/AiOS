"use client";

import { useState } from "react";
import { 
  ShieldCheck, 
  LayoutDashboard, 
  ScanEye, 
  GlobeLock, 
  MailWarning, 
  FileSearch, 
  KeyRound,
  Menu,
  X,
  Bot,
  CheckCircle2,
  Award,
  BrainCircuit,
  Download,
  SendHorizontal
} from "lucide-react";
import Script from "next/script";

// Components
import DeepfakeAnalyzer from "@/components/DeepfakeAnalyzer";
import WebShield from "@/components/WebShield";
import MessageSentinel from "@/components/MessageSentinel";
import StegoScanner from "@/components/scanner"; 
import PasswordIntelligence from "@/components/PasswordIntelligence";

const CYBER_RULES = [
  "Enable Multi-Factor Authentication (MFA) on all accounts.",
  "Use unique, 16+ character passwords for every platform.",
  "Never reuse the same password across multiple sites.",
  "Keep your OS and software updated to patch vulnerabilities.",
  "Never click on unsolicited links in emails or SMS.",
  "Always verify the sender's email address in official comms.",
  "Avoid conducting financial transactions on Public Wi-Fi.",
  "Use a reputable VPN when connecting to untrusted networks.",
  "Regularly backup critical data to an offline hard drive.",
  "Lock your devices immediately when stepping away.",
  "Review and revoke unnecessary app permissions.",
  "Disable Bluetooth and Wi-Fi when not actively using them.",
  "Ensure URLs start with HTTPS before entering data.",
  "Be skeptical of urgent requests (Social Engineering).",
  "Never plug in found or unknown USB flash drives.",
  "Change the default admin password on your home router.",
  "Use a dedicated password manager to store credentials.",
  "Limit the personal information you share on social media.",
  "Install and update robust Endpoint Detection (Antivirus).",
  "Report any suspicious system activity to IT immediately."
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [completedRules, setCompletedRules] = useState<number[]>([]);
  const [activeAIIndex, setActiveAIIndex] = useState<number | null>(null);
  
  // Naya State Q&A Chat ke liye
  const [aiChat, setAiChat] = useState<{ index: number; question: string; answer: string; isLoading: boolean } | null>(null);
  const [userQuery, setUserQuery] = useState("");
  
  const [showAward, setShowAward] = useState(false);

  const progressPercentage = Math.round((completedRules.length / CYBER_RULES.length) * 100);

  const navItems = [
    { id: "dashboard", label: "Command Center", icon: LayoutDashboard, color: "text-cyan-400" },
    { id: "deepfake", label: "Media Forensics", icon: ScanEye, color: "text-indigo-400" },
    { id: "webshield", label: "Web Shield", icon: GlobeLock, color: "text-emerald-400" },
    { id: "sentinel", label: "Inbox Sentinel", icon: MailWarning, color: "text-orange-400" },
    { id: "stego", label: "Stego X-Ray", icon: FileSearch, color: "text-purple-400" },
    { id: "password", label: "Pass Intelligence", icon: KeyRound, color: "text-blue-400" },
  ];

  // Button dabane pe chat box open karne ka function
  const openChatBox = (index: number) => {
    if (activeAIIndex === index) {
      setActiveAIIndex(null);
      setAiChat(null);
    } else {
      setActiveAIIndex(index);
      setAiChat(null);
      setUserQuery("");
    }
  };

  // AI se Question poochne ka function
  const handleAskAI = async (index: number, rule: string) => {
    if (!userQuery.trim()) return;

    setAiChat({ index, question: userQuery, answer: "", isLoading: true });

    const prompt = `You are a strict, professional cybersecurity instructor. 
    A user is asking a question regarding this specific cybersecurity rule: "${rule}".
    User's Question: "${userQuery}".
    Provide a direct, technical, yet easy-to-understand 2-3 sentence answer. Do not use markdown.`;

    try {
      const response = await (window as any).puter.ai.chat(prompt);
      
      let extractedText = "";
      if (typeof response === "string") extractedText = response;
      else if (response?.text) extractedText = response.text;
      else if (response?.message?.content) extractedText = response.message.content;
      
      setAiChat({ index, question: userQuery, answer: extractedText, isLoading: false });
      setUserQuery("");

      // Mark Rule as completed after asking a question
      if (!completedRules.includes(index)) {
        const newCompleted = [...completedRules, index];
        setCompletedRules(newCompleted);
        if (newCompleted.length === CYBER_RULES.length) {
          setTimeout(() => setShowAward(true), 1000);
        }
      }
    } catch (e) {
      console.error(e);
      setAiChat({ index, question: userQuery, answer: "Connection lost. Neural network failed to process the query.", isLoading: false });
    }
  };

  const downloadCertificate = () => {
    window.print();
  };

  const renderContent = () => {
    switch (activeTab) {
      case "deepfake": return <div className="animate-in fade-in zoom-in-95 duration-500"><DeepfakeAnalyzer /></div>;
      case "webshield": return <div className="animate-in fade-in zoom-in-95 duration-500"><WebShield /></div>;
      case "sentinel": return <div className="animate-in fade-in zoom-in-95 duration-500"><MessageSentinel /></div>;
      case "stego": return <div className="animate-in fade-in zoom-in-95 duration-500"><StegoScanner /></div>;
      case "password": return <div className="animate-in fade-in zoom-in-95 duration-500"><PasswordIntelligence /></div>;
      default:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 p-4 md:p-8 relative">
            
            <div className="no-print">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-4 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                System Online
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] uppercase italic">
                AiOS Command Center
              </h1>
              <p className="text-slate-400 mt-2 font-medium text-sm md:text-base tracking-wide">
                Welcome back, Agent. Monitoring active forensic systems...
              </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 no-print">

              {/* CARD 1: CYBER AWARENESS & AI TRAINING */}
              <div className="xl:col-span-2 relative overflow-hidden bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-4xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)] flex flex-col h-137.5">
                
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 z-10 border-b border-slate-800 pb-4">
                  <div>
                    <h2 className="text-2xl font-black text-white tracking-tight uppercase flex items-center gap-2">
                      <BrainCircuit className="w-6 h-6 text-cyan-400" /> Neural Training
                    </h2>
                    <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-[0.3em] font-bold">Operator Security Protocol</p>
                  </div>
                  <div className="mt-4 sm:mt-0 text-right w-full sm:w-auto">
                    <p className="text-3xl font-black text-cyan-400 tracking-tighter">{progressPercentage}%</p>
                    <div className="w-full sm:w-32 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
                       <div className="h-full bg-cyan-400 transition-all duration-1000" style={{ width: `${progressPercentage}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar z-10 relative">
                  
                  {/* AWARD OVERLAY */}
                  {showAward && (
                    <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center rounded-xl animate-in zoom-in duration-500 border border-yellow-500/30">
                      <div className="w-24 h-24 bg-linear-to-tr from-yellow-400 to-amber-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(250,204,21,0.5)] animate-bounce mb-6">
                        <Award className="w-12 h-12 text-white" />
                      </div>
                      <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">Honor Award</h3>
                      <p className="text-yellow-400 font-bold tracking-widest uppercase text-xs text-center max-w-sm mb-8">
                        Protocol Completed. You are now a certified AiOS Cyber Operator.
                      </p>
                      <button 
                        onClick={downloadCertificate}
                        className="flex items-center gap-2 px-8 py-4 bg-linear-to-r from-yellow-500 to-amber-600 hover:scale-105 active:scale-95 transition-all rounded-xl font-black text-white uppercase tracking-widest text-xs shadow-[0_0_20px_rgba(250,204,21,0.4)]"
                      >
                        <Download className="w-4 h-4" /> Export Certificate
                      </button>
                    </div>
                  )}

                  {CYBER_RULES.map((rule, idx) => {
                    const isCompleted = completedRules.includes(idx);
                    const isChatOpen = activeAIIndex === idx;

                    return (
                      <div key={idx} className={`p-4 rounded-xl border transition-all duration-300 ${isCompleted ? 'bg-cyan-500/5 border-cyan-500/20' : 'bg-slate-950/50 border-slate-800'}`}>
                        <div className="flex items-start gap-3">
                          <div className="mt-1">
                            {isCompleted ? (
                              <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                            ) : (
                              <div className="w-5 h-5 rounded-full border-2 border-slate-700 flex items-center justify-center text-[8px] font-bold text-slate-500">{idx + 1}</div>
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <p className={`text-sm font-medium ${isCompleted ? 'text-slate-200' : 'text-slate-400'}`}>
                              {rule}
                            </p>
                            
                            {/* --- INTERACTIVE AI CHAT BOX --- */}
                            {isChatOpen && (
                              <div className="mt-4 p-4 bg-[#050810] rounded-xl border border-cyan-500/30 animate-in slide-in-from-top-2 shadow-inner">
                                <p className="text-[9px] font-black text-cyan-500 uppercase tracking-widest mb-3">Ask Neural AI about this rule:</p>
                                
                                <div className="flex gap-2">
                                  <input 
                                    type="text" 
                                    placeholder="e.g. Why is MFA necessary?"
                                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                                    value={userQuery}
                                    onChange={(e) => setUserQuery(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAskAI(idx, rule)}
                                    disabled={aiChat?.isLoading}
                                  />
                                  <button 
                                    onClick={() => handleAskAI(idx, rule)}
                                    disabled={!userQuery.trim() || aiChat?.isLoading}
                                    className="p-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 text-white rounded-lg transition-colors"
                                  >
                                    <SendHorizontal className="w-4 h-4" />
                                  </button>
                                </div>

                                {aiChat && aiChat.index === idx && (
                                  <div className="mt-4 pt-4 border-t border-slate-800/50 space-y-3">
                                    <div className="flex gap-2">
                                      <span className="text-[10px] text-slate-500 mt-0.5">You:</span>
                                      <p className="text-xs text-slate-300 font-medium">{aiChat.question}</p>
                                    </div>
                                    <div className="flex gap-2 items-start">
                                      <Bot className="w-3 h-3 text-cyan-400 mt-1 shrink-0" />
                                      {aiChat.isLoading ? (
                                        <p className="text-xs text-cyan-400 italic animate-pulse">Computing response...</p>
                                      ) : (
                                        <p className="text-xs text-cyan-100 leading-relaxed font-mono">
                                          {aiChat.answer}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          <button 
                            onClick={() => openChatBox(idx)}
                            title="Open AI Chat"
                            className={`p-2 rounded-lg border transition-all shrink-0 ${
                              isChatOpen ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]' :
                              isCompleted ? 'bg-slate-900 border-slate-800 text-slate-500 hover:text-cyan-400' : 
                              'bg-slate-800 border-slate-700 text-slate-300 hover:bg-cyan-600 hover:border-cyan-500'
                            }`}
                          >
                            <Bot className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CARD 2 & 3 CONTAINER */}
              <div className="flex flex-col gap-6">
                <div className="relative overflow-hidden bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-4xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)] group hover:border-purple-500/30 transition-all duration-500">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[50px] pointer-events-none"></div>
                   <div className="flex justify-between items-start mb-6">
                      <div>
                        <h2 className="text-xl font-black text-white tracking-tight uppercase">Engines</h2>
                        <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-bold">Live Modules</p>
                      </div>
                      <div className="p-2 bg-purple-500/10 rounded-xl border border-purple-500/30">
                        <LayoutDashboard className="w-5 h-5 text-purple-400" />
                      </div>
                   </div>
                   <div className="grid grid-cols-1 gap-3">
                      {navItems.slice(1, 5).map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-slate-950/50 p-3 rounded-xl border border-slate-800 hover:border-purple-500/30 transition-colors">
                          <item.icon className={`w-4 h-4 ${item.color}`} />
                          <span className="text-[11px] font-bold text-slate-300 uppercase tracking-widest truncate">{item.label}</span>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="relative flex-1 overflow-hidden bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-4xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)] group hover:border-blue-500/30 transition-all duration-500">
                   <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-blue-500/50 animate-[spin_10s_linear_infinite] absolute inset-0"></div>
                        <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center border border-blue-500/30">
                          <GlobeLock className="w-8 h-8 text-blue-400" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white uppercase tracking-widest">Global Link</h3>
                        <p className="text-[10px] text-slate-400 mt-2 font-mono uppercase">Neural Net Synced.</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>

            {/* PRINTABLE CERTIFICATE */}
            <div id="print-certificate" className="hidden print-block w-full max-w-4xl mx-auto bg-white text-slate-900 border-16 border-double border-slate-800 p-16 relative">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none text-9xl font-black uppercase whitespace-nowrap">AiOS</div>
               
               <div className="text-center border-b-4 border-slate-800 pb-8 mb-12">
                 <Award className="w-20 h-20 mx-auto text-slate-900 mb-4" />
                 <h1 className="text-5xl font-serif font-black uppercase tracking-widest">Certificate of Excellence</h1>
                 <p className="text-sm tracking-[0.4em] text-slate-500 mt-4 uppercase font-bold">AiOS Cybersecurity Division</p>
               </div>

               <div className="text-center space-y-8 mb-16">
                 <p className="text-lg italic text-slate-600">This certifies that</p>
                 <h2 className="text-6xl font-black uppercase tracking-tighter border-b-2 border-slate-300 pb-2 inline-block">Agent Pratham</h2>
                 <p className="text-lg italic text-slate-600">has successfully completed the rigorous</p>
                 <h3 className="text-2xl font-bold uppercase tracking-widest">Neural Training & Cybersecurity Protocol</h3>
                 <p className="max-w-2xl mx-auto text-sm text-slate-500 leading-relaxed">
                   Demonstrating exceptional awareness in threat mitigation, password intelligence, digital forensics, and secure operational practices.
                 </p>
               </div>

               <div className="flex justify-between items-end mt-20 pt-8 border-t-2 border-slate-200">
                 <div className="text-center">
                   <p className="text-sm font-bold uppercase mb-2">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                   <div className="w-40 border-t border-slate-800 mx-auto"></div>
                   <p className="text-xs tracking-widest text-slate-500 uppercase mt-2">Date of Issue</p>
                 </div>

                 <div className="w-32 h-32 border-4 border-slate-900 rounded-full flex flex-col items-center justify-center transform -rotate-12">
                   <ShieldCheck className="w-8 h-8 mb-1" />
                   <span className="text-[10px] font-black uppercase tracking-widest">Official</span>
                   <span className="text-[8px] font-bold uppercase tracking-widest">Seal</span>
                 </div>
               </div>
            </div>

          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#02040a] text-slate-200 overflow-hidden font-sans selection:bg-cyan-500/30 relative">
      <Script src="https://js.puter.com/v2/" strategy="lazyOnload" />
      
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none no-print"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none no-print"></div>

      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800 z-50 flex items-center justify-between px-4 no-print">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-linear-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <ShieldCheck className="w-5 h-5 text-white" />
           </div>
           <span className="font-black tracking-widest uppercase italic text-sm">AiOS</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-400 hover:text-white">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <aside className={`fixed md:relative top-16 md:top-0 left-0 h-[calc(100vh-4rem)] md:h-screen w-full md:w-72 bg-slate-950/50 backdrop-blur-2xl border-r border-slate-800/60 z-40 transform transition-transform duration-500 ease-in-out flex flex-col no-print ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="hidden md:flex items-center gap-3 h-24 px-8 border-b border-slate-800/50">
           <div className="w-10 h-10 bg-linear-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.4)]">
              <ShieldCheck className="w-6 h-6 text-white" />
           </div>
           <div>
             <h1 className="font-black text-xl tracking-widest uppercase italic leading-none">AiOS</h1>
             <span className="text-[9px] font-bold text-cyan-500 tracking-[0.3em] uppercase">Security Suite</span>
           </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-8 px-4 space-y-2 custom-scrollbar">
          <p className="px-4 text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-4">Forensic Modules</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false); 
              }}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 group ${
                activeTab === item.id 
                  ? "bg-slate-800/80 border border-slate-700 shadow-lg" 
                  : "hover:bg-slate-900/50 border border-transparent hover:border-slate-800"
              }`}
            >
              <div className={`p-2 rounded-xl transition-colors ${activeTab === item.id ? 'bg-slate-950' : 'bg-slate-900 group-hover:bg-slate-950'}`}>
                 <item.icon className={`w-5 h-5 ${activeTab === item.id ? item.color : 'text-slate-500 group-hover:text-slate-300'}`} />
              </div>
              <span className={`text-xs font-bold uppercase tracking-widest transition-colors ${
                activeTab === item.id ? "text-white" : "text-slate-500 group-hover:text-slate-300"
              }`}>
                {item.label}
              </span>
              {activeTab === item.id && (
                <div className={`w-1.5 h-1.5 rounded-full ml-auto shadow-[0_0_8px_currentColor] ${item.color.replace('text-', 'bg-')}`}></div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-800/50">
           <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center font-black text-slate-400">
                  AS
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-black text-white uppercase truncate">AiOS</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest truncate">SHEILD</p>
              </div>
           </div>
        </div>
      </aside>

      <main className="flex-1 h-screen overflow-y-auto relative pt-16 md:pt-0 scroll-smooth custom-scrollbar">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #334155; }
        
        .print-block { display: none; }
        
        @media print {
          body { background: white !important; color: black !important; margin: 0; padding: 0; }
          .no-print { display: none !important; }
          .print-block { display: block !important; }
          @page { size: landscape; margin: 0; }
          #print-certificate { position: absolute; left: 0; top: 0; width: 100vw; height: 100vh; background: white !important; border: 16px double #1e293b !important; }
        }
      `}} />
    </div>
  );
}