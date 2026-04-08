"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase"; 
import { 
  collection, addDoc, query, orderBy, onSnapshot, 
  where, serverTimestamp, doc, updateDoc, increment, deleteDoc, getDocs
} from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, MessageCircle, Heart, PlusSquare, Layout, History, ShieldAlert, Trash2, X, Users } from "lucide-react";
import { useAuth } from "@/context/AuthContext"; // <-- NAYA IMPORT

export default function FeedSection() {
  const { user, username } = useAuth(); // <-- DYNAMIC AUTH DATA FETCH KIYA

  const [subTab, setSubTab] = useState("feed"); 
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState("");
  
  const [followingList, setFollowingList] = useState<string[]>([]);
  const [stats, setStats] = useState({ followers: 0, following: 0 });
  const [showModal, setShowModal] = useState<{ open: boolean; type: 'followers' | 'following'; data: any[] }>({
    open: false, type: 'followers', data: []
  });

  const [commentText, setCommentText] = useState("");
  const [activeCommentsId, setActiveCommentsId] = useState<string | null>(null);
  const [postComments, setPostComments] = useState<any[]>([]); 
  const [activities, setActivities] = useState<any[]>([]);
  
  // <-- HARDCODED HATA KAR DYNAMIC USER ID AUR USERNAME LAGA DIYA
  const currentUserId = user?.uid || "guest_agent"; 
  const currentUserName = username || "Unknown Agent";

  const logActivity = async (type: string, details: string) => {
    try {
      await addDoc(collection(db, "activity"), {
        user_id: currentUserId, type, details, timestamp: serverTimestamp()
      });
    } catch (e) { console.error("Log failed", e); }
  };

  // 1. MAIN DATA FETCHING
  useEffect(() => {
    setLoading(true);
    
    const unsubFollows = onSnapshot(query(collection(db, "follows"), where("follower_id", "==", currentUserId)), (snap: any) => {
      const list = snap.docs.map((d: any) => ({ id: d.id, ...d.data() }));
      setFollowingList(list.map((f: { following_id: any; }) => f.following_id));
      setStats(prev => ({ ...prev, following: list.length }));
      if (showModal.type === 'following') setShowModal(m => ({ ...m, data: list }));
    });

    const unsubFollowers = onSnapshot(query(collection(db, "follows"), where("following_id", "==", currentUserId)), (snap: any) => {
      const list = snap.docs.map((d: any) => ({ id: d.id, ...d.data() }));
      setStats(prev => ({ ...prev, followers: list.length }));
      if (showModal.type === 'followers') setShowModal(m => ({ ...m, data: list }));
    });

    let q;
    if (subTab === "my-posts") {
      q = query(collection(db, "posts"), where("author_id", "==", currentUserId), orderBy("created_at", "desc"));
    } else if (subTab === "activity") {
      q = query(collection(db, "activity"), where("user_id", "==", currentUserId), orderBy("timestamp", "desc"));
    } else {
      q = query(collection(db, "posts"), orderBy("created_at", "desc"));
    }

    const unsubscribe = onSnapshot(q as any, (snapshot: any) => {
      const data = snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }));
      if (subTab === "activity") setActivities(data); else setPosts(data);
      setLoading(false);
    }, () => setLoading(false));

    return () => { unsubscribe(); unsubFollows(); unsubFollowers(); };
  }, [subTab, showModal.type, currentUserId]); // <-- currentUserId ko dependency mein add kiya

  // 2. FETCH COMMENTS LOGIC
  useEffect(() => {
    if (!activeCommentsId) return;
    const q = query(collection(db, "posts", activeCommentsId, "comments"), orderBy("timestamp", "asc"));
    const unsub = onSnapshot(q, (snap: any) => {
      setPostComments(snap.docs.map((d: any) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [activeCommentsId]);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault(); if (!newPost.trim()) return;
    try {
      await addDoc(collection(db, "posts"), {
        author_id: currentUserId, author_name: currentUserName,
        content: newPost, created_at: serverTimestamp(),
        likes_count: 0, comment_count: 0, type: "general"
      });
      await logActivity("post", `Broadcasted: ${newPost.substring(0, 20)}...`);
      setNewPost(""); setSubTab("feed"); 
    } catch (err) { console.error(err); }
  };

  const handleLike = async (postId: string, content: string) => {
    await updateDoc(doc(db, "posts", postId), { likes_count: increment(1) });
    await logActivity("like", `Liked signal: ${content.substring(0, 15)}...`);
  };

  const handleAddComment = async (postId: string) => {
    if (!commentText.trim()) return;
    await addDoc(collection(db, "posts", postId, "comments"), {
      author_id: currentUserId, author_name: currentUserName,
      text: commentText, timestamp: serverTimestamp()
    });
    await updateDoc(doc(db, "posts", postId), { comment_count: increment(1) });
    await logActivity("comment", `Added intel to a signal.`);
    setCommentText("");
  };

  const toggleFollow = async (targetUserId: string, targetName: string) => {
    if (targetUserId === currentUserId) return;
    const qF = query(collection(db, "follows"), where("follower_id", "==", currentUserId), where("following_id", "==", targetUserId));
    const snap = await getDocs(qF);
    if (!snap.empty) {
      await deleteDoc(doc(db, "follows", snap.docs[0].id));
      await logActivity("unfollow", `Stopped following ${targetName || "Agent"}`);
    } else {
      await addDoc(collection(db, "follows"), { 
        follower_id: currentUserId, follower_name: currentUserName,
        following_id: targetUserId, following_name: targetName || "Unknown Agent", 
        timestamp: serverTimestamp() 
      });
      await logActivity("follow", `Started following ${targetName || "Agent"}`);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto pb-20 px-4">
      
      {/* 📊 GLASS STATS */}
      {subTab === "my-posts" && (
        <div className="flex justify-around bg-white/3 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-2xl">
          <button onClick={() => setShowModal({ open: true, type: 'followers', data: [] })} className="text-center group transition-all">
            <p className="text-3xl font-black text-white group-hover:text-cyan-400">{stats.followers}</p>
            <p className="text-[10px] uppercase text-cyan-400 font-bold tracking-[0.2em]">Followers</p>
          </button>
          <div className="w-px bg-white/10 h-12 self-center" />
          <button onClick={() => setShowModal({ open: true, type: 'following', data: [] })} className="text-center group transition-all">
            <p className="text-3xl font-black text-white group-hover:text-purple-400">{stats.following}</p>
            <p className="text-[10px] uppercase text-purple-400 font-bold tracking-[0.2em]">Following</p>
          </button>
        </div>
      )}

      {/* 🚀 GLASS NAV */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { id: "feed", label: "Feed", Icon: Layout },
          { id: "create", label: "Post Now", Icon: PlusSquare },
          { id: "my-posts", label: "My Posts", Icon: User },
          { id: "activity", label: "Activity", Icon: History },
        ].map((btn) => (
          <button key={btn.id} onClick={() => setSubTab(btn.id)} className={`flex items-center justify-center gap-2 p-4 rounded-2xl border backdrop-blur-md transition-all duration-500 font-bold text-xs md:text-sm ${subTab === btn.id ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)]" : "bg-white/3 border-white/10 text-gray-500 hover:bg-white/8"}`}>
            <btn.Icon className="w-4 h-4" /> {btn.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={subTab} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} className="min-h-100">
          
          {/* CREATE POST */}
          {subTab === "create" && (
            <div className="bg-white/3 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl shadow-2xl">
              <h3 className="text-xl font-black text-cyan-400 mb-6 tracking-tighter uppercase flex items-center gap-2"><PlusSquare /> Broadcast Signal</h3>
              <form onSubmit={handlePost} className="space-y-4">
                <textarea value={newPost} onChange={(e) => setNewPost(e.target.value)} placeholder="Type your intel here..." className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white focus:border-cyan-500/50 outline-none min-h-37.5 transition-all" />
                <button type="submit" className="w-full py-4 bg-linear-to-r from-cyan-500 to-blue-600 rounded-2xl font-black text-white shadow-lg uppercase tracking-widest">Deploy Signal</button>
              </form>
            </div>
          )}

          {/* FEED & POSTS */}
          {(subTab === "feed" || subTab === "my-posts") && (
            <div className="space-y-6">
              {loading ? <div className="text-center py-20 animate-pulse text-cyan-500 font-mono">DECRYPTING...</div> : 
                posts.map((post) => {
                  const isFollowing = followingList.includes(post.author_id);
                  return (
                    <div key={post.id} className="bg-white/2 backdrop-blur-xl border border-white/10 p-6 rounded-3xl group shadow-xl transition-all hover:border-white/20">
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-cyan-500 to-purple-600 flex items-center justify-center font-black text-white">{post.author_name ? post.author_name[0] : "A"}</div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-gray-100">{post.author_name || "Unknown Agent"}</h4>
                              {post.author_id !== currentUserId && (
                                <button onClick={() => toggleFollow(post.author_id, post.author_name)} className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase transition-all ${isFollowing ? 'bg-white/10 text-gray-400' : 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(34,211,238,0.4)]'}`}>
                                  {isFollowing ? 'Unfollow' : 'Follow'}
                                </button>
                              )}
                            </div>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Verified Agent</p>
                          </div>
                        </div>
                        {post.author_id === currentUserId && <button onClick={() => deleteDoc(doc(db, "posts", post.id))} className="text-gray-600 hover:text-red-500 transition-colors"><Trash2 className="w-5 h-5"/></button>}
                      </div>
                      <p className="text-gray-300 text-base leading-relaxed mb-8">{post.content}</p>
                      
                      <div className="flex gap-8 pt-6 border-t border-white/5">
                        <button onClick={() => handleLike(post.id, post.content)} className="flex items-center gap-2 text-gray-500 hover:text-cyan-400 transition-all"><Heart className="w-5 h-5" /> <span className="text-sm font-bold">{post.likes_count || 0}</span></button>
                        <button onClick={() => setActiveCommentsId(activeCommentsId === post.id ? null : post.id)} className={`flex items-center gap-2 transition-all ${activeCommentsId === post.id ? 'text-purple-400' : 'text-gray-500 hover:text-purple-400'}`}><MessageCircle className="w-5 h-5" /> <span className="text-sm font-bold">{post.comment_count || 0}</span></button>
                      </div>

                      {/* 💬 GLASS COMMENTS SECTION */}
                      {activeCommentsId === post.id && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-6 pt-6 border-t border-white/10 space-y-4">
                          <div className="max-h-60 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-white/10">
                            {postComments.length === 0 ? <p className="text-xs text-gray-600 italic">No intel added yet...</p> : 
                              postComments.map((c) => (
                                <div key={c.id} className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                  <p className="text-[11px] font-black text-cyan-400 mb-1 uppercase">{c.author_name}</p>
                                  <p className="text-sm text-gray-300">{c.text}</p>
                                </div>
                              ))
                            }
                          </div>
                          <div className="flex gap-3">
                            <input value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Add intel..." className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-cyan-500/30" />
                            <button onClick={() => handleAddComment(post.id)} className="bg-cyan-600 p-3 rounded-xl text-white hover:bg-cyan-500 transition-all shadow-lg"><Send className="w-5 h-5"/></button>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  );
                })
              }
            </div>
          )}

          {/* ACTIVITY LOGS */}
          {subTab === "activity" && (
            <div className="space-y-4">
              {activities.length === 0 ? <div className="p-20 text-center text-gray-600">No logs found...</div> : 
                activities.map((act) => (
                  <div key={act.id} className="flex items-center gap-5 bg-white/3 backdrop-blur-md border-l-4 border-cyan-500 p-5 rounded-r-2xl hover:bg-white/6 transition-all">
                    <div className="p-3 bg-cyan-500/10 rounded-xl shadow-inner"><History className="w-5 h-5 text-cyan-400" /></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-200 font-semibold tracking-tight">{act.details}</p>
                      <p className="text-[10px] text-gray-500 uppercase mt-1 font-bold">{act.timestamp?.toDate().toLocaleString() || 'Encrypting...'}</p>
                    </div>
                  </div>
                ))
              }
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 🌫️ MODAL LIST */}
      <AnimatePresence>
        {showModal.open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal({ ...showModal, open: false })} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-md bg-[#0a0a0a] border border-white/20 rounded-3xl shadow-2xl overflow-hidden">
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
                <h3 className="text-lg font-black text-white uppercase flex items-center gap-2"><Users className="w-5 h-5 text-cyan-400" /> {showModal.type}</h3>
                <button onClick={() => setShowModal({ ...showModal, open: false })} className="p-2 text-gray-400 hover:text-white"><X /></button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
                {showModal.data.map((user: any) => {
                    const uId = showModal.type === 'following' ? user.following_id : user.follower_id;
                    const uName = showModal.type === 'following' ? user.following_name : user.follower_name;
                    return (
                      <div key={user.id} className="flex items-center justify-between p-3 bg-white/5 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center font-bold text-cyan-400">{uName ? uName[0] : "A"}</div>
                          <p className="text-sm font-bold text-gray-200">{uName || "Unknown Agent"}</p>
                        </div>
                        {uId !== currentUserId && (
                          <button onClick={() => toggleFollow(uId, uName)} className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase transition-all ${followingList.includes(uId) ? 'bg-white/10 text-gray-400' : 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(34,211,238,0.5)]'}`}>
                            {followingList.includes(uId) ? 'Unfollow' : 'Follow'}
                          </button>
                        )}
                      </div>
                    )
                  })
                }
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}