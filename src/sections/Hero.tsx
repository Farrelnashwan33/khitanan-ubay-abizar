import React from 'react';
import { motion } from 'framer-motion';
import { config } from '../data/config';
import { useScrollReveal, revealVariants } from '../hooks/useScrollReveal';

const Hero: React.FC = () => {
  const { ref, controls } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 px-6 relative bg-transparent overflow-hidden min-h-screen flex items-center justify-center">
      {/* Subtle Calligraphy Background */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none z-0"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.03, scale: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
      >
        <span className="font-serif text-[20rem] text-emerald-900 leading-none">محمد</span>
      </motion.div>

      {/* Hanging Lantern */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 origin-top z-0"
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-1 h-32 bg-gradient-to-b from-emerald-900/40 to-gold/60 mx-auto"></div>
        <div className="w-16 h-24 bg-gold/10 border border-gold/30 rounded-t-full rounded-b-lg flex items-center justify-center backdrop-blur-sm relative">
          <motion.div 
            className="w-4 h-6 bg-yellow-200/80 rounded-full blur-md"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      <motion.div 
        variants={revealVariants}
        initial="hidden"
        animate={controls}
        className="max-w-2xl mx-auto text-center relative z-10 mt-20 glass rounded-3xl p-10 border-white/40 shadow-xl"
      >
        <div className="mb-8">
          <p className="text-xl md:text-2xl text-emerald-900 mb-4 font-serif">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</p>
          <p className="text-gray-600 text-sm md:text-base italic">
            "Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang."
          </p>
        </div>

        <h2 className="text-4xl md:text-5xl font-serif text-gold mb-6 font-bold uppercase tracking-wide drop-shadow-sm">
          Tasyakuran Khitanan
        </h2>
        
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-emerald-900 to-transparent mx-auto mb-8"></div>
        
        <p className="text-gray-700 leading-relaxed mb-6">
          Assalamu'alaikum Warahmatullahi Wabarakatuh.
          <br /><br />
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan acara tasyakuran khitanan putra kami:
        </p>

        <h3 className="text-4xl md:text-5xl font-serif text-emerald-900 font-bold mb-4 drop-shadow-md">
          {config.namaAnak}
        </h3>
        
        <p className="text-gray-700 leading-relaxed">
          Semoga Allah SWT menjadikannya anak yang sholeh, berbakti kepada kedua orang tua, agama, nusa dan bangsa. Aamiin Ya Rabbal Alamin.
        </p>
      </motion.div>
    </section>
  );
};

export default Hero;
