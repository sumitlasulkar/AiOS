"use client";

import { useState, useEffect, useRef } from "react";
import { db } from "@/lib/firebase"; 
import { collection, addDoc, query, orderBy, onSnapshot, where, serverTimestamp } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, Bot, Headset, ArrowLeft, HeartPulse, ShieldCheck, Sparkles, 
  Loader2, Building, Phone, MapPin, Globe 
} from "lucide-react";

// Global Puter type for AI
declare const puter: any;

export default function SupportSection() {
  const [mode, setMode] = useState<'select' | 'ai' | 'call' | 'directory'>('select');
  
  // Chat States
  const [inputText, setInputText] = useState("");
  const [aiMessages, setAiMessages] = useState<{sender: string, text: string}[]>([
    { sender: "ai", text: "Hello Agent. I am Mind-Shield, your personal AI counselor. I know cyber threats can be stressful. How are you feeling right now?" }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Directory States
  const [locationInput, setLocationInput] = useState("");
  const [locationResult, setLocationResult] = useState("");
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);

  const currentUserId = "pratham_123";
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [aiMessages, mode]);

  // --- AI CHAT LOGIC (Using Puter.js) ---
  const sendAiMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText;
    setInputText("");
    setAiMessages(prev => [...prev, { sender: "user", text: userText }]);
    setIsAiTyping(true);

    try {
      const response = await puter.ai.chat(
        `You are 'Mind-Shield', a highly empathetic mental health AI for cybercrime victims. 
         Keep your response under 3 sentences. Be extremely supportive, validating, and calming. 
         The user says: "${userText}"`
      );

      let aiText = "I am processing your emotional state. Please take a deep breath.";
      if (typeof response === 'string') {
        aiText = response;
      } else if (response?.message?.content) {
        aiText = response.message.content; 
      } else if (response?.toString) {
        aiText = response.toString(); 
      }

      setAiMessages(prev => [...prev, { sender: "ai", text: aiText }]);
    } catch (error) {
      console.error(error);
      setAiMessages(prev => [...prev, { sender: "ai", text: "I'm having trouble connecting to my neural network right now. Please know you are not alone, take deep breaths." }]);
    } finally {
      setIsAiTyping(false);
    }
  };

  // --- AI LOCATION FINDER ---
  const searchAuthorities = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!locationInput.trim()) return;
    
    setIsSearchingLocation(true);
    setLocationResult("");

    try {
      const response = await puter.ai.chat(
        `You are an official cybercrime assistant. The user is located in or near: "${locationInput}". 
         Provide the exact address, or the closest official cyber cell / police station in this area. 
         Also mention standard helplines. Be extremely factual and concise.`
      );

      let resultText = "Data unavailable. Dial 1930.";
      if (typeof response === 'string') resultText = response;
      else if (response?.message?.content) resultText = response.message.content;
      else if (response?.toString) resultText = response.toString();

      setLocationResult(resultText);
    } catch (error) {
      setLocationResult("Network Error. Please dial 1930 immediately or visit cybercrime.gov.in");
    } finally {
      setIsSearchingLocation(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto h-[75vh] flex flex-col px-4 pb-10">
      
      <AnimatePresence mode="wait">
        
        {/* 🎛️ SELECTION MODE (Cards) */}
        {mode === 'select' && (
          <motion.div key="select" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="h-full flex flex-col items-center justify-center gap-8">
            <div className="text-center mb-4">
              <HeartPulse className="w-16 h-16 text-pink-500 mx-auto mb-4 animate-pulse drop-shadow-[0_0_20px_rgba(236,72,153,0.5)]" />
              <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Emergency Support</h2>
              <p className="text-gray-400 mt-2 text-sm max-w-md mx-auto">Choose your preferred method of support or find official authorities.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              
              {/* AI Option */}
              <button onClick={() => setMode('ai')} className="relative overflow-hidden group bg-white/5 backdrop-blur-xl border border-white/10 hover:border-purple-500/50 p-6 rounded-3xl text-left transition-all duration-500 shadow-2xl hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all" />
                <div>
                  <div className="p-3 bg-purple-500/20 w-fit rounded-2xl mb-4"><Bot className="w-6 h-6 text-purple-400" /></div>
                  <h3 className="text-xl font-black text-white mb-2">Talk to AI</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-6">Instant, judgement-free mental support from our empathetic AI model. Available 24/7.</p>
                </div>
                <div className="text-[10px] font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2"><Sparkles className="w-4 h-4"/> Initialize Mind-Shield</div>
              </button>

              {/* Direct Call Option */}
              <button onClick={() => setMode('call')} className="relative overflow-hidden group bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-500/50 p-6 rounded-3xl text-left transition-all duration-500 shadow-2xl hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all" />
                <div>
                  <div className="p-3 bg-cyan-500/20 w-fit rounded-2xl mb-4"><Phone className="w-6 h-6 text-cyan-400" /></div>
                  <h3 className="text-xl font-black text-white mb-2">Talk to Human</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-6">Get direct official helpline numbers to speak with government cyber-supporters immediately.</p>
                </div>
                <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2"><Headset className="w-4 h-4"/> View Helplines</div>
              </button>

              {/* Authorities Directory Option */}
              <button onClick={() => setMode('directory')} className="relative overflow-hidden group bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-500/50 p-6 rounded-3xl text-left transition-all duration-500 shadow-2xl hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all" />
                <div>
                  <div className="p-3 bg-blue-500/20 w-fit rounded-2xl mb-4"><Building className="w-6 h-6 text-blue-400" /></div>
                  <h3 className="text-xl font-black text-white mb-2">Authorities</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-6">Get official emails, portals, and locate the nearest Cyber Cell via AI.</p>
                </div>
                <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest flex items-center gap-2"><MapPin className="w-4 h-4"/> Find Cyber Cell</div>
              </button>

            </div>
          </motion.div>
        )}

        {/* 🤖 AI CHAT INTERFACE */}
        {mode === 'ai' && (
          <motion.div key="ai" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col h-full bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="flex items-center gap-4 p-5 bg-white/5 border-b border-white/10">
              <button onClick={() => setMode('select')} className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-white transition-all"><ArrowLeft className="w-5 h-5" /></button>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/20 rounded-lg"><Bot className="w-5 h-5 text-purple-400" /></div>
                <div>
                  <h3 className="font-black text-white">Mind-Shield AI</h3>
                  <p className="text-[10px] text-purple-400 uppercase tracking-widest font-bold animate-pulse">Online & Listening</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {aiMessages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] md:max-w-md p-4 rounded-2xl text-sm leading-relaxed ${msg.sender === 'user' ? 'bg-white/10 text-white rounded-tr-sm' : 'bg-purple-500/10 border border-purple-500/30 text-purple-100 rounded-tl-sm'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isAiTyping && (
                <div className="flex items-start">
                  <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-2xl rounded-tl-sm flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
                    <span className="text-xs text-purple-300 font-medium">Processing emotions...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={sendAiMessage} className="p-4 bg-black/20 border-t border-white/10 flex gap-2">
              <input value={inputText} onChange={(e) => setInputText(e.target.value)} disabled={isAiTyping} placeholder="Share what you are feeling..." className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 text-sm text-white outline-none focus:border-purple-500/50 transition-all disabled:opacity-50" />
              <button type="submit" disabled={!inputText.trim() || isAiTyping} className="px-6 bg-purple-600 text-white rounded-2xl disabled:opacity-50 hover:bg-purple-500 transition-all shadow-lg"><Send className="w-5 h-5" /></button>
            </form>
          </motion.div>
        )}

        {/* 📞 DIRECT HELPLINES INTERFACE (Replaced Human Chat) */}
        {mode === 'call' && (
          <motion.div key="call" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col h-full bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="flex items-center gap-4 p-5 bg-white/5 border-b border-white/10">
              <button onClick={() => setMode('select')} className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-white transition-all"><ArrowLeft className="w-5 h-5" /></button>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan-500/20 rounded-lg"><Phone className="w-5 h-5 text-cyan-400" /></div>
                <div>
                  <h3 className="font-black text-white">Direct Helplines</h3>
                  <p className="text-[10px] text-cyan-400 uppercase tracking-widest font-bold">Talk to Authorities</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              <p className="text-center text-gray-400 text-sm mb-6 border border-dashed border-white/10 p-4 rounded-2xl">
                Tap any number below to directly dial official government cybercrime and emergency supporters.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a href="tel:1930" className="p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl hover:bg-cyan-500/20 transition-all flex items-center justify-between group">
                  <div>
                    <h4 className="text-3xl font-black text-white tracking-tighter">1930</h4>
                    <p className="text-xs text-cyan-400 uppercase tracking-widest font-bold mt-1">Cyber Crime Helpline</p>
                  </div>
                  <div className="p-3 bg-cyan-500/20 rounded-full group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-cyan-400" />
                  </div>
                </a>

                <a href="tel:112" className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-between group">
                  <div>
                    <h4 className="text-3xl font-black text-white tracking-tighter">112</h4>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mt-1">National Emergency</p>
                  </div>
                  <div className="p-3 bg-white/10 rounded-full group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-gray-400" />
                  </div>
                </a>

                <a href="tel:1091" className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-between group">
                  <div>
                    <h4 className="text-3xl font-black text-white tracking-tighter">1091</h4>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mt-1">Women Helpline</p>
                  </div>
                  <div className="p-3 bg-white/10 rounded-full group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-gray-400" />
                  </div>
                </a>

                <a href="tel:155260" className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-between group">
                  <div>
                    <h4 className="text-3xl font-black text-white tracking-tighter">155260</h4>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mt-1">Financial Fraud</p>
                  </div>
                  <div className="p-3 bg-white/10 rounded-full group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-gray-400" />
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* 🏢 AUTHORITIES DIRECTORY & LOCATOR */}
        {mode === 'directory' && (
          <motion.div key="directory" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col h-full bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="flex items-center gap-4 p-5 bg-white/5 border-b border-white/10">
              <button onClick={() => setMode('select')} className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-white transition-all"><ArrowLeft className="w-5 h-5" /></button>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg"><Building className="w-5 h-5 text-blue-400" /></div>
                <div>
                  <h3 className="font-black text-white">Authorities Directory</h3>
                  <p className="text-[10px] text-blue-400 uppercase tracking-widest font-bold">Official Govt Contacts</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
              
              {/* Static Portal Cards */}
              <div>
                <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4">Official Portals</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
                    <div className="p-3 bg-white/10 rounded-full"><Globe className="text-gray-300 w-6 h-6" /></div>
                    <div>
                      <p className="text-sm font-black text-white tracking-wide">cybercrime.gov.in</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Main Portal</p>
                    </div>
                  </div>
                  <div className="p-5 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
                    <div className="p-3 bg-white/10 rounded-full"><ShieldCheck className="text-gray-300 w-6 h-6" /></div>
                    <div>
                      <p className="text-sm font-black text-white tracking-wide">cert-in.org.in</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Cyber Emergency Team</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Location Finder */}
              <div className="border-t border-white/10 pt-8">
                <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2"><MapPin className="w-4 h-4" /> AI Cyber Cell Locator</h4>
                <form onSubmit={searchAuthorities} className="bg-white/3 border border-white/10 p-5 rounded-3xl space-y-4">
                  <p className="text-sm text-gray-300 font-medium">Enter your City or Pincode, and AI will find the exact or nearest official Cyber Cell.</p>
                  <div className="flex gap-2">
                    <input 
                      value={locationInput} 
                      onChange={(e) => setLocationInput(e.target.value)} 
                      placeholder="e.g., Andheri, Mumbai or 400053" 
                      className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-500/50 transition-all"
                    />
                    <button type="submit" disabled={!locationInput.trim() || isSearchingLocation} className="px-6 bg-blue-600 text-white rounded-xl font-bold uppercase tracking-widest disabled:opacity-50 hover:bg-blue-500 transition-all shadow-lg text-xs">
                      {isSearchingLocation ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : "Locate"}
                    </button>
                  </div>
                  
                  {/* Results Box */}
                  {locationResult && (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-5 bg-blue-500/10 border border-blue-500/30 rounded-2xl">
                      <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest mb-2 flex items-center gap-2"><Sparkles className="w-3 h-3" /> Search Results</p>
                      <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">{locationResult}</p>
                    </motion.div>
                  )}
                </form>
              </div>

            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}