import React from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Sparkles } from 'lucide-react';
export const Home: React.FC = () => {
  const features = [
    { icon: <Zap className="text-neon-pink" />, title: "Talento", desc: "Esencia colombiana en cada fibra." },
    { icon: <Shield className="text-neon-blue" />, title: "Calidad", desc: "Estándares excepcionales de durabilidad." },
    { icon: <Sparkles className="text-neon-purple" />, title: "Pasión", desc: "Detalle y amor por la moda fitness." },
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video 
          src="https://orcbzvsnbnyvhsjibhdx.supabase.co/storage/v1/object/public/videos/clean_Movement_of_sportswear_202604111358.mp4" 
          className="w-full h-full object-cover"
          autoPlay 
          loop 
          muted 
          playsInline
        />
        {/* Overlay with more vivid colors and gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-600/40 via-transparent to-cyan-500/40 backdrop-blur-[1px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-neon-pink animate-ping" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-neon-pink">Nueva Colección 2026</span>
          </div>

          <h1 className="text-6xl lg:text-9xl font-black leading-none mb-8 tracking-tighter uppercase">
            Moda colombiana <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue animate-pulse">
              define tu estilo
            </span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-white/80 mb-16 leading-relaxed max-w-3xl mx-auto">
            Diseños exclusivos, calidad excepcional y tendencias que marcan la diferencia. 
            Cada prenda refleja la esencia de Colombia: talento, detalle y pasión por la moda.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass-card p-6 border-white/5 hover:border-neon-blue/30 transition-colors group"
              >
                <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">{f.icon}</div>
                <h4 className="font-bold text-sm uppercase tracking-widest mb-2 text-white">{f.title}</h4>
                <p className="text-xs text-white/50 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Animated Sporty Assistant Message */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="max-w-4xl mx-auto px-4"
          >
            <div className="relative p-[2px] rounded-[2.5rem] overflow-hidden group">
              {/* Futuristic Animated Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-neon-pink via-neon-purple to-neon-pink animate-gradient-x opacity-50 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative glass-card p-10 bg-black/60 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden">
                {/* Scanning line effect */}
                <motion.div 
                  className="absolute inset-0 w-full h-[2px] bg-neon-pink/30 z-0"
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />

                {/* Decorative neon blobs */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-neon-pink/10 blur-[80px] -mr-20 -mt-20 animate-pulse" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-neon-purple/10 blur-[80px] -ml-20 -mb-20 animate-pulse" />
                
                <div className="relative z-10 flex flex-col items-center">
                  <motion.div
                    animate={{ 
                      y: [0, -12, 0],
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="mb-8 relative"
                  >
                    {/* Glowing ring around the icon */}
                    <motion.div 
                      animate={{ rotate: -360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 -m-6 border-2 border-dotted border-neon-pink/40 rounded-full"
                    />
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 -m-4 border border-neon-purple/60 rounded-full shadow-[0_0_15px_rgba(191,0,255,0.4)]"
                    />
                    <div className="w-24 h-24 bg-gradient-to-tr from-neon-purple to-neon-pink rounded-full flex items-center justify-center text-5xl shadow-[0_0_40px_rgba(255,0,255,0.5)]">
                      🏋️‍♀️
                    </div>
                    {/* Badge */}
                    <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-lg border-2 border-neon-pink">
                      <Sparkles size={16} className="text-neon-pink" />
                    </div>
                  </motion.div>
                  
                  <div className="text-center">
                    <p className="text-2xl lg:text-4xl font-black leading-tight max-w-2xl mx-auto mb-6">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink via-white to-neon-purple drop-shadow-[0_0_15px_rgba(255,0,255,0.3)]">
                        "Descubre nuestra colección en cada módulo y vive la experiencia de la moda deportiva. Para confirmar disponibilidad y precio de cualquier prenda,
                      </span>
                      <br />
                      <span className="text-white underline decoration-neon-pink decoration-4 underline-offset-8 mt-4 inline-block hover:text-neon-pink transition-colors cursor-pointer">
                        contáctanos vía WhatsApp
                      </span>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-pink">
                        , donde tomaremos tu pedido de forma personalizada."
                      </span>
                    </p>
                    
                    <div className="mt-10 flex items-center justify-center gap-6">
                      <div className="flex gap-1">
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                            className="w-1.5 h-1.5 rounded-full bg-neon-pink"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.5em] text-white/50 font-black">
                        Protocolo de Atención Premium
                      </span>
                      <div className="flex gap-1 rotate-180">
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                            className="w-1.5 h-1.5 rounded-full bg-neon-purple"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
