import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { useClickSound } from './AudioPlayer';

export const WhatsAppButton: React.FC = () => {
  const playClick = useClickSound();
  const phoneNumber = "573142573626";
  const message = encodeURIComponent("Descubre nuestra colección en cada módulo y vive la experiencia de la moda deportiva. Para confirmar disponibilidad y precio de cualquier prenda, contáctanos vía WhatsApp.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={playClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(37, 211, 102, 0.6)" }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-24 right-6 z-50 p-4 bg-[#25D366] text-white rounded-full shadow-lg flex items-center justify-center"
      title="Contactar vía WhatsApp - Disponibilidad y precios"
    >
      <MessageCircle size={28} fill="currentColor" />
      <span className="absolute -top-2 -right-2 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-white"></span>
      </span>
    </motion.a>
  );
};
