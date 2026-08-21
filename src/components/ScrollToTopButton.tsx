import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { sound } from '../utils/sound';
import { useTheme } from '../context/ThemeContext';

export const ScrollToTopButton: React.FC = () => {
  const { isDark } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress, scrollY } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 25,
    restDelta: 0.001
  });

  const [progressPercent, setProgressPercent] = useState(0);

  useEffect(() => {
    const unsubscribeProgress = smoothProgress.on('change', (latest) => {
      setProgressPercent(Math.round(latest * 100));
    });

    const unsubscribeScroll = scrollY.on('change', (latest) => {
      setIsVisible(latest > 180);
    });

    return () => {
      unsubscribeProgress();
      unsubscribeScroll();
    };
  }, [smoothProgress, scrollY]);

  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius; // ~125.66

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2"
        >
          <button
            onClick={scrollToTop}
            onMouseEnter={() => sound.playHover()}
            title="Scroll back to top"
            className="group relative w-12 h-12 rounded-full bg-white dark:bg-[#181818] border border-[#E5E5E5] dark:border-[#27272A] shadow-lg hover:shadow-xl flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
            aria-label="Scroll to top"
          >
            {/* SVG Circular Progress Ring */}
            <svg viewBox="0 0 48 48" className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-0.5">
              {/* Background ring */}
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke={isDark ? 'rgba(63, 63, 70, 0.4)' : 'rgba(229, 229, 229, 0.8)'}
                strokeWidth="2.5"
              />
              {/* Animated Progress ring */}
              <motion.circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke={isDark ? '#FBBF24' : '#0A2647'}
                strokeWidth="2.5"
                strokeDasharray={circumference}
                style={{
                  strokeDashoffset: smoothProgress.get()
                    ? circumference * (1 - smoothProgress.get())
                    : circumference * (1 - (progressPercent / 100)),
                }}
                strokeLinecap="round"
              />
            </svg>

            {/* Centered Arrow Icon */}
            <ArrowUp className="w-4 h-4 text-[#0A2647] dark:text-amber-400 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
