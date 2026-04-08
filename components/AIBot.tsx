"use client";

import { useState, useEffect, useRef } from "react";
import { db } from "@/lib/firebase"; 
import { collection, addDoc, query, orderBy, onSnapshot, where, serverTimestamp, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, Bot, ShieldAlert, Sparkles, Loader2, 
  Phone, Plus, MessageSquare, Trash2, Edit3, Check, X, AlertTriangle, ArrowLeft
} from "lucide-react";

// Global Puter type for AI
declare const puter: any;

export default function Aibots() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [activeSession, setActiveSession] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  
  // States
  const [inputText, setInputText] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [showHelplines, setShowHelplines] = useState(false);
  
  // Rename State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const currentUserId = "pratham_123";
  const chatEndRef = useRef<HTMLDivElement>(null);

  // 1. Fetch User's Chat Sessions
  useEffect(() => {
    const q = query(collection(db, "chat_sessions"), where("userId", "==", currentUserId), orderBy("updatedAt", "desc"));
    const unsub = onSnapshot(q, (snap: any) => {
      const fetchedSessions = snap.docs.map((d: any) => ({ id: d.id, ...d.data() }));
      setSessions(fetchedSessions);
    });
    return () => unsub();
  }, []);

  // 2. Fetch Messages for Active Session
  useEffect(() => {
    if (!activeSession) return;
    const q = query(collection(db, "chat_messages"), where("sessionId", "==", activeSession.id), orderBy("timestamp", "asc"));
    const unsub = onSnapshot(q, (snap: any) => {
      setMessages(snap.docs.map((d: any) => ({ id: d.id, ...d.data() })));
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    });
    return () => unsub();
  }, [activeSession]);

  // 3. Create New Incident Protocol (New Chat)
  const createNewSession = async () => {
    const docRef = await addDoc(collection(db, "chat_sessions"), {
      userId: currentUserId,
      title: "New Incident Log",
      updatedAt: serverTimestamp(),
      createdAt: serverTimestamp()
    });
    setActiveSession({ id: docRef.id, title: "New Incident Log" });
    
    // Initial AI Greeting
    await addDoc(collection(db, "chat_messages"), {
      sessionId: docRef.id,
      sender: "ai",
      text: "🚨 **AIOS Incident Commander Online.**\n\nAgent, state your emergency clearly. What happened? Provide details like platforms involved, financial loss, or compromised accounts so I can generate a Tactical Defense Protocol.",
      timestamp: serverTimestamp()
    });
  };

  // 4. Send Message to AI
  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeSession) return;

    const userText = inputText;
    setInputText("");
    setIsAiTyping(true);

    try {
      // Save User Message
      await addDoc(collection(db, "chat_messages"), {
        sessionId: activeSession.id,
        sender: "user",
        text: userText,
        timestamp: serverTimestamp()
      });

      // Update Session Timestamp & Title (Auto-rename if it's the first user message)
      if (messages.length <= 1) {
        await updateDoc(doc(db, "chat_sessions", activeSession.id), { 
          title: userText.substring(0, 25) + "...",
          updatedAt: serverTimestamp() 
        });
      } else {
        await updateDoc(doc(db, "chat_sessions", activeSession.id), { updatedAt: serverTimestamp() });
      }

      // Tactical AI Prompt via Puter
      const systemPrompt = `You are the 'AIOS Tactical Commander', a highly advanced, no-nonsense cyber-defense AI.
      The user is reporting a cyber incident. 
      Analyze the situation and reply ONLY in the following strict format:
      
      ⚠️ **THREAT ANALYSIS:** (Brief 1-line analysis)
      
      🛡️ **IMMEDIATE ACTIONS (DO THIS NOW):**
      - Action 1
      - Action 2
      
      🚫 **WHAT NOT TO DO:**
      - Mistake to avoid 1
      - Mistake to avoid 2
      
      📞 **WHOM TO CONTACT:**
      - (Relevant authority, e.g., Dial 1930 for India financial fraud, or specific platform support)
      
      Keep it extremely practical, urgent, and professional. The user's report is: "${userText}"`;

      const response = await puter.ai.chat(systemPrompt);

      let aiText = "Network Error. Dial 1930 immediately.";
      if (typeof response === 'string') aiText = response;
      else if (response?.message?.content) aiText = response.message.content;
      else if (response?.toString) aiText = response.toString();

      // Save AI Message
      await addDoc(collection(db, "chat_messages"), {
        sessionId: activeSession.id,
        sender: "ai",
        text: aiText,
        timestamp: serverTimestamp()
      });

    } catch (error) {
      console.error(error);
      await addDoc(collection(db, "chat_messages"), {
        sessionId: activeSession.id,
        sender: "ai",
        text: "⚠️ Neural connection lost. If this is an emergency, click 'Escalate to Authorities' immediately.",
        timestamp: serverTimestamp()
      });
    } finally {
      setIsAiTyping(false);
    }
  };

  // 5. Delete & Rename Session
  const deleteSession = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Permanently delete this incident log?")) {
      await deleteDoc(doc(db, "chat_sessions", id));
      if (activeSession?.id === id) setActiveSession(null);
    }
  };

  const saveRename = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (editName.trim()) {
      await updateDoc(doc(db, "chat_sessions", id), { title: editName });
    }
    setEditingId(null);
  };

  // Helper to format basic Markdown-like text
  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.includes('**')) {
        const parts = line.split('**');
        return <p key={i} className="mb-2">{parts.map((p, j) => j % 2 === 1 ? <strong key={j} className="text-white">{p}</strong> : p)}</p>;
      }
      return <p key={i} className="mb-1">{line}</p>;
    });
  };

  return (
    <div className="flex h-[80vh] w-full max-w-6xl mx-auto bg-white/2 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
      
      {/* 📱 SIDEBAR (History) */}
      <div className={`w-full md:w-1/3 flex flex-col border-r border-white/10 bg-black/40 ${activeSession && !showHelplines ? 'hidden md:flex' : 'flex'}`}>
        
        <div className="p-5 border-b border-white/5 bg-white/5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-black text-white uppercase tracking-tighter">Incident Logs</h2>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Encrypted Archive</p>
          </div>
        </div>

        <div className="p-4">
          <button onClick={createNewSession} className="w-full flex items-center justify-center gap-2 p-4 bg-red-600/20 text-red-400 border border-red-500/30 rounded-2xl hover:bg-red-600/30 transition-all font-bold text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(239,68,68,0.15)]">
            <Plus className="w-4 h-4" /> Declare Emergency
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2 custom-scrollbar">
          {sessions.length === 0 ? <p className="text-center text-xs text-gray-600 mt-4 uppercase">No logs found.</p> :
            sessions.map((session) => (
              <div key={session.id} onClick={() => {setActiveSession(session); setShowHelplines(false);}} className={`w-full flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all group ${activeSession?.id === session.id ? 'bg-white/10 border border-white/20' : 'hover:bg-white/5 border border-transparent'}`}>
                
                <div className="flex items-center gap-3 flex-1 overflow-hidden">
                  <MessageSquare className={`w-5 h-5 shrink-0 ${activeSession?.id === session.id ? 'text-cyan-400' : 'text-gray-500'}`} />
                  {editingId === session.id ? (
                    <input autoFocus value={editName} onClick={(e) => e.stopPropagation()} onChange={(e) => setEditName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && saveRename(session.id, e as any)} className="flex-1 bg-black/50 border border-cyan-500/50 rounded-lg px-2 py-1 text-sm text-white outline-none" />
                  ) : (
                    <p className="text-sm font-bold text-gray-200 truncate">{session.title}</p>
                  )}
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {editingId === session.id ? (
                    <button onClick={(e) => saveRename(session.id, e)} className="p-1.5 text-green-400 hover:bg-white/10 rounded-lg"><Check className="w-4 h-4"/></button>
                  ) : (
                    <button onClick={(e) => {e.stopPropagation(); setEditingId(session.id); setEditName(session.title);}} className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg"><Edit3 className="w-4 h-4"/></button>
                  )}
                  <button onClick={(e) => deleteSession(session.id, e)} className="p-1.5 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 rounded-lg"><Trash2 className="w-4 h-4"/></button>
                </div>
              </div>
            ))
          }
        </div>
      </div>

      {/* 💬 CHAT AREA / HELPLINES */}
      <div className={`w-full md:w-2/3 flex flex-col relative ${!activeSession || showHelplines ? 'hidden md:flex' : 'flex'}`}>
        
        {/* Empty State */}
        {!activeSession ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500 p-8 text-center">
            <ShieldAlert className="w-20 h-20 mb-6 opacity-20 text-red-500" />
            <h3 className="text-xl font-black uppercase text-white mb-2">AIOS Commander Offline</h3>
            <p className="text-sm">Select a log from the archive or declare a new emergency.</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="h-20 flex items-center justify-between px-6 bg-white/5 border-b border-white/10 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <button onClick={() => setActiveSession(null)} className="md:hidden p-2 text-gray-400 hover:text-white bg-white/5 rounded-xl"><ArrowLeft className="w-5 h-5"/></button>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-500/20 rounded-lg"><Bot className="w-5 h-5 text-red-400" /></div>
                  <div>
                    <h3 className="font-black text-white text-lg">AIOS Commander</h3>
                    <p className="text-[10px] text-red-400 uppercase tracking-widest font-bold flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Active Threat Mode</p>
                  </div>
                </div>
              </div>
              <button onClick={() => setShowHelplines(true)} className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded-xl font-bold text-xs uppercase tracking-widest transition-all">
                <Phone className="w-4 h-4" /> Escalate to Human
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-linear-to-b from-transparent to-red-500/2">
              {messages.map((msg) => {
                const isMe = msg.sender === 'user';
                return (
                  <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-end gap-2 max-w-[90%] md:max-w-[80%]">
                      {!isMe && <div className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/50 flex items-center justify-center shrink-0 mb-1"><Bot className="w-5 h-5 text-red-400"/></div>}
                      
                      <div className={`p-5 rounded-2xl text-sm leading-relaxed ${isMe ? 'bg-white/10 border border-white/20 text-white rounded-br-sm' : 'bg-red-500/5 border border-red-500/20 text-gray-300 rounded-bl-sm shadow-[0_0_20px_rgba(239,68,68,0.05)]'}`}>
                        {formatText(msg.text)}
                      </div>
                    </div>
                  </div>
                )
              })}
              
              {isAiTyping && (
                <div className="flex items-end gap-2">
                  <div className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/50 flex items-center justify-center shrink-0"><Bot className="w-5 h-5 text-red-400"/></div>
                  <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-2xl rounded-bl-sm flex items-center gap-3">
                    <Loader2 className="w-4 h-4 text-red-400 animate-spin" />
                    <span className="text-xs text-red-400 font-bold uppercase tracking-widest animate-pulse">Generating Tactical Protocol...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={sendMessage} className="p-4 bg-black/40 border-t border-white/10 flex gap-2">
              <input value={inputText} onChange={(e) => setInputText(e.target.value)} disabled={isAiTyping} placeholder="Describe the incident (e.g., My Instagram was hacked and they are asking for money...)" className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-red-500/50 transition-all disabled:opacity-50" />
              <button type="submit" disabled={!inputText.trim() || isAiTyping} className="px-6 bg-red-600 text-white rounded-2xl disabled:opacity-50 hover:bg-red-500 transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)]"><Send className="w-5 h-5" /></button>
            </form>
          </>
        )}
      </div>

      {/* 📞 ESCALATION PANEL (Talk to Human / Helplines) */}
      {showHelplines && (
        <div className="absolute inset-0 z-50 flex bg-black/95 backdrop-blur-3xl flex-col">
          <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-cyan-400" />
              <h3 className="font-black text-white text-xl uppercase tracking-tighter">Emergency Escalation</h3>
            </div>
            <button onClick={() => setShowHelplines(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white"><X className="w-5 h-5"/></button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl font-black text-white uppercase mb-4">Official Authorities Line</h2>
            <p className="text-gray-400 mb-10 max-w-md">Do not wait if you are in immediate physical danger or have suffered a severe financial loss. Dial the authorities directly.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
              <a href="tel:1930" className="p-8 bg-cyan-500/10 border border-cyan-500/30 rounded-3xl hover:bg-cyan-500/20 transition-all flex items-center justify-between group">
                <div className="text-left">
                  <h4 className="text-5xl font-black text-white tracking-tighter">1930</h4>
                  <p className="text-sm text-cyan-400 uppercase tracking-widest font-bold mt-2">Cyber Crime Desk</p>
                </div>
                <div className="p-4 bg-cyan-500/20 rounded-full group-hover:scale-110 transition-transform"><Phone className="w-8 h-8 text-cyan-400" /></div>
              </a>

              <a href="tel:112" className="p-8 bg-red-500/10 border border-red-500/30 rounded-3xl hover:bg-red-500/20 transition-all flex items-center justify-between group">
                <div className="text-left">
                  <h4 className="text-5xl font-black text-white tracking-tighter">112</h4>
                  <p className="text-sm text-red-400 uppercase tracking-widest font-bold mt-2">National Police</p>
                </div>
                <div className="p-4 bg-red-500/20 rounded-full group-hover:scale-110 transition-transform"><Phone className="w-8 h-8 text-red-400" /></div>
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}