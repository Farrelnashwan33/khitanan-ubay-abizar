import { useInView } from 'react-intersection-observer';
import { useAnimation, type Variants } from 'framer-motion';
import { useEffect } from 'react';

export const useScrollReveal = (threshold = 0.1) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  return { ref, controls, inView };
};

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)', scale: 0.98 },
  visible: { 
    opacity: 1, 
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    transition: { 
      duration: 1.5, 
      ease: [0.25, 0.1, 0.25, 1], // Custom slow easeInOut
      staggerChildren: 0.2
    }
  }
};
