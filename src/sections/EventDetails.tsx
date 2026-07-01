import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { config } from '../data/config';
import { useScrollReveal, revealVariants } from '../hooks/useScrollReveal';

const EventDetails: React.FC = () => {
  const { ref, controls } = useScrollReveal();

  return (
    <section ref={ref} className="py-20 px-6 bg-cream">
      <motion.div 
        variants={revealVariants}
        initial="hidden"
        animate={controls}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-emerald-900 font-bold mb-4">Detail Acara</h2>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Info Card */}
          <div className="glass rounded-2xl p-8 border-emerald-900/10 hover:shadow-xl transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
            
            <h3 className="text-2xl font-serif text-emerald-900 mb-6 font-bold">Pelaksanaan</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 w-10 h-10 rounded-full bg-emerald-900/10 flex items-center justify-center shrink-0">
                  <Calendar className="text-emerald-900 w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Hari / Tanggal</p>
                  <p className="text-lg font-semibold text-gray-800">{config.hari}, {config.tanggal}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="mt-1 w-10 h-10 rounded-full bg-emerald-900/10 flex items-center justify-center shrink-0">
                  <Clock className="text-emerald-900 w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Waktu</p>
                  <p className="text-lg font-semibold text-gray-800">{config.jam}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="mt-1 w-10 h-10 rounded-full bg-emerald-900/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-emerald-900 w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Lokasi</p>
                  <p className="text-lg font-semibold text-gray-800">{config.lokasi.alamat}</p>
                </div>
              </div>
            </div>

            <a 
              href={config.lokasi.mapLink}
              target="_blank"
              rel="noreferrer"
              className="mt-8 w-full bg-emerald-900 text-white py-3 px-6 rounded-full flex items-center justify-center gap-2 hover:bg-emerald-800 transition-colors shadow-md hover:shadow-lg"
            >
              <Navigation size={18} />
              <span>Buka Google Maps</span>
            </a>
          </div>

          {/* Map Embed */}
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white min-h-[300px]">
            <iframe
              src={config.lokasi.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '300px' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            ></iframe>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default EventDetails;
