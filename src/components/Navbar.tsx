import React from 'react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../constants';
import { useClickSound } from './AudioPlayer';
import { cn } from '../lib/utils';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const playClick = useClickSound();

  return (
    <nav className="fixed top-0 left-0 w-full z-40 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-card px-6 py-3 border-white/10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-black tracking-tighter"
        >
          <span className="text-white">NEON</span>
          <span className="text-neon-pink">COL</span>
        </motion.div>

        <div className="hidden lg:flex items-center gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveTab(cat.id);
                playClick();
              }}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all relative",
                activeTab === cat.id 
                  ? "text-neon-pink" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              {cat.label}
              {activeTab === cat.id && (
                <motion.div
                  layoutId="nav-glow"
                  className="absolute inset-0 rounded-lg border border-neon-pink/50 shadow-[0_0_10px_rgba(255,0,255,0.3)]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Mobile Menu Trigger (Simplified for now) */}
        <div className="lg:hidden">
          <button className="text-white p-2">
            <div className="w-6 h-0.5 bg-white mb-1"></div>
            <div className="w-6 h-0.5 bg-white mb-1"></div>
            <div className="w-6 h-0.5 bg-white"></div>
          </button>
        </div>
      </div>
    </nav>
  );
};
