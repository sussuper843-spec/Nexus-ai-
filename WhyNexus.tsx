import React from 'react';
import { motion } from 'motion/react';
import { WHY_POINTS } from '../data/nexusData';
import { Zap, ShieldCheck } from 'lucide-react';

export const WhyNexus: React.FC = () => {
  return (
    <motion.section
      id="about-section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-28 sm:py-36 relative border-t border-white/5 bg-black"
    >
      
      {/* Background radial ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-white/[0.012] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Large Section Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-20 sm:mb-28">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-zinc-500"
          >
            Uncompromising Standards
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white"
          >
            Why Nexus AI?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-zinc-400 text-base sm:text-lg font-light leading-relaxed"
          >
            We stripped away the noise, bloat, and lag of traditional AI interfaces to engineer a calm, instant, and deeply capable companion.
          </motion.p>
        </div>

        {/* Three Columns Grid with Generous Spacing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 lg:gap-16">
          {WHY_POINTS.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="space-y-6 text-left group p-8 rounded-3xl bg-zinc-950/60 border border-white/5 hover:border-white/20 transition-colors duration-300 shadow-lg hover:shadow-[0_20px_40px_rgba(255,255,255,0.05)] cursor-default"
            >
              {/* Metric header pill */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-3xl font-extrabold text-white tracking-tight">
                  {point.metric}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                  {point.metricLabel}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white group-hover:text-zinc-100 transition-colors">
                  {point.title}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  {point.subtitle}
                </p>
              </div>

              {/* Body Description */}
              <p className="text-zinc-400 text-sm leading-relaxed font-normal">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Subtle Bottom Trust Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 text-zinc-500 text-xs text-center sm:text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span>Zero Data Monitization • 100% User Owned Context</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white">
              <Zap className="w-4 h-4" />
            </div>
            <span>Sub-100ms Inference Pipeline</span>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
};

