import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, QrCode, Smartphone, Globe, Monitor, Apple, Check } from 'lucide-react';

interface DownloadSectionProps {
  onOpenTryNexus: () => void;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({ onOpenTryNexus }) => {
  const [showQrModal, setShowQrModal] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState<string | null>(null);

  const handleDownloadClick = (platform: string, comingSoon?: boolean) => {
    if (comingSoon) return;
    setDownloadStarted(platform);
    setTimeout(() => {
      setDownloadStarted(null);
    }, 3000);
  };

  return (
    <motion.section
      id="download"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-28 sm:py-36 relative border-t border-white/5 bg-black"
    >
      
      {/* Subtle background illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-white/[0.02] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10 text-center space-y-12">
        
        {/* Large Heading */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-zinc-500"
          >
            Cross-Platform Availability
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight"
          >
            Download Nexus AI.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-zinc-400 text-base sm:text-lg font-light"
          >
            Seamlessly synchronized across native mobile, desktop runtimes, and high-performance web.
          </motion.p>
        </div>

        {/* Buttons Grid */}
        <div className="flex flex-wrap items-center justify-center gap-4 max-w-3xl mx-auto">
          
          {/* Android Button (Available) */}
          <motion.button
            onClick={() => handleDownloadClick('Android')}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="group relative px-8 py-4 rounded-full bg-white text-black font-semibold text-sm sm:text-base transition-colors duration-300 hover:bg-zinc-100 shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_45px_rgba(255,255,255,0.45)] flex items-center gap-3 cursor-pointer"
          >
            <Smartphone className="w-5 h-5 text-black" />
            <span>{downloadStarted === 'Android' ? 'Downloading APK...' : 'Android'}</span>
            {downloadStarted === 'Android' ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <ArrowUpRight className="w-4 h-4 text-black opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            )}
          </motion.button>

          {/* Web Button (Available) */}
          <motion.button
            onClick={onOpenTryNexus}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="group relative px-8 py-4 rounded-full bg-white text-black font-semibold text-sm sm:text-base transition-colors duration-300 hover:bg-zinc-100 shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_45px_rgba(255,255,255,0.45)] flex items-center gap-3 cursor-pointer"
          >
            <Globe className="w-5 h-5 text-black" />
            <span>Launch Web</span>
            <ArrowUpRight className="w-4 h-4 text-black opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>

          {/* Windows (Coming Soon) */}
          <div className="px-7 py-4 rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 font-medium text-sm sm:text-base flex items-center gap-2.5 cursor-not-allowed">
            <Monitor className="w-5 h-5 text-zinc-500" />
            <span>Windows</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
              Coming Soon
            </span>
          </div>

          {/* iOS (Coming Soon) */}
          <div className="px-7 py-4 rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 font-medium text-sm sm:text-base flex items-center gap-2.5 cursor-not-allowed">
            <Apple className="w-5 h-5 text-zinc-500" />
            <span>iOS</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
              Coming Soon
            </span>
          </div>

        </div>

        {/* QR Code Option Trigger */}
        <div className="pt-6">
          <motion.button
            onClick={() => setShowQrModal(!showQrModal)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <QrCode className="w-4 h-4" />
            <span>Scan QR Code to install on mobile</span>
          </motion.button>

          <AnimatePresence>
            {showQrModal && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 p-6 rounded-3xl bg-zinc-950 border border-white/15 max-w-xs mx-auto space-y-3 shadow-2xl"
              >
                <div className="w-40 h-40 mx-auto bg-white p-3 rounded-2xl flex items-center justify-center">
                  {/* SVG Stylized Clean QR code */}
                  <svg viewBox="0 0 100 100" className="w-full h-full text-black fill-current">
                    <path d="M0,0 h35 v35 h-35 z M5,5 v25 h25 v-25 z M10,10 h15 v15 h-15 z" />
                    <path d="M65,0 h35 v35 h-35 z M70,5 v25 h25 v-25 z M75,10 h15 v15 h-15 z" />
                    <path d="M0,65 h35 v35 h-35 z M5,70 v25 h25 v-25 z M10,75 h15 v15 h-15 z" />
                    <rect x="45" y="10" width="10" height="25" />
                    <rect x="10" y="45" width="25" height="10" />
                    <rect x="45" y="45" width="10" height="10" />
                    <rect x="65" y="45" width="25" height="10" />
                    <rect x="45" y="65" width="10" height="25" />
                    <rect x="65" y="65" width="10" height="10" />
                    <rect x="80" y="80" width="10" height="10" />
                  </svg>
                </div>
                <p className="text-xs text-zinc-400">
                  Point your phone camera to download Nexus AI instant APK.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </motion.section>
  );
};

