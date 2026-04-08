"use client";

import { useState } from "react";
import Link from "next/link";
import { User, Menu, X, Rocket } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { role, loading, username } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Navigation Links - Thinkhatch ko special flag diya hai
  const navLinks = [
    { name: "Thinkhatch", href: "https://thinkhatch.vercel.app", isSpecial: true},
    { name: "Analytics", href: "/courses" },
    { name: "About", href: "/about" },
    { name: "Help", href: "/help" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-black/40 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="h-20 flex items-center justify-between px-6 md:px-8 transition-all duration-300">
        
        {/* Logo (Visible on all screens) */}
        <Link href="/dashboard" className="text-2xl font-black tracking-widest text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
          AIOS
        </Link>

        {/* Desktop Links (Hidden on Mobile) */}
        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                link.isSpecial 
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-5 py-2.5 rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {link.isSpecial && <Rocket className="w-4 h-4" />}
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Side: Profile & Mobile Menu Toggle */}
        <div className="flex items-center gap-4 ml-auto">
          
          {/* Profile Avatar (Dynamic from Firebase) */}
          <Link href="/profile" className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-linear-to-tr from-cyan-400 to-purple-600 p-0.5 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:scale-105 transition-transform relative">
            <div className="w-full h-full bg-[#050505] rounded-full flex items-center justify-center overflow-hidden">
              {loading ? (
                 <div className="w-4 h-4 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
              ) : username ? (
                 <span className="text-base md:text-lg font-black text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-400 uppercase">
                   {username.charAt(0)}
                 </span>
              ) : (
                 <User className="w-5 h-5 md:w-6 md:h-6 text-gray-200" />
              )}
            </div>
            {/* Admin Badge Indicator */}
            {role === "admin" && (
              <div className="absolute -bottom-1 -right-1 bg-amber-500 w-3 h-3 md:w-4 md:h-4 rounded-full border-2 border-[#050505] shadow-[0_0_10px_rgba(245,158,11,0.8)]"></div>
            )}
          </Link>

          {/* Mobile Menu Hamburger (Visible only on Mobile) */}
          <button 
            className="md:hidden p-2 text-slate-300 hover:text-white transition-colors bg-white/5 border border-white/10 rounded-xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <nav className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-2xl absolute w-full animate-in slide-in-from-top-4 duration-300">
          <ul className="flex flex-col px-6 py-6 space-y-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] transition-colors ${
                    link.isSpecial ? "text-cyan-400" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.isSpecial && <Rocket className="w-4 h-4" />}
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}