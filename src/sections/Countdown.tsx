import React from 'react';
import { motion } from 'framer-motion';
import ReactCountdown, { zeroPad } from 'react-countdown';
import { config } from '../data/config';
import { useScrollReveal, revealVariants } from '../hooks/useScrollReveal';

// Renderer for countdown
const renderer = ({ days, hours, minutes, seconds, completed }: any) => {
  if (completed) {
    return <span className="text-2xl font-bold text-emerald-900">Acara Sedang Berlangsung!</span>;
  } else {
    return (
      <div className="flex gap-4 md:gap-6 justify-center">
        {[
          { label: 'Hari', value: days },
          { label: 'Jam', value: hours },
          { label: 'Menit', value: minutes },
          { label: 'Detik', value: seconds }
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="glass w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center shadow-lg mb-2 border border-emerald-900/10">
              <span className="text-2xl md:text-3xl font-bold text-emerald-900">
                {zeroPad(item.value)}
              </span>
            </div>
            <span className="text-xs md:text-sm font-medium text-gray-600 uppercase tracking-wider">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    );
  }
};

const Countdown: React.FC = () => {
  const { ref, controls } = useScrollReveal();
  
  // Parse date string (simple logic for presentation, adjust parsing based on config format if needed)
  // For '15 Agustus 2026', we need a standard format.
  // Assuming a static target for demo if parsing fails, but let's try standard JS parse.
  // In a real app, config should provide ISO string for accurate countdown.
  // We'll use a hardcoded offset for demonstration or parse '15 Aug 2026 09:00:00'
  const eventDateStr = config.tanggal.replace('Agustus', 'Aug') + ' 09:00:00';
  const targetDate = new Date(eventDateStr).getTime();
  const validDate = isNaN(targetDate) ? new Date(Date.now() + 1000000000).getTime() : targetDate;

  return (
    <section ref={ref} className="py-20 px-6 bg-white relative overflow-hidden">
      <motion.div 
        variants={revealVariants}
        initial="hidden"
        animate={controls}
        className="max-w-3xl mx-auto text-center relative z-10"
      >
        <h2 className="text-3xl md:text-4xl font-serif text-emerald-900 font-bold mb-10">
          Menuju Hari Bahagia
        </h2>
        
        <ReactCountdown
          date={validDate}
          renderer={renderer}
        />
      </motion.div>
    </section>
  );
};

export default Countdown;
