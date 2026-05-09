import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../constants';
import { useClickSound } from './AudioPlayer';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const playClick = useClickSound();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="glass-card overflow-hidden group border-white/5 hover:border-neon-purple/50 transition-colors"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={playClick}
            className="p-3 bg-neon-purple rounded-full text-white shadow-[0_0_15px_rgba(157,0,255,0.5)]"
          >
            <ShoppingCart size={20} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={playClick}
            className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/20"
          >
            <Eye size={20} />
          </motion.button>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-medium mb-1 group-hover:text-neon-purple transition-colors">{product.name}</h3>
        <p className="text-neon-blue font-mono">${product.price.toLocaleString()}</p>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={playClick}
          className="w-full mt-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-neon-purple/20 hover:border-neon-purple transition-all text-sm font-medium"
        >
          Ver más
        </motion.button>
      </div>
    </motion.div>
  );
};
