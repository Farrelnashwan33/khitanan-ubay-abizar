import React from 'react';
import { motion } from 'framer-motion';
import ReactPlayer from 'react-player';
import { config } from '../data/config';
import { useScrollReveal, revealVariants } from '../hooks/useScrollReveal';

const Video: React.FC = () => {
  const { ref, controls } = useScrollReveal();

  if (!config.video) return null;

  // @ts-ignore
  const Player = ReactPlayer as any;

  return (
    <section ref={ref} className="py-20 px-6 bg-emerald-900 text-white">
      <motion.div 
        variants={revealVariants}
        initial="hidden"
        animate={controls}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Video Cinematic</h2>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="relative pt-[56.25%] rounded-2xl overflow-hidden shadow-2xl border-4 border-gold/20">
          <Player
            url={config.video}
            className="absolute top-0 left-0"
            width="100%"
            height="100%"
            controls
            light={false} // set to true if you want a thumbnail preview
            playing={false}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Video;
