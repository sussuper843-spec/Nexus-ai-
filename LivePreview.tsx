import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Play, Pause, RotateCcw, Volume2, Image as ImageIcon } from 'lucide-react';
import { citySunsetImg } from '../data/nexusData';

const USER_PROMPT_TEXT = "Design a futuristic AI workspace.";

const AI_RESPONSE_HEADER = "Futuristic AI Workspace Architecture";
const AI_RESPONSE_INTRO = "Nexus AI has synthesized a next-generation workspace optimized for cognitive synergy, flow state focus, and spatial intelligence.";

const AI_RESPONSE_BULLETS = [
  { label: "Holographic Neural Panels", desc: "Zero-latency floating displays controlled by gaze tracking and neural command shortcuts." },
  { label: "Adaptive Quantum Lighting", desc: "Circadian-synced ambient illumination that dynamically tunes color spectrum to focus depth." },
  { label: "Acoustic Isolation Field", desc: "Active spatial damping creating a pristine, distraction-free sonic environment." },
  { label: "Conversational Voice Core", desc: "Sub-100ms real-time neural dialogue powered by the Nexus v4 engine." }
];

export const LivePreview: React.FC = () => {
  const [stage, setStage] = useState<'user' | 'thinking' | 'typing' | 'image' | 'voice' | 'complete'>('user');
  const [typedCharCount, setTypedCharCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [replayTrigger, setReplayTrigger] = useState(0);

  // Calculate full text length for typing animation
  const fullTextToType = `${AI_RESPONSE_HEADER}\n${AI_RESPONSE_INTRO}\n${AI_RESPONSE_BULLETS.map(b => `• ${b.label}: ${b.desc}`).join('\n')}`;

  const isPausedRef = useRef(isPaused);
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Main animation sequence controller
  useEffect(() => {
    let active = true;
    let timer: NodeJS.Timeout;

    const runSequence = async () => {
      if (!active) return;

      // 1. User Message
      setStage('user');
      setTypedCharCount(0);
      await new Promise(r => { timer = setTimeout(r, 1400); });
      if (!active || isPausedRef.current) return;

      // 2. Thinking State
      setStage('thinking');
      await new Promise(r => { timer = setTimeout(r, 1800); });
      if (!active || isPausedRef.current) return;

      // 3. Typing State
      setStage('typing');
    };

    runSequence();

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [replayTrigger]);

  // Character-by-character typing ticker
  useEffect(() => {
    if (stage !== 'typing' || isPaused) return;

    if (typedCharCount < fullTextToType.length) {
      const timeout = setTimeout(() => {
        setTypedCharCount(prev => prev + 2); // fast natural stream typing
      }, 16);
      return () => clearTimeout(timeout);
    } else {
      // Typing finished -> move to image reveal
      const timeout = setTimeout(() => {
        setStage('image');
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [stage, typedCharCount, isPaused, fullTextToType.length]);

  // Handle stage transitions after typing
  useEffect(() => {
    if (isPaused) return;
    let timer: NodeJS.Timeout;

    if (stage === 'image') {
      timer = setTimeout(() => {
        setStage('voice');
      }, 2200);
    } else if (stage === 'voice') {
      timer = setTimeout(() => {
        setStage('complete');
      }, 2600);
    } else if (stage === 'complete') {
      timer = setTimeout(() => {
        // Loop back to start
        setReplayTrigger(prev => prev + 1);
      }, 4000);
    }

    return () => clearTimeout(timer);
  }, [stage, isPaused]);

  const handleRestart = () => {
    setReplayTrigger(prev => prev + 1);
  };

  // Helper to slice text up to current character count
  const getVisibleText = () => {
    const sliced = fullTextToType.substring(0, typedCharCount);
    return sliced;
  };

  const isTypingDone = typedCharCount >= fullTextToType.length || stage === 'image' || stage === 'voice' || stage === 'complete';
  const showImage = stage === 'image' || stage === 'voice' || stage === 'complete';
  const showVoice = stage === 'voice' || stage === 'complete';

  return (
    <section
      id="live-preview"
      className="py-24 sm:py-32 relative overflow-hidden border-t border-b border-white/5 bg-black"
    >
      {/* Background ambient lighting subtle animated glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.03, 0.08, 0.03],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-white rounded-full blur-[170px] pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-zinc-300 font-semibold tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>LIVE AI EXPERIENCE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Watch Nexus AI Think.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-zinc-400 text-base sm:text-lg font-normal leading-relaxed"
          >
            See how Nexus AI writes, reasons, creates images and responds naturally in real time.
          </motion.p>
        </div>

        {/* Floating Glass Container - WOW Experience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative group"
        >
          {/* Subtle Outer Glow */}
          <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-b from-white/10 via-white/5 to-transparent blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-700 pointer-events-none" />

          {/* Floating Glass Container */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative bg-black/85 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-10 md:p-12 shadow-[0_30px_100px_rgba(0,0,0,0.95)] overflow-hidden space-y-8"
          >
            
            {/* Top Minimal Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5 text-xs text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="ml-2 font-mono text-[11px] text-zinc-500 tracking-wider">nexus_v4_core.stream</span>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="hover:text-white transition-colors flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono cursor-pointer"
                >
                  {isPaused ? <Play className="w-3 h-3 text-white fill-white" /> : <Pause className="w-3 h-3 text-white" />}
                  <span>{isPaused ? 'Resume' : 'Pause'}</span>
                </button>
                <button
                  onClick={handleRestart}
                  className="hover:text-white transition-colors flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono cursor-pointer"
                  title="Replay Experience"
                >
                  <RotateCcw className="w-3 h-3 text-white" />
                  <span>Replay</span>
                </button>
              </div>
            </div>

            {/* Conversation Flow (No chat bubbles, no profile pictures, no repeated AI logos) */}
            <div className="space-y-8 min-h-[380px] text-left">
              
              {/* 1. User Message */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-1.5"
              >
                <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                  User Prompt
                </div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white leading-snug">
                  "{USER_PROMPT_TEXT}"
                </div>
              </motion.div>

              {/* 2. Thinking State */}
              <AnimatePresence>
                {stage === 'thinking' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-3 py-2 text-zinc-400 font-mono text-sm"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '180ms' }} />
                      <span className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '360ms' }} />
                    </div>
                    <span className="text-zinc-300 font-sans text-sm tracking-wide">Nexus AI is reasoning...</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 3. AI Response Text (Formatted cleanly like ChatGPT) */}
              {(stage === 'typing' || isTypingDone) && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6 pt-2"
                >
                  {/* Large Heading */}
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                      {AI_RESPONSE_HEADER}
                    </h3>
                    <p className="text-zinc-300 text-base sm:text-lg font-normal leading-relaxed max-w-3xl">
                      {stage === 'typing' 
                        ? getVisibleText().split('\n')[1] || AI_RESPONSE_INTRO.substring(0, Math.max(0, typedCharCount - AI_RESPONSE_HEADER.length))
                        : AI_RESPONSE_INTRO}
                    </p>
                  </div>

                  {/* Bullet Points */}
                  <div className="space-y-3 pt-1">
                    {AI_RESPONSE_BULLETS.map((bullet, idx) => {
                      const visibleChars = getVisibleText();
                      const bulletText = `• ${bullet.label}: ${bullet.desc}`;
                      const isVisible = stage !== 'typing' || visibleChars.includes(bullet.label);

                      if (!isVisible) return null;

                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex items-start gap-3 text-sm sm:text-base leading-relaxed"
                        >
                          <span className="text-white font-bold text-lg leading-none mt-0.5">•</span>
                          <div className="text-zinc-300">
                            <strong className="text-white font-semibold mr-1.5">{bullet.label}:</strong>
                            <span>{bullet.desc}</span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* 4. Generated Image Preview */}
              <AnimatePresence>
                {showImage && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="pt-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
                      <span className="flex items-center gap-2">
                        <ImageIcon className="w-3.5 h-3.5 text-white" />
                        Generated Spatial Concept
                      </span>
                      <span className="text-[11px] text-zinc-500">Rendered in 0.74s • 3840 × 2160</span>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden border border-white/20 aspect-[21/9] sm:aspect-[16/7] group shadow-2xl">
                      <img
                        src={citySunsetImg}
                        alt="Futuristic AI Workspace"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 sm:p-6 flex items-end justify-between">
                        <span className="text-xs font-mono text-zinc-300 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                          3D Spatial Workstation Rendering
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 5. Voice Waveform Animation */}
              <AnimatePresence>
                {showVoice && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="pt-2 bg-zinc-900/60 border border-white/10 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        <Volume2 className="w-4 h-4 text-black" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white tracking-wide">
                          Neural Voice Synthesis
                        </div>
                        <div className="text-[11px] text-zinc-400 font-mono">
                          Nexus v4 Realtime Audio • 112ms Latency
                        </div>
                      </div>
                    </div>

                    {/* Waveform Equalizer Bars */}
                    <div className="flex-1 max-w-xs flex items-center gap-1 h-8 justify-end">
                      {[30, 85, 45, 95, 60, 100, 50, 90, 70, 40, 80, 100, 65, 35, 90, 55, 75, 40, 95, 60].map((h, i) => (
                        <motion.div
                          key={i}
                          animate={{
                            height: [`${Math.max(15, h * 0.3)}%`, `${h}%`, `${Math.max(15, h * 0.4)}%`],
                          }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            delay: i * 0.04,
                          }}
                          className="w-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* Bottom Progress Bar */}
            <div className="pt-2 flex items-center justify-between text-[11px] text-zinc-500 font-mono border-t border-white/5">
              <span>Status: {stage === 'complete' ? 'Looping Preview' : `Executing Stage [${stage.toUpperCase()}]`}</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-zinc-400">Live AI Studio Simulation</span>
              </div>
            </div>

          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};


