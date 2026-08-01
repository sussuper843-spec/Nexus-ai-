import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NexusLogo } from './NexusLogo';

export const LoadingScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 1.3s loader duration for instant responsiveness
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="nexus-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 text-white"
        >
          {/* Subtle central glow */}
          <div className="absolute w-96 h-96 bg-white/[0.03] rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center space-y-6 text-center">
            
            {/* Logo with gentle pulse */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <NexusLogo className="w-12 h-12 text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]" />
            </motion.div>

            {/* Title & Status */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-1"
            >
              <div className="text-xl font-bold tracking-wider">
                Nexus<span className="text-zinc-400 font-light ml-0.5">AI</span>
              </div>
              <p className="text-xs font-mono text-zinc-400 tracking-widest uppercase">
                Initializing Nexus AI...
              </p>
            </motion.div>

            {/* Sleek Animated Progress Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="w-48 h-[2px] bg-zinc-800 rounded-full overflow-hidden relative"
            >
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  duration: 1.2,
                  ease: 'easeInOut',
                  repeat: Infinity
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_10px_rgba(255,255,255,0.8)]"
              />
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
