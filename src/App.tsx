/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SmokeEffect } from './components/SmokeEffect';
import { AudioPlayer } from './components/AudioPlayer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { ProductCard } from './components/ProductCard';
import { PRODUCTS, CATEGORIES } from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');

  // Floating particles background
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; color: string }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      color: ['#ff00ff', '#9d00ff', '#00f2ff'][Math.floor(Math.random() * 3)],
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="relative min-h-screen bg-dark-bg selection:bg-neon-pink selection:text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-pink/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full" />
        
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full opacity-20"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 10px ${p.color}`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <SmokeEffect />
      <AudioPlayer />
      <WhatsAppButton />
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {activeTab === 'inicio' ? (
              <Home />
            ) : (
              <div className="min-h-screen pt-24 pb-20">
                {/* Category Hero/Portada */}
                {CATEGORIES.find(c => c.id === activeTab)?.video && (
                  <div className="relative w-full h-[70vh] lg:h-[85vh] mb-12 overflow-hidden bg-black/40">
                    <video 
                      src={CATEGORIES.find(c => c.id === activeTab)?.video} 
                      className="w-full h-full object-contain"
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-12 left-0 w-full px-6 flex flex-col items-center">
                      <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl lg:text-7xl font-black uppercase tracking-tighter text-white neon-glow-pink text-center"
                      >
                        {CATEGORIES.find(c => c.id === activeTab)?.label}
                      </motion.h2>
                      <div className="h-1 w-24 bg-gradient-to-r from-neon-pink to-neon-blue mt-4" />
                    </div>
                  </div>
                )}

                <div className="max-w-7xl mx-auto px-6">
                  {!CATEGORIES.find(c => c.id === activeTab)?.video && (
                    <div className="mb-12">
                      <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter mb-4">
                        {CATEGORIES.find(c => c.id === activeTab)?.label}
                      </h2>
                      <div className="h-1 w-24 bg-gradient-to-r from-neon-pink to-neon-blue" />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PRODUCTS[activeTab]?.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="relative z-10 py-12 px-6 border-t border-white/5 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-2xl font-black tracking-tighter mb-2">
              <span className="text-white">NEON</span>
              <span className="text-neon-pink">COL</span>
            </div>
            <p className="text-white/40 text-sm">© 2026 NEON COLOMBIA. Todos los derechos reservados.</p>
          </div>
          
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest text-white/60">
            <a href="#" className="hover:text-neon-pink transition-colors">Instagram</a>
            <a href="#" className="hover:text-neon-blue transition-colors">TikTok</a>
            <a href="https://wa.me/573142573626" target="_blank" rel="noopener noreferrer" className="hover:text-neon-purple transition-colors">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
