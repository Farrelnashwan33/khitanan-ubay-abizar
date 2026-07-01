import React from 'react';
import { motion } from 'framer-motion';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { config } from '../data/config';
import { useScrollReveal, revealVariants } from '../hooks/useScrollReveal';

const Gallery: React.FC = () => {
  const { ref, controls } = useScrollReveal();

  if (!config.gallery || config.gallery.length === 0) return null;

  return (
    <section ref={ref} className="py-20 px-6 bg-cream">
      <motion.div 
        variants={revealVariants}
        initial="hidden"
        animate={controls}
        className="max-w-5xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-emerald-900 font-bold mb-4">Galeri Foto</h2>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </div>

        <PhotoProvider
          speed={() => 300}
          maskOpacity={0.8}
        >
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {config.gallery.map((src, index) => (
              <PhotoView key={index} src={src}>
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="break-inside-avoid overflow-hidden rounded-xl cursor-pointer shadow-md hover:shadow-xl transition-shadow"
                >
                  <img 
                    src={src} 
                    alt={`Gallery ${index + 1}`} 
                    className="w-full h-auto object-cover"
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://via.placeholder.com/400x600/E8F5E9/2E7D32?text=Foto+${index + 1}`;
                    }}
                  />
                </motion.div>
              </PhotoView>
            ))}
          </div>
        </PhotoProvider>
      </motion.div>
    </section>
  );
};

export default Gallery;
