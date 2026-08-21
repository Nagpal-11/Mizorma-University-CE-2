import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

interface BubbleParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  opacity: number;
  scale: number;
}

export const BubbleCursor: React.FC = () => {
  const { isDark } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [particles, setParticles] = useState<BubbleParticle[]>([]);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const particleIdRef = useRef(0);
  const lastSpawnTimeRef = useRef(0);

  // Motion values for smooth cursor tracking
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs with fluid bubble physics
  const springConfig = { damping: 24, stiffness: 280, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Trailing larger secondary bubble for fluid organic lag
  const trailSpringConfig = { damping: 18, stiffness: 140, mass: 1.1 };
  const trailX = useSpring(mouseX, trailSpringConfig);
  const trailY = useSpring(mouseY, trailSpringConfig);

  useEffect(() => {
    // Only enable on desktop devices that support hover
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!isVisible) setIsVisible(true);

      // Check if hovering over clickable / interactive elements
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest('button, a, input, select, textarea, [role="button"], .card-pop, .card-pop-subtle, [tabindex="0"], label, summary');
        setIsHovered(!!interactive);
      }

      // Spawn trailing micro bubble particles based on movement velocity & throttle
      const now = performance.now();
      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 8 && now - lastSpawnTimeRef.current > 45) {
        lastSpawnTimeRef.current = now;
        const size = Math.random() * 8 + 6;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.8 + 0.2;

        const newParticle: BubbleParticle = {
          id: ++particleIdRef.current,
          x: e.clientX + (Math.random() - 0.5) * 12,
          y: e.clientY + (Math.random() - 0.5) * 12,
          size,
          vx: Math.cos(angle) * speed - (dx * 0.05),
          vy: Math.sin(angle) * speed - 0.6 - (dy * 0.05), // buoyant upward float
          opacity: 0.75,
          scale: 1,
        };

        setParticles(prev => [...prev.slice(-14), newParticle]);
      }

      lastPosRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseDown = () => {
      setIsClicking(true);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Particle animation frame loop
    let animationFrameId: number;
    const updateParticles = () => {
      setParticles(prev => 
        prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy - 0.03, // gently accelerate upwards like a floating air bubble
            opacity: p.opacity - 0.022,
            scale: p.scale * 0.985,
          }))
          .filter(p => p.opacity > 0.05 && p.scale > 0.2)
      );
      animationFrameId = requestAnimationFrame(updateParticles);
    };
    animationFrameId = requestAnimationFrame(updateParticles);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Floating Micro-Bubble Particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full border transform -translate-x-1/2 -translate-y-1/2 transition-opacity"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            transform: `translate(-50%, -50%) scale(${p.scale})`,
            backgroundColor: isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(10, 38, 71, 0.12)',
            borderColor: isDark ? 'rgba(125, 211, 252, 0.45)' : 'rgba(10, 38, 71, 0.3)',
            backdropFilter: 'blur(1px)',
            boxShadow: isDark ? '0 0 6px rgba(56, 189, 248, 0.3)' : '0 0 4px rgba(10, 38, 71, 0.1)',
          }}
        >
          {/* Micro bubble specular highlight */}
          <div 
            className="absolute top-1 left-1 w-1/3 h-1/3 rounded-full bg-white/70"
            style={{ filter: 'blur(0.5px)' }}
          />
        </div>
      ))}

      {/* Trailing Outer Fluid Bubble (Atmospheric Lag) */}
      <motion.div
        className="absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 border pointer-events-none"
        style={{
          left: trailX,
          top: trailY,
          width: isHovered ? 56 : 38,
          height: isHovered ? 56 : 38,
          backgroundColor: isDark 
            ? 'rgba(56, 189, 248, 0.08)' 
            : 'rgba(10, 38, 71, 0.05)',
          borderColor: isDark 
            ? 'rgba(56, 189, 248, 0.25)' 
            : 'rgba(10, 38, 71, 0.18)',
          backdropFilter: 'blur(2px)',
          boxShadow: isDark
            ? '0 0 16px rgba(56, 189, 248, 0.15), inset 0 0 8px rgba(255, 255, 255, 0.1)'
            : '0 0 12px rgba(10, 38, 71, 0.08), inset 0 0 6px rgba(10, 38, 71, 0.05)',
        }}
        animate={{
          scale: isClicking ? 0.75 : isHovered ? 1.25 : 1,
          borderRadius: isHovered ? '42% 58% 65% 35% / 45% 45% 55% 55%' : '50%',
        }}
        transition={{
          scale: { type: 'spring', stiffness: 400, damping: 25 },
          borderRadius: { duration: 0.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
        }}
      />

      {/* Main Responsive Glossy Bubble Cursor */}
      <motion.div
        className="absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 border pointer-events-none"
        style={{
          left: smoothX,
          top: smoothY,
          width: isHovered ? 36 : 22,
          height: isHovered ? 36 : 22,
          backgroundColor: isDark 
            ? isHovered ? 'rgba(56, 189, 248, 0.22)' : 'rgba(56, 189, 248, 0.15)'
            : isHovered ? 'rgba(10, 38, 71, 0.18)' : 'rgba(10, 38, 71, 0.12)',
          borderColor: isDark 
            ? 'rgba(125, 211, 252, 0.65)' 
            : 'rgba(10, 38, 71, 0.45)',
          backdropFilter: 'blur(3px)',
          boxShadow: isDark 
            ? '0 0 12px rgba(56, 189, 248, 0.4), inset 0 0 6px rgba(255, 255, 255, 0.35)' 
            : '0 0 8px rgba(10, 38, 71, 0.15), inset 0 0 5px rgba(255, 255, 255, 0.4)',
        }}
        animate={{
          scale: isClicking ? 1.4 : isHovered ? 1.15 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 450,
          damping: 26,
        }}
      >
        {/* Glossy Top-Left Specular Bubble Reflection */}
        <div 
          className="absolute rounded-full bg-white/80 pointer-events-none"
          style={{
            top: '15%',
            left: '18%',
            width: '28%',
            height: '24%',
            filter: 'blur(0.5px)',
            transform: 'rotate(-25deg)',
          }}
        />

        {/* Subtle Bottom-Right Refraction Ring */}
        <div 
          className="absolute rounded-full pointer-events-none"
          style={{
            bottom: '12%',
            right: '15%',
            width: '20%',
            height: '18%',
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.35)',
            filter: 'blur(0.5px)',
          }}
        />

        {/* Center Point Indicator */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{
            width: isHovered ? '4px' : '3px',
            height: isHovered ? '4px' : '3px',
            backgroundColor: isDark ? '#38BDF8' : '#0A2647',
          }}
        />
      </motion.div>
    </div>
  );
};
