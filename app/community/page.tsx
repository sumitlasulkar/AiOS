"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, MessageSquare, ShieldAlert, HeartPulse, Bot } from "lucide-react";
import FeedSection from "@/components/FeedSection";
// Components Placeholders
import HelpDeskForm from "@/components/HelpDeskForm";
import ChatSection from "@/components/chats";
import SupportSection from "@/components/SupportSection";
import Aibots from "@/components/AIBot";

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState('feed');

  const tabs = [
    { id: 'feed', label: 'Feed', icon: LayoutGrid },
    { id: 'chats', label: 'Chats', icon: MessageSquare },
    { id: 'help-desk', label: 'Help-Desk', icon: ShieldAlert },
    { id: 'support', label: 'Support', icon: HeartPulse },
    { id: 'Aibots', label: 'Command', icon: Bot },
  ];

  return (
    <div className="flex flex-col h-full w-full max-w-full overflow-x-hidden space-y-6">
      
      {/* 🚀 SMART RESPONSIVE NAV */}
      <nav className="w-full">
        {/* Mobile: grid-cols-2 (2x2 layout)
            Desktop: flex (Side-by-side row)
        */}
        <div className="grid grid-cols-2 md:flex md:flex-row items-center gap-2 p-1.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl md:w-fit shadow-lg">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3 
                  px-3 py-4 md:px-6 md:py-3 
                  rounded-xl text-[11px] md:text-sm font-bold tracking-tight md:tracking-normal transition-all duration-300
                  ${isActive ? "text-cyan-400" : "text-gray-500 hover:text-gray-300"}
                `}
              >
                <tab.icon className={`w-5 h-5 md:w-5 md:h-5 ${isActive ? "drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" : ""}`} />
                <span className="whitespace-nowrap">{tab.label}</span>
                
                {/* Active Tab Glow */}
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-cyan-500/10 border border-cyan-500/30 rounded-xl -z-10 shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* 🖥️ DYNAMIC CONTENT AREA */}
      <div className="flex-1 w-full min-h-0 pb-20 md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full w-full"
          >
            <div className="w-full h-full rounded-2xl overflow-hidden">
                {activeTab === 'feed' && <FeedSection />}
                {activeTab === 'chats' && <ChatSection />}
                {activeTab === 'help-desk' && <HelpDeskForm />}
                {activeTab === 'Aibots' && <Aibots />}
                {activeTab === 'support' && <SupportSection />}
                
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}