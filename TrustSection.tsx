import React from 'react';
import { motion } from 'motion/react';
import { Lock, Zap, Brain, Globe } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const trustItems = [
    {
      icon: Lock,
      emoji: '🔒',
      title: 'Privacy First',
      description: 'Your conversations stay yours.'
    },
    {
      icon: Zap,
      emoji: '⚡',
      title: 'Lightning Fast',
      description: 'Optimized for instant responses.'
    },
    {
      icon: Brain,
      emoji: '🧠',
      title: 'Intelligent by Design',
      description: 'Natural, human-like AI interactions.'
    },
    {
      icon: Globe,
      emoji: '🌍',
      title: 'Available Everywhere',
      description: 'Web, Android and future platforms.'
    }
  ];

  return (
    <section className="py-24 sm:py-32 relative border-t border-white/5 bg-black text-white overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-white/[0.015] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white"
          >
            Built for the Future.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-zinc-400 text-base sm:text-lg font-normal leading-relaxed"
          >
            Designed with privacy, speed and intelligence at its core.
          </motion.p>
        </div>

        {/* Four Premium Trust Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {trustItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative bg-zinc-950/80 border border-white/10 hover:border-white/25 rounded-3xl p-8 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_20px_40px_rgba(255,255,255,0.05)] text-left flex flex-col justify-between space-y-6 cursor-default"
              >
                {/* Header Icon */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white text-xl group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-xl select-none opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.emoji}
                  </span>
                </div>

                {/* Text Content */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-zinc-100 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
