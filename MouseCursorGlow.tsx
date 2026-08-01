import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'motion/react';

export const MouseCursorGlow: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const rawX = useMotionValue(-1000);
  const rawY = useMotionValue(-1000);

  // Smooth buttery spring physics for radial ambient light
  const springX = useSpring(rawX, { damping: 32, stiffness: 220, mass: 0.5 });
  const springY = useSpring(rawY, { damping: 32, stiffness: 220, mass: 0.5 });

  // Spring physics for custom ring follower
  const ringX = useSpring(rawX, { damping: 24, stiffness: 180, mass: 0.2 });
  const ringY = useSpring(rawY, { damping: 24, stiffness: 180, mass: 0.2 });

  const background = useMotionTemplate`radial-gradient(650px circle at ${springX}px ${springY}px, rgba(255, 255, 255, 0.038), transparent 80%)`;

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024 && window.matchMedia('(pointer: fine)').matches);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);

    const handleMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      // Check if target or parent is interactive
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = target.closest('button, a, input, textarea, [role="button"], .cursor-pointer');
        setIsHovered(!!isInteractive);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('resize', checkDesktop);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [rawX, rawY]);

  if (!isDesktop) return null;

  return (
    <>
      {/* Ambient background light */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
        style={{ background }}
      />

      {/* Smooth Cursor Dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 w-2 h-2 rounded-full bg-white z-50 shadow-[0_0_10px_rgba(255,255,255,0.9)]"
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%'
        }}
      />

      {/* Smooth Follower Ring with Hover Expansion */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 border border-white/40 rounded-full z-50 transition-all duration-200 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
        animate={{
          width: isHovered ? 48 : 28,
          height: isHovered ? 48 : 28,
          backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0)',
          borderColor: isHovered ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.35)',
        }}
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%'
        }}
      />
    </>
  );
};
