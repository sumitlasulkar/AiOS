"use client";

import { useState, useEffect, useRef } from "react";
import { db } from "@/lib/firebase"; 
import { 
  collection, addDoc, query, orderBy, onSnapshot, 
  where, serverTimestamp, doc, deleteDoc, getDocs, updateDoc, arrayUnion, arrayRemove
} from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, Users, User, Trash2, Plus, Bot, ArrowLeft, ShieldAlert, Search, LogOut, Compass
} from "lucide-react";
import { useAuth } from "@/context/AuthContext"; // <-- GLOBAL AUTH IMPORT KIYA

export default function ChatSection() {
  const { user, username } = useAuth(); // <-- LOGGED IN USER KA DATA NIKALA

  const [chatMode, setChatMode] = useState<'direct' | 'group'>('direct');
  const [activeChat, setActiveChat] = useState<{ id: string, name: string, admin?: string } | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  
  // Lists
  const [myGroups, setMyGroups] = useState<any[]>([]);
  const [allGroups, setAllGroups] = useState<any[]>([]);
  const [dbUsers, setDbUsers] = useState<any[]>([]);
  const [recentChats, setRecentChats] = useState<any[]>([]); // To show sidebar history
  
  // Modals & Inputs
  const [inputText, setInputText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [newGroupName, setNewGroupName] = useState("");
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showDiscoverModal, setShowDiscoverModal] = useState(false);
  const [showFindUserModal, setShowFindUserModal] = useState(false);
  
  // <-- HARDCODED HATA KAR DYNAMIC LAGA DIYA
  const currentUserId = user?.uid || "guest_agent";
  const currentUserName = username || "Unknown Agent";
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 1. FETCH GROUPS & USERS (Real-time)
  useEffect(() => {
    // Fetch All Groups
    const qGroups = query(collection(db, "chat_groups"), orderBy("created_at", "desc"));
    const unsubGroups = onSnapshot(qGroups, (snap: any) => {
      const fetchedGroups = snap.docs.map((d: any) => ({ id: d.id, ...d.data() }));
      setAllGroups(fetchedGroups);
      // Filter My Groups (Where I am a member)
      setMyGroups(fetchedGroups.filter((g: { members: string | string[]; }) => g.members?.includes(currentUserId)));
    });

    // Fetch All Users (For Find User Modal)
    const fetchUsers = async () => {
      try {
        const usersSnap = await getDocs(collection(db, "users"));
        setDbUsers(usersSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(u => u.id !== currentUserId));
      } catch (e) {
        console.log("No users collection found or permission denied.");
      }
    };
    fetchUsers();

    return () => unsubGroups();
  }, [currentUserId]);

  // 2. FETCH MESSAGES FOR ACTIVE CHAT
  useEffect(() => {
    if (!activeChat) return;
    let q;
    if (chatMode === 'group') {
      q = query(collection(db, "messages"), where("groupId", "==", activeChat.id), orderBy("timestamp", "asc"));
    } else {
      const chatId = [currentUserId, activeChat.id].sort().join("_");
      q = query(collection(db, "messages"), where("chatId", "==", chatId), orderBy("timestamp", "asc"));
      
      // Save to recent chats locally for sidebar visibility
      if (!recentChats.find(c => c.id === activeChat.id)) {
        setRecentChats(prev => [{id: activeChat.id, name: activeChat.name}, ...prev]);
      }
    }

    const unsub = onSnapshot(q, (snap: any) => {
      setMessages(snap.docs.map((d: any) => ({ id: d.id, ...d.data() })));
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    });
    return () => unsub();
  }, [activeChat, chatMode, currentUserId, recentChats]);

  // 3. SEND MESSAGE
  const sendMessage = async (e?: React.FormEvent, isAiCall: boolean = false) => {
    e?.preventDefault();
    if (!inputText.trim() && !isAiCall) return;

    try {
      const msgData: any = {
        senderId: currentUserId,
        senderName: currentUserName,
        text: isAiCall ? "🤖 ACTIVATING AI SUPPORT..." : inputText,
        timestamp: serverTimestamp(),
      };

      if (chatMode === 'group') {
        msgData.groupId = activeChat!.id;
      } else {
        msgData.chatId = [currentUserId, activeChat!.id].sort().join("_");
      }

      await addDoc(collection(db, "messages"), msgData);
      setInputText("");

      if (isAiCall) {
        setTimeout(async () => {
          msgData.senderId = "ai_bot";
          msgData.senderName = "AI Mind-Shield";
          msgData.text = "I am analyzing the threat parameters. Please hold your position, Agent.";
          await addDoc(collection(db, "messages"), msgData);
        }, 1500);
      }
    } catch (err) { console.error(err); }
  };

  // 4. GROUP ACTIONS (Create, Join, Leave, Delete)
  const createGroup = async () => {
    if (!newGroupName.trim()) return;
    await addDoc(collection(db, "chat_groups"), {
      name: newGroupName,
      admin: currentUserId,
      members: [currentUserId], // Add creator to members
      created_at: serverTimestamp()
    });
    setNewGroupName("");
    setShowGroupModal(false);
  };

  const joinGroup = async (groupId: string) => {
    await updateDoc(doc(db, "chat_groups", groupId), { members: arrayUnion(currentUserId) });
  };

  const leaveGroup = async (groupId: string) => {
    if (window.confirm("Leave this squad?")) {
      await updateDoc(doc(db, "chat_groups", groupId), { members: arrayRemove(currentUserId) });
      if (activeChat?.id === groupId) setActiveChat(null);
    }
  };

  const deleteGroup = async (groupId: string) => {
    if (window.confirm("Terminate this group permanently?")) {
      await deleteDoc(doc(db, "chat_groups", groupId));
      setActiveChat(null);
    }
  };

  const deleteMessage = async (msgId: string) => {
    if (window.confirm("Delete this message?")) await deleteDoc(doc(db, "messages", msgId));
  };

  return (
    <div className="flex h-[75vh] w-full max-w-5xl mx-auto bg-white/2 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
      
      {/* 📱 SIDEBAR */}
      <div className={`w-full md:w-1/3 flex flex-col border-r border-white/10 bg-black/20 ${activeChat ? 'hidden md:flex' : 'flex'}`}>
        
        {/* Chat Mode Toggles */}
        <div className="p-4 flex gap-2 border-b border-white/5">
          <button onClick={() => { setChatMode('direct'); setActiveChat(null); }} className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase flex items-center justify-center gap-2 transition-all ${chatMode === 'direct' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'bg-white/5 text-gray-500 hover:bg-white/10'}`}>
            <User className="w-4 h-4" /> Direct
          </button>
          <button onClick={() => { setChatMode('group'); setActiveChat(null); }} className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase flex items-center justify-center gap-2 transition-all ${chatMode === 'group' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]' : 'bg-white/5 text-gray-500 hover:bg-white/10'}`}>
            <Users className="w-4 h-4" /> Squads
          </button>
        </div>

        {/* Contacts/Groups List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
          {chatMode === 'direct' ? (
            <>
              <button onClick={() => setShowFindUserModal(true)} className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl border border-dashed border-white/20 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all text-xs font-bold uppercase mb-2">
                <Search className="w-4 h-4" /> Find Agent
              </button>
              {recentChats.length === 0 && <p className="text-center text-xs text-gray-600 mt-4 uppercase">No active secure lines.</p>}
              {recentChats.map(user => (
                <button key={user.id} onClick={() => setActiveChat({ id: user.id, name: user.name })} className={`w-full flex items-center gap-3 p-4 rounded-2xl transition-all ${activeChat?.id === user.id ? 'bg-white/10 border border-white/20' : 'hover:bg-white/5 border border-transparent'}`}>
                  <div className="w-10 h-10 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-black border border-cyan-500/30">{user.name[0]}</div>
                  <div className="text-left flex-1">
                    <p className="text-sm font-bold text-gray-200">{user.name}</p>
                    <p className="text-[10px] text-gray-500 uppercase">Secure Line</p>
                  </div>
                </button>
              ))}
            </>
          ) : (
            <>
              <div className="flex gap-2 mb-2">
                <button onClick={() => setShowGroupModal(true)} className="flex-1 flex items-center justify-center gap-2 p-3 rounded-2xl border border-dashed border-white/20 text-gray-400 hover:text-white transition-all text-[10px] font-bold uppercase">
                  <Plus className="w-4 h-4" /> Create
                </button>
                <button onClick={() => setShowDiscoverModal(true)} className="flex-1 flex items-center justify-center gap-2 p-3 rounded-2xl border border-dashed border-white/20 text-purple-400 hover:bg-purple-500/10 transition-all text-[10px] font-bold uppercase">
                  <Compass className="w-4 h-4" /> Discover
                </button>
              </div>
              {myGroups.length === 0 && <p className="text-center text-xs text-gray-600 mt-4 uppercase">You are not in any squad.</p>}
              {myGroups.map(g => (
                <button key={g.id} onClick={() => setActiveChat({ id: g.id, name: g.name, admin: g.admin })} className={`w-full flex items-center gap-3 p-4 rounded-2xl transition-all ${activeChat?.id === g.id ? 'bg-white/10 border border-white/20' : 'hover:bg-white/5 border border-transparent'}`}>
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center font-black border border-purple-500/30"><Users className="w-5 h-5"/></div>
                  <div className="text-left flex-1">
                    <p className="text-sm font-bold text-gray-200">{g.name}</p>
                    <p className="text-[10px] text-gray-500 uppercase">{g.admin === currentUserId ? 'Admin' : 'Member'}</p>
                  </div>
                </button>
              ))}
            </>
          )}
        </div>
      </div>

      {/* 💬 CHAT AREA */}
      <div className={`w-full md:w-2/3 flex flex-col relative ${!activeChat ? 'hidden md:flex' : 'flex'}`}>
        {!activeChat ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500 p-8 text-center">
            <ShieldAlert className="w-16 h-16 mb-4 opacity-20" />
            <p className="font-bold uppercase tracking-widest text-sm">Select a comm-link to begin secure transmission.</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="h-20 flex items-center justify-between px-6 bg-white/5 border-b border-white/10 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <button onClick={() => setActiveChat(null)} className="md:hidden text-gray-400 hover:text-white"><ArrowLeft /></button>
                <div>
                  <h3 className="font-black text-white text-lg">{activeChat.name}</h3>
                  <p className="text-[10px] text-cyan-400 uppercase tracking-widest">{chatMode === 'group' ? 'Squad Line' : 'Encrypted E2E'}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {chatMode === 'group' && activeChat.admin !== currentUserId && (
                  <button onClick={() => leaveGroup(activeChat.id)} className="p-2 text-gray-400 hover:text-orange-500 bg-white/5 rounded-lg" title="Leave Group"><LogOut className="w-5 h-5" /></button>
                )}
                {chatMode === 'group' && activeChat.admin === currentUserId && (
                  <button onClick={() => deleteGroup(activeChat.id)} className="p-2 text-red-500/50 hover:text-red-500 bg-white/5 hover:bg-red-500/10 rounded-lg" title="Terminate Group"><Trash2 className="w-5 h-5" /></button>
                )}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {messages.length === 0 ? <p className="text-center text-gray-600 text-xs uppercase font-bold mt-10">No messages yet. Send a ping.</p> : 
                messages.map((msg) => {
                  const isMe = msg.senderId === currentUserId;
                  const isAi = msg.senderId === "ai_bot";
                  return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                      {!isMe && <span className="text-[10px] font-bold text-gray-500 mb-1 ml-1">{msg.senderName}</span>}
                      <div className="flex items-center gap-2 group">
                        {isMe && <button onClick={() => deleteMessage(msg.id)} className="opacity-0 group-hover:opacity-100 text-red-500/50 hover:text-red-500 transition-all"><Trash2 className="w-4 h-4"/></button>}
                        <div className={`max-w-70 md:max-w-md p-4 rounded-2xl text-sm leading-relaxed ${isMe ? 'bg-cyan-600 text-white rounded-tr-sm' : isAi ? 'bg-purple-500/20 border border-purple-500/50 text-purple-200 rounded-tl-sm' : 'bg-white/10 text-gray-200 rounded-tl-sm'}`}>
                          {msg.text}
                        </div>
                      </div>
                      <span className="text-[9px] text-gray-600 mt-1 uppercase">{msg.timestamp?.toDate().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) || 'Sending...'}</span>
                    </motion.div>
                  )
                })
              }
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white/5 border-t border-white/10">
              <form onSubmit={(e) => sendMessage(e, false)} className="flex gap-2">
                <button type="button" onClick={() => sendMessage(undefined, true)} className="p-4 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 border border-purple-500/30 rounded-2xl transition-all" title="Request AI Backup">
                  <Bot className="w-5 h-5" />
                </button>
                <input value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder="Transmit message..." className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 text-sm text-white outline-none focus:border-cyan-500/50 transition-all" />
                <button type="submit" disabled={!inputText.trim()} className="px-6 bg-cyan-600 text-white rounded-2xl disabled:opacity-50 hover:bg-cyan-500 transition-all"><Send className="w-5 h-5" /></button>
              </form>
            </div>
          </>
        )}
      </div>

      {/* 🌫️ MODALS */}
      <AnimatePresence>
        
        {/* Create Group Modal */}
        {showGroupModal && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowGroupModal(false)} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-sm bg-[#0a0a0a] border border-white/20 p-6 rounded-3xl shadow-2xl">
              <h3 className="text-lg font-black text-white uppercase mb-4">Initialize Squad</h3>
              <input value={newGroupName} onChange={(e) => setNewGroupName(e.target.value)} placeholder="Squad Designation (Name)..." className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-purple-500/50 mb-4" />
              <div className="flex gap-2">
                <button onClick={() => setShowGroupModal(false)} className="flex-1 p-3 border border-white/10 rounded-xl text-gray-400 hover:text-white">Cancel</button>
                <button onClick={createGroup} disabled={!newGroupName.trim()} className="flex-1 p-3 bg-purple-600 rounded-xl text-white font-bold disabled:opacity-50">Create</button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Discover Groups Modal */}
        {showDiscoverModal && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowDiscoverModal(false)} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-md bg-[#0a0a0a] border border-white/20 p-6 rounded-3xl shadow-2xl flex flex-col max-h-[80vh]">
              <h3 className="text-lg font-black text-purple-400 uppercase mb-4 flex items-center gap-2"><Compass className="w-5 h-5"/> Discover Squads</h3>
              <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
                {allGroups.filter(g => !g.members?.includes(currentUserId)).length === 0 ? <p className="text-gray-500 text-sm text-center">No new squads available.</p> :
                  allGroups.filter(g => !g.members?.includes(currentUserId)).map(g => (
                    <div key={g.id} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-white font-bold">{g.name}</p>
                      <button onClick={() => {joinGroup(g.id); setShowDiscoverModal(false);}} className="text-[10px] bg-purple-600 text-white px-3 py-1.5 rounded-lg uppercase font-bold tracking-wider">Join</button>
                    </div>
                  ))
                }
              </div>
            </motion.div>
          </div>
        )}

        {/* Find User Modal (UPDATED WITH DYNAMIC USERNAMES) */}
        {showFindUserModal && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowFindUserModal(false)} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-md bg-[#0a0a0a] border border-white/20 p-6 rounded-3xl shadow-2xl flex flex-col max-h-[80vh]">
              <h3 className="text-lg font-black text-cyan-400 uppercase mb-4 flex items-center gap-2"><Search className="w-5 h-5"/> Find Agent</h3>
              <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by name..." className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-cyan-500/50 mb-4" />
              <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
                {dbUsers.filter(u => (u.username || u.name || "").toLowerCase().includes(searchQuery.toLowerCase())).map(u => {
                  const displayUName = u.username || u.name || "Unknown";
                  return (
                    <button key={u.id} onClick={() => {setActiveChat({ id: u.id, name: displayUName }); setShowFindUserModal(false);}} className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-transparent hover:border-cyan-500/30">
                      <div className="w-10 h-10 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center font-bold">{(displayUName)[0].toUpperCase()}</div>
                      <p className="text-white font-bold flex-1 text-left">{displayUName}</p>
                    </button>
                  )
                })}
                {dbUsers.length === 0 && <p className="text-gray-500 text-xs italic text-center">No users found. (Ensure 'users' collection exists in Firebase)</p>}
              </div>
            </motion.div>
          </div>
        )}

      </AnimatePresence>
    </div>
  );
}