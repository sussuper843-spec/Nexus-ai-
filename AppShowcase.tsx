import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SHOWCASE_SLIDES } from '../data/nexusData';
import { ChevronLeft, ChevronRight, Mic, Sparkles } from 'lucide-react';
import { citySunsetImg } from '../data/nexusData';
import { NexusLogo } from './NexusLogo';

export const AppShowcase: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto slide every 4 seconds unless user interacts
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const activeSlide = SHOWCASE_SLIDES[currentIndex];

  return (
    <motion.section
      id="showcase"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-28 sm:py-36 relative overflow-hidden bg-zinc-950/80 border-t border-b border-white/5"
    >
      
      {/* Background soft glow */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-white/[0.015] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-zinc-500"
          >
            Interface Showcase
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white"
          >
            Designed for Desktop & Mobile Perfection.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-zinc-400 text-base sm:text-lg font-light"
          >
            Slide through Nexus AI's dedicated mobile application interface.
          </motion.p>
        </div>

        {/* Central Phone Mockup Carousel Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Floating Phone Display (Center/Left) */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, 0.3, 0, -0.3, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full max-w-[310px] sm:max-w-[340px]"
            >
              
              {/* Outer Glow */}
              <div className="absolute -inset-2 rounded-[52px] bg-white/10 blur-xl opacity-40 animate-subtle-pulse" />

              {/* Hardware Frame */}
              <div className="relative rounded-[46px] border-[7px] border-zinc-800 bg-black p-3 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(255,255,255,0.06)]">
                
                {/* Dynamic Island */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-5 bg-zinc-900 rounded-full z-30 flex items-center justify-between px-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                </div>

                {/* Display Screen */}
                <div className="relative rounded-[36px] bg-zinc-950 overflow-hidden border border-white/10 pt-10 pb-6 px-4 min-h-[580px] flex flex-col justify-between">
                  
                  {/* Top Bar inside App */}
                  <div className="flex items-center justify-between text-[11px] text-zinc-400 border-b border-white/5 pb-3">
                    <span className="font-extrabold text-white tracking-wider flex items-center gap-2">
                      <NexusLogo className="w-4 h-4 text-white" />
                      Nexus AI
                    </span>
                    <span className="text-[9px] uppercase font-bold text-zinc-400 bg-white/10 px-2 py-0.5 rounded-full">
                      {activeSlide.category}
                    </span>
                  </div>

                  {/* Sliding Screen Body Content */}
                  <div className="flex-1 flex flex-col justify-center space-y-4 py-4 text-left">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSlide.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {activeSlide.uiType === 'chat' && (
                          <div className="space-y-3">
                            <div className="bg-zinc-900/90 border border-white/10 p-4 rounded-2xl space-y-2">
                              <span className="text-[10px] uppercase font-semibold text-zinc-500">User</span>
                              <p className="text-xs text-white">Draft an executive memo analyzing our AI market strategy.</p>
                            </div>
                            <div className="bg-zinc-800/60 border border-white/10 p-4 rounded-2xl space-y-2">
                              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                                <Sparkles className="w-3.5 h-3.5 text-white" />
                                <span>Executive Synthesis</span>
                              </div>
                              <p className="text-[11px] text-zinc-300 leading-relaxed">
                                Market positioning favors ultra-low latency, private local memory models over monolithic cloud APIs...
                              </p>
                            </div>
                          </div>
                        )}

                        {activeSlide.uiType === 'image' && (
                          <div className="space-y-3">
                            <div className="relative rounded-2xl overflow-hidden border border-white/15 aspect-[4/3]">
                              <img
                                src={citySunsetImg}
                                alt="Image Studio Showcase"
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="bg-zinc-900 p-3 rounded-xl border border-white/10 text-xs text-zinc-300">
                              <p className="font-mono text-[10px] text-zinc-400">Prompt: Cinematic city sunset</p>
                            </div>
                          </div>
                        )}

                        {activeSlide.uiType === 'voice' && (
                          <div className="space-y-4 text-center py-6">
                            <div className="w-16 h-16 rounded-full bg-white text-black mx-auto flex items-center justify-center font-bold shadow-[0_0_30px_rgba(255,255,255,0.3)] animate-pulse">
                              <Mic className="w-8 h-8" />
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm font-bold text-white">Voice Session Connected</p>
                              <p className="text-[11px] text-zinc-400">Natural human tone • 118ms</p>
                            </div>
                            <div className="flex items-center justify-center gap-1 h-6 pt-2">
                              {[40, 80, 50, 90, 30, 100, 60, 85, 45].map((h, i) => (
                                <div key={i} className="w-1 bg-white rounded-full animate-pulse" style={{ height: `${h}%` }} />
                              ))}
                            </div>
                          </div>
                        )}

                        {activeSlide.uiType === 'code' && (
                          <div className="space-y-3">
                            <div className="bg-black p-3.5 rounded-xl border border-white/10 font-mono text-[10px] text-emerald-400 space-y-1">
                              <p className="text-zinc-500">// Nexus Code Engine v4.0</p>
                              <p><span className="text-purple-400">async fn</span> <span className="text-blue-300">process_stream</span>() {'{'}</p>
                              <p className="pl-3 text-zinc-300">let pool = QuantumPool::new();</p>
                              <p className="pl-3 text-zinc-300">pool.execute_zero_copy().<span className="text-yellow-300">await</span>;</p>
                              <p>{'}'}</p>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* App Bottom Bar */}
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-zinc-500 text-[10px]">
                    <span>{activeSlide.mockupData.title}</span>
                    <span>{activeSlide.mockupData.meta}</span>
                  </div>

                </div>
              </div>

            </motion.div>
          </div>

          {/* Slide Navigator Controls (Right) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Slide {currentIndex + 1} of {SHOWCASE_SLIDES.length}
              </span>
              <h3 className="text-3xl font-extrabold text-white">
                {activeSlide.title}
              </h3>
              <p className="text-zinc-400 text-base">
                {activeSlide.subtitle}
              </p>
            </div>

            {/* List of Slide Thumbnails */}
            <div className="space-y-3 pt-2">
              {SHOWCASE_SLIDES.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <motion.button
                    key={slide.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsAutoPlaying(false);
                    }}
                    whileHover={{ scale: 1.01, x: 2 }}
                    whileTap={{ scale: 0.99 }}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-300 border cursor-pointer flex items-center justify-between ${
                      isActive
                        ? 'bg-white/10 border-white/30 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)]'
                        : 'bg-white/[0.02] border-white/5 text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                        isActive ? 'bg-white text-black' : 'bg-zinc-800 text-zinc-400'
                      }`}>
                        {idx + 1}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{slide.title}</div>
                        <div className="text-xs text-zinc-400">{slide.category}</div>
                      </div>
                    </div>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Manual Arrows */}
            <div className="pt-2 flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  setCurrentIndex((prev) => (prev === 0 ? SHOWCASE_SLIDES.length - 1 : prev - 1));
                  setIsAutoPlaying(false);
                }}
                className="p-3.5 rounded-full border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all cursor-pointer bg-white/5"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  setCurrentIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
                  setIsAutoPlaying(false);
                }}
                className="p-3.5 rounded-full border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all cursor-pointer bg-white/5"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>

          </div>

        </div>

      </div>
    </motion.section>
  );
};

