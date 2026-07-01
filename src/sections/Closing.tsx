import React from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal, revealVariants } from '../hooks/useScrollReveal';

const Closing: React.FC = () => {
  const { ref, controls } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 px-6 bg-cream text-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          <pattern id="islamic-pattern-closing" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M20,0 L40,20 L20,40 L0,20 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#islamic-pattern-closing)" className="text-emerald-900" />
        </svg>
      </div>

      <motion.div 
        variants={revealVariants}
        initial="hidden"
        animate={controls}
        className="max-w-2xl mx-auto relative z-10"
      >
        <p className="text-gray-700 leading-loose text-lg italic mb-10">
          "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa terbaik kepada putra kami.
          <br /><br />
          Atas kehadiran dan doa yang diberikan kami ucapkan terima kasih.
          <br /><br />
          Jazakumullahu Khairan Katsiran."
        </p>

        <p className="font-serif text-emerald-900 text-xl font-bold">Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
      </motion.div>
    </section>
  );
};

export default Closing;
