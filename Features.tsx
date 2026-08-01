import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Palette,
  Mic,
  Globe,
  Code,
  FileText,
  ArrowRight,
  X,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { FEATURE_ITEMS } from '../data/nexusData';
import { FeatureItem } from '../types';

const ICON_MAP: Record<string, React.ReactNode> = {
  Brain: <Brain className="w-6 h-6 text-white" />,
  Palette: <Palette className="w-6 h-6 text-white" />,
  Mic: <Mic className="w-6 h-6 text-white" />,
  Globe: <Globe className="w-6 h-6 text-white" />,
  Code: <Code className="w-6 h-6 text-white" />,
  FileText: <FileText className="w-6 h-6 text-white" />,
};

interface FeaturesProps {
  onOpenTryNexusWithPrompt?: (prompt: string) => void;
}

export const Features: React.FC<FeaturesProps> = ({ onOpenTryNexusWithPrompt }) => {
  const [activeFeatureModal, setActiveFeatureModal] = useState<FeatureItem | null>(null);

  return (
    <motion.section
      id="features"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-28 sm:py-36 relative overflow-hidden bg-black text-white"
    >
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.012] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Title Header */}
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-20 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-white/80" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-300">
              POWERFUL FEATURES
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
          >
            Everything You Need.<br />
            <span className="text-zinc-400">One AI.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-zinc-400 text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Nexus AI combines the most powerful AI capabilities into one simple, beautiful experience.
          </motion.p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FEATURE_ITEMS.map((feature, idx) => {
            const icon = ICON_MAP[feature.iconName] || <Sparkles className="w-6 h-6 text-white" />;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveFeatureModal(feature)}
                className="group relative rounded-3xl bg-zinc-950/80 border border-white/10 p-8 sm:p-10 flex flex-col justify-between hover:border-white/30 transition-colors duration-300 cursor-pointer shadow-lg hover:shadow-[0_20px_50px_rgba(255,255,255,0.08)] backdrop-blur-xl"
              >
                {/* Top Row: Icon & Tag */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300">
                      <div className="group-hover:[&_svg]:text-black transition-colors">
                        {icon}
                      </div>
                    </div>
                    {feature.tag && (
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                        {feature.tag}
                      </span>
                    )}
                  </div>

                  {/* Title & Short Description */}
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-zinc-100 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-normal">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Action Hint */}
                <div className="pt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 group-hover:text-white transition-colors">
                  <span>Explore Feature</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Feature Detail Overlay Modal */}
      <AnimatePresence>
        {activeFeatureModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-zinc-950 border border-white/20 rounded-3xl p-8 max-w-xl w-full relative space-y-6 shadow-2xl text-left"
            >
              <button
                onClick={() => setActiveFeatureModal(null)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2 rounded-full border border-white/10 hover:border-white/30 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                  Nexus AI Architecture
                </span>
                <h3 className="text-3xl font-extrabold text-white">
                  {activeFeatureModal.title}
                </h3>
                <p className="text-zinc-400 text-sm">
                  {activeFeatureModal.detailedContent?.subtitle}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <span className="text-xs font-semibold text-white uppercase tracking-wider">
                  Key Innovations
                </span>
                <ul className="space-y-2.5 text-sm text-zinc-300">
                  {activeFeatureModal.detailedContent?.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeFeatureModal.detailedContent?.samplePrompt && (
                <div className="bg-zinc-900/80 border border-white/10 p-4 rounded-2xl space-y-2">
                  <span className="text-[10px] uppercase font-bold text-zinc-500">
                    Sample Prompt
                  </span>
                  <p className="text-xs text-zinc-200 font-mono">
                    "{activeFeatureModal.detailedContent.samplePrompt}"
                  </p>
                </div>
              )}

              <div className="pt-2 flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    const prompt = activeFeatureModal.detailedContent?.samplePrompt || '';
                    setActiveFeatureModal(null);
                    if (onOpenTryNexusWithPrompt) {
                      onOpenTryNexusWithPrompt(prompt);
                    }
                  }}
                  className="flex-1 bg-white text-black hover:bg-zinc-100 py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  <Sparkles className="w-4 h-4" />
                  Try this feature in Playground
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};


