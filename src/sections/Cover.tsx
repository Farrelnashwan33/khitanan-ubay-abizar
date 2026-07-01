import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../data/config';
import { Moon, Stars } from 'lucide-react';

interface CoverProps {
  onOpen: () => void;
  onOpenClick?: () => void;
}

const Cover: React.FC<CoverProps> = ({ onOpen, onOpenClick }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    if (onOpenClick) onOpenClick();
    // Wait for the door animation to finish before triggering onOpen and unmounting
    setTimeout(() => {
      onOpen();
    }, 2500); // 2.5s duration for the doors
  };

  return (
    <AnimatePresence>
      {!isOpening && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#1a365d] via-[#0f766e] to-[#042f2e]"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, delay: 1 }} // Fade out the container after doors open
        >
          {/* Ambient Sunset Glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div 
              className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-gold/20 rounded-full blur-[100px]"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute top-[60%] -right-[10%] w-[60%] h-[60%] bg-emerald-900/40 rounded-full blur-[120px]"></div>
          </div>

          {/* Left Door */}
          <motion.div
            className="absolute top-0 left-0 w-1/2 h-full bg-[#064E3B] border-r-2 border-gold/30 shadow-[10px_0_30px_rgba(0,0,0,0.5)] z-20 flex items-center justify-end overflow-hidden"
            initial={{ x: 0 }}
            animate={isOpening ? { x: "-100%" } : { x: 0 }}
            transition={{ duration: 2.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Door Pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                <pattern id="door-pattern-l" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M20,0 L40,20 L20,40 L0,20 Z" fill="none" stroke="#D4AF37" strokeWidth="1" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#door-pattern-l)" />
              </svg>
            </div>
          </motion.div>

          {/* Right Door */}
          <motion.div
            className="absolute top-0 right-0 w-1/2 h-full bg-[#064E3B] border-l-2 border-gold/30 shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-20 flex items-center justify-start overflow-hidden"
            initial={{ x: 0 }}
            animate={isOpening ? { x: "100%" } : { x: 0 }}
            transition={{ duration: 2.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
             {/* Door Pattern */}
             <div className="absolute inset-0 opacity-10">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                <pattern id="door-pattern-r" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M20,0 L40,20 L20,40 L0,20 Z" fill="none" stroke="#D4AF37" strokeWidth="1" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#door-pattern-r)" />
              </svg>
            </div>
          </motion.div>

          {/* Golden Light Emerging from Center */}
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[10vw] h-[100vh] bg-gold/50 blur-[80px] z-10 pointer-events-none"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isOpening ? { opacity: 1, scaleX: 10 } : { opacity: 0, scaleX: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />

          {/* Floating Islamic Ornaments on Cover Content */}
          <motion.div
            className="absolute top-10 left-10 text-gold/40 pointer-events-none z-30"
            animate={{ y: [0, -15, 0], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Stars size={48} />
          </motion.div>
          <motion.div
            className="absolute bottom-20 right-10 text-gold/20 pointer-events-none z-30"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <Moon size={64} />
          </motion.div>

          {/* Main Content inside the cover (disappears as doors open) */}
          <motion.div 
            className="relative z-30 text-center px-6 glass rounded-3xl p-10 max-w-md w-full mx-4 border-white/20 shadow-2xl"
            initial={{ opacity: 1, scale: 1 }}
            animate={isOpening ? { opacity: 0, scale: 0.95, filter: 'blur(10px)' } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            >
              <p className="text-gold tracking-widest uppercase text-sm mb-4 font-semibold drop-shadow-md">
                {config.judul}
              </p>
              <h1 className="text-5xl md:text-6xl font-serif text-white mb-6 font-bold leading-tight drop-shadow-lg text-shadow">
                {config.namaAnak}
              </h1>
              <p className="text-gray-200 mb-2 italic">Putra dari</p>
              <p className="text-gold font-medium text-lg">
                Bapak {config.ayah}
              </p>
              <p className="text-gray-300 my-1">&</p>
              <p className="text-gold font-medium text-lg mb-10">
                Ibu {config.ibu}
              </p>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleOpen}
                className="bg-gold/90 text-emerald-950 px-8 py-3 rounded-full font-medium tracking-wide shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] hover:bg-gold transition-all flex items-center justify-center mx-auto space-x-2"
              >
                <Stars size={18} />
                <span>Buka Undangan</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Cover;
