import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles, Mic, Play, CheckCircle2, Code2 } from 'lucide-react';
import { citySunsetImg } from '../data/nexusData';
import { NexusLogo } from './NexusLogo';

interface HeroProps {
  onOpenTryNexus: () => void;
  onScrollToDownload: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenTryNexus,
  onScrollToDownload,
}) => {
  return (
    <section className="relative pt-36 pb-28 md:pt-48 md:pb-40 overflow-hidden min-h-[92vh] flex items-center bg-black text-white">
      {/* Background ambient lighting subtle moving glow */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.03, 0.06, 0.03],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white rounded-full blur-[160px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.08, 0.16, 0.08],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-zinc-700 rounded-full blur-[140px] pointer-events-none"
      />

      {/* Low-opacity subtle background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f2312_1px,transparent_1px),linear-gradient(to_bottom,#1f1f2312_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          
          {/* Left Content (Choreographed Text & CTA) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Status Pill & Official Logo */}
            <div className="flex items-center gap-3.5 flex-wrap">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md"
              >
                <NexusLogo className="w-5 h-5 text-white" />
                <span className="text-xs font-semibold tracking-wider text-white uppercase">Official Brand</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.05)]"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-medium tracking-wide text-zinc-300">
                  Nexus AI v4.0 Architecture Live
                </span>
              </motion.div>
            </div>

            {/* Main Title Stack */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white leading-[0.92]"
              >
                Nexus AI
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-zinc-300 leading-tight"
              >
                One AI. Endless Possibilities.
              </motion.p>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg md:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl"
            >
              Your intelligent companion for writing, coding, visual art, voice conversations, image generation, and workflow automation.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <motion.button
                onClick={onOpenTryNexus}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="group relative inline-flex items-center gap-3 bg-white text-black font-semibold text-sm sm:text-base px-8 py-4 rounded-full transition-all duration-300 hover:bg-zinc-100 shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_45px_rgba(255,255,255,0.45)] cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-black group-hover:rotate-12 transition-transform duration-300" />
                <span>Launch App</span>
                <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.button>

              <motion.button
                onClick={onScrollToDownload}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 font-medium text-sm sm:text-base text-zinc-300 hover:text-white px-7 py-4 rounded-full border border-white/10 hover:border-white/30 transition-all bg-white/[0.02] hover:bg-white/[0.06] cursor-pointer hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              >
                <span>Download App</span>
              </motion.button>
            </motion.div>

            {/* Minimal trust highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="pt-6 flex flex-wrap items-center gap-6 text-xs text-zinc-500 font-medium"
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" />
                No setup required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" />
                Sub-100ms response
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" />
                End-to-end encrypted
              </span>
            </motion.div>

          </div>

          {/* Right Content (Floating Realistic Phone Mockup) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            {/* Gentle Floating Motion */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 0.35, 0, -0.35, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full max-w-[320px] sm:max-w-[350px]"
            >
              
              {/* Glowing aura background behind mockup */}
              <div className="absolute -inset-1.5 rounded-[48px] bg-gradient-to-b from-white/20 to-transparent blur-xl opacity-40 animate-subtle-pulse" />

              {/* Hardware Frame */}
              <div className="relative rounded-[44px] border-[6px] border-zinc-800 bg-black p-3 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(255,255,255,0.06)]">
                
                {/* Dynamic Island / Notch */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-5 bg-zinc-900 rounded-full z-30 flex items-center justify-between px-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-ping" />
                </div>

                {/* Mobile Display Screen */}
                <div className="relative rounded-[36px] bg-zinc-950 overflow-hidden border border-white/10 pt-10 pb-4 px-3.5 space-y-3.5 min-h-[560px] flex flex-col justify-between">
                  
                  {/* Status header inside app */}
                  <div className="flex items-center justify-between text-[11px] text-zinc-400 px-1 pt-1 border-b border-white/5 pb-2">
                    <span className="font-semibold text-white tracking-wider flex items-center gap-2">
                      <NexusLogo className="w-4 h-4 text-white" />
                      Nexus v4
                    </span>
                    <span className="text-[10px] bg-white/10 text-zinc-300 px-2 py-0.5 rounded-full">
                      Voice Active
                    </span>
                  </div>

                  {/* Conversation Body */}
                  <div className="space-y-3 flex-1 overflow-y-auto pr-1 text-xs text-left">
                    
                    {/* User message */}
                    <div className="flex justify-end">
                      <div className="bg-zinc-800/80 text-zinc-100 px-3.5 py-2.5 rounded-2xl rounded-tr-xs max-w-[85%] border border-white/5">
                        <p className="leading-snug">Generate a futuristic city at golden hour and summarize top news.</p>
                      </div>
                    </div>

                    {/* Nexus AI Response */}
                    <div className="flex justify-start items-start gap-2">
                      <NexusLogo className="w-5 h-5 text-white shrink-0 mt-0.5" />
                      <div className="space-y-2 max-w-[88%]">
                        <div className="bg-zinc-900 text-zinc-200 px-3.5 py-2.5 rounded-2xl rounded-tl-xs border border-white/10 space-y-2">
                          <p className="text-[11px] leading-relaxed">
                            <span className="text-white font-medium">✨ Creating city preview...</span>
                          </p>

                          {/* Rendered generated image inside mockup */}
                          <div className="relative rounded-xl overflow-hidden border border-white/15 aspect-[16/10] group">
                            <img
                              src={citySunsetImg}
                              alt="Futuristic city preview"
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2">
                              <span className="text-[9px] text-zinc-300 font-medium tracking-wide">
                                3840×2160 • 8K Render
                              </span>
                            </div>
                          </div>

                          {/* Voice Waveform Preview */}
                          <div className="pt-1 flex items-center gap-2 text-[10px] text-zinc-400 bg-black/40 p-2 rounded-lg border border-white/5">
                            <Play className="w-3 h-3 text-white fill-white shrink-0" />
                            <div className="flex-1 flex items-center gap-0.5 h-3">
                              <div className="w-1 bg-white h-2 rounded-full animate-pulse" />
                              <div className="w-1 bg-white/60 h-3 rounded-full animate-pulse" />
                              <div className="w-1 bg-white h-1.5 rounded-full" />
                              <div className="w-1 bg-white/80 h-2.5 rounded-full animate-pulse" />
                              <div className="w-1 bg-white h-3 rounded-full" />
                              <div className="w-1 bg-white/40 h-1.5 rounded-full" />
                            </div>
                            <span className="text-[9px] text-zinc-500">0:14</span>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* App Prompt Bar */}
                  <div className="pt-2">
                    <div className="bg-zinc-900 border border-white/15 rounded-full p-1.5 pl-3 flex items-center justify-between gap-2 shadow-inner">
                      <span className="text-zinc-500 text-[11px] truncate">Ask Nexus AI anything...</span>
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400">
                          <Mic className="w-3 h-3" />
                        </div>
                        <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center font-bold">
                          ↑
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Floating feature pills around mockup */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-6 top-1/4 bg-black/90 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full text-[11px] font-medium text-white flex items-center gap-2 shadow-xl hidden sm:flex"
              >
                <Sparkles className="w-3.5 h-3.5 text-zinc-300" />
                <span>Multimodal v4</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-6 bottom-1/4 bg-black/90 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full text-[11px] font-medium text-white flex items-center gap-2 shadow-xl hidden sm:flex"
              >
                <Code2 className="w-3.5 h-3.5 text-zinc-300" />
                <span>2M Context Window</span>
              </motion.div>

            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};


