import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Gift, CheckCircle2 } from 'lucide-react';
import { config } from '../data/config';
import { useScrollReveal, revealVariants } from '../hooks/useScrollReveal';

const DigitalEnvelope: React.FC = () => {
  const { ref, controls } = useScrollReveal();
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(id);
    setTimeout(() => setCopiedAccount(null), 2000);
  };

  return (
    <section ref={ref} className="py-20 px-6 bg-emerald-900 relative overflow-hidden text-white">
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold rounded-full blur-[100px]"></div>
      </div>

      <motion.div 
        variants={revealVariants}
        initial="hidden"
        animate={controls}
        className="max-w-3xl mx-auto relative z-10"
      >
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Gift size={32} className="text-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-gold">Amplop Digital</h2>
          <div className="w-16 h-1 bg-gold/50 mx-auto mb-6"></div>
          <p className="text-emerald-100/80 leading-relaxed max-w-xl mx-auto">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun, jika Anda bermaksud memberikan tanda kasih, kami menyediakan fitur amplop digital berikut:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {config.rekening.map((rek, idx) => (
            <div key={idx} className="glass-dark rounded-2xl p-6 border-white/10 relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold font-serif">{rek.bank}</h3>
              </div>
              <p className="text-2xl tracking-widest font-mono mb-2">{rek.nomor}</p>
              <p className="text-emerald-200/80 text-sm mb-6 uppercase tracking-wider">a.n {rek.atasNama}</p>
              
              <button
                onClick={() => handleCopy(rek.nomor, rek.nomor)}
                className="w-full py-2.5 rounded-lg border border-gold/50 text-gold hover:bg-gold hover:text-emerald-900 transition-colors flex items-center justify-center gap-2 font-medium"
              >
                {copiedAccount === rek.nomor ? (
                  <>
                    <CheckCircle2 size={18} />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy size={18} />
                    <span>Salin Rekening</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {config.qrisImage && (
          <div className="mt-10 max-w-sm mx-auto glass-dark p-6 rounded-2xl text-center border-white/10">
            <h3 className="text-lg font-bold mb-4 text-gold">Scan QRIS</h3>
            <div className="bg-white p-4 rounded-xl inline-block shadow-lg">
              <img 
                src={config.qrisImage} 
                alt="QRIS" 
                className="w-48 h-48 object-cover rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://via.placeholder.com/300x300/F3F4F6/9CA3AF?text=QRIS+Placeholder`;
                }}
              />
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default DigitalEnvelope;
