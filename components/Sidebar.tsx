"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Shield, Users, TerminalSquare, LogOut, Lock, LogIn } from "lucide-react";
import { useAuth } from "@/context/AuthContext"; 
import { auth } from "@/lib/firebase"; 
import { signOut } from "firebase/auth";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: Shield },
  { name: "Community", href: "/community", icon: Users },
  { name: "Enterprise", href: "/enterprise", icon: TerminalSquare },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  
  // AuthContext se user, role, username nikal liya
  const { user, role, username } = useAuth();
  
  // DYNAMIC NAME GENERATION
  const displayUsername = username || "Agent";
  const userInitial = displayUsername.charAt(0).toUpperCase();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/"); 
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const handleLogin = () => {
    router.push("/"); // Login page pe bhejne ke liye
  };

  return (
    <aside className="fixed z-50 flex transition-all duration-300 bottom-0 left-0 w-full h-20 flex-row items-center justify-around md:top-0 md:left-0 md:h-screen md:w-72 md:flex-col md:justify-start md:pt-8 bg-black/40 backdrop-blur-md border-white/10 border-t md:border-t-0 md:border-r shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      
      <div className="hidden md:flex items-center justify-center w-full mb-12">
        <div className="text-3xl font-black tracking-widest text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
          AIOS SHIELD
        </div>
      </div>

      <nav className="flex flex-row md:flex-col w-full md:px-5 gap-3 md:gap-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const isLocked = item.name === "Enterprise" && role !== "admin";

          if (isLocked) {
            return (
              <div key={item.name} className="flex items-center justify-center md:justify-start gap-5 p-4 md:px-6 md:py-4 rounded-xl text-slate-600 bg-black/20 border border-slate-800/50 cursor-not-allowed group relative opacity-60">
                <Lock className="w-7 h-7" />
                <span className="hidden md:block text-lg font-bold tracking-wide">{item.name}</span>
                <span className="hidden md:block absolute right-4 text-[8px] uppercase tracking-widest text-rose-500 font-black border border-rose-500/30 px-2 py-1 rounded bg-rose-500/10">Locked</span>
              </div>
            );
          }
          
          return (
            <Link key={item.name} href={item.href} className={`flex items-center justify-center md:justify-start gap-5 p-4 md:px-6 md:py-4 rounded-xl transition-all duration-300 group relative ${isActive ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_20px_rgba(34,211,238,0.15)]" : "text-gray-400 hover:text-white hover:bg-white/5"}`}>
              <item.icon className={`w-7 h-7 transition-all duration-300 ${isActive ? "drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" : "group-hover:scale-110"}`} />
              <span className="hidden md:block text-lg font-bold tracking-wide">{item.name}</span>
              {isActive && <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-10 bg-cyan-400 rounded-r-md shadow-[0_0_12px_rgba(34,211,238,0.9)]" />}
            </Link>
          );
        })}
      </nav>

      {/* DYNAMIC LOGGED IN USER PROFILE OR LOGIN BUTTON */}
      <div className="hidden md:flex flex-col justify-end h-full w-full p-5 pb-8 space-y-4">
        {user ? (
          <>
            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
              <div className="w-10 h-10 rounded-lg bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-black text-white text-lg shrink-0">
                {userInitial}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-white uppercase truncate tracking-wider">{displayUsername}</p>
                <p className={`text-[10px] font-black uppercase tracking-widest truncate ${role === 'admin' ? 'text-amber-400' : 'text-cyan-400'}`}>
                  {role === 'admin' ? 'Admin' : 'Operator'}
                </p>
              </div>
            </div>

            <button onClick={handleLogout} className="flex items-center justify-start gap-5 p-4 px-6 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300 group w-full">
              <LogOut className="w-6 h-6 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(248,113,113,0.8)]" />
              <span className="text-sm font-bold tracking-widest uppercase">Logout</span>
            </button>
          </>
        ) : (
          <button onClick={handleLogin} className="flex items-center justify-start gap-5 p-4 px-6 rounded-xl text-cyan-400 hover:text-white bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.1)] transition-all duration-300 group w-full">
            <LogIn className="w-6 h-6 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            <span className="text-sm font-bold tracking-widest uppercase">Log In / Sign Up</span>
          </button>
        )}
      </div>
    </aside>
  );
}