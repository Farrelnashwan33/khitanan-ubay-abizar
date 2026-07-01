import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { config } from '../data/config';

interface AudioPlayerProps {
  isPlaying: boolean;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ isPlaying: initialPlayState }) => {
  const [isPlaying, setIsPlaying] = useState(initialPlayState);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setIsPlaying(initialPlayState);
  }, [initialPlayState]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      if (isPlaying) {
        audio.volume = 0; // Start at 0 for fade in
        audio.play().catch(e => console.error("Audio play failed:", e));
        
        // Fade in volume smoothly over 3 seconds
        let vol = 0;
        const fadeInterval = setInterval(() => {
          if (vol < 0.8) { // Max volume 80% for background music
            vol += 0.05;
            audio.volume = Math.min(vol, 1);
          } else {
            clearInterval(fadeInterval);
          }
        }, 200);

      } else {
        // Fade out
        let vol = audio.volume;
        const fadeInterval = setInterval(() => {
          if (vol > 0.05) {
            vol -= 0.05;
            audio.volume = Math.max(vol, 0);
          } else {
            clearInterval(fadeInterval);
            audio.pause();
          }
        }, 100);
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <>
      <audio ref={audioRef} src={config.audio} loop />
      <motion.div 
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white/40 backdrop-blur-md px-4 py-2 rounded-full shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-white/20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 1, ease: 'easeInOut' }}
      >
        <button 
          onClick={togglePlay}
          className="w-10 h-10 rounded-full bg-emerald-900/80 text-white flex items-center justify-center hover:bg-emerald-800 transition-colors"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-1" />}
        </button>
        <button 
          onClick={toggleMute}
          className="text-emerald-900 hover:text-emerald-700 transition-colors p-2"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </motion.div>
    </>
  );
};

export default AudioPlayer;
