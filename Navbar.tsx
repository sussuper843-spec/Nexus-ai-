import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { NexusLogo } from './NexusLogo';

interface NavbarProps {
  onOpenAbout: () => void;
  onOpenPricing: () => void;
  onOpenTryNexus: () => void;
  onScrollToSection: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAbout,
  onOpenPricing,
  onOpenTryNexus,
  onScrollToSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.9)]'
          : 'bg-transparent py-5.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Left: Official Nexus AI Logo (No white circle) */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-3 group text-left focus:outline-none cursor-pointer"
        >
          <NexusLogo className="w-8 h-8 text-white transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(255,255,255,0.3)] shrink-0" />
          <div className="flex items-center leading-none">
            <span className="font-extrabold tracking-wider text-xl text-white group-hover:text-zinc-200 transition-colors">
              Nexus<span className="text-zinc-400 font-light ml-0.5">AI</span>
            </span>
          </div>
        </motion.button>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide font-medium text-zinc-400">
          <motion.button
            onClick={() => onScrollToSection('features')}
            whileHover={{ y: -1, color: '#ffffff' }}
            transition={{ duration: 0.2 }}
            className="transition-colors py-1 cursor-pointer"
          >
            Features
          </motion.button>
          <motion.button
            onClick={onOpenAbout}
            whileHover={{ y: -1, color: '#ffffff' }}
            transition={{ duration: 0.2 }}
            className="transition-colors py-1 cursor-pointer"
          >
            About
          </motion.button>
          <motion.button
            onClick={onOpenPricing}
            whileHover={{ y: -1, color: '#ffffff' }}
            transition={{ duration: 0.2 }}
            className="transition-colors py-1 flex items-center gap-1.5 cursor-pointer"
          >
            <span>Pricing</span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
              Coming Soon
            </span>
          </motion.button>
        </nav>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center gap-4">
          <motion.button
            onClick={onOpenTryNexus}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white px-4.5 py-2.5 rounded-full border border-white/10 hover:border-white/30 transition-colors bg-white/[0.03] hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>Launch App</span>
          </motion.button>

          <motion.button
            onClick={() => onScrollToSection('download')}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-zinc-100 px-5 py-2.5 rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:shadow-[0_0_40px_rgba(255,255,255,0.45)] flex items-center gap-1.5 cursor-pointer"
          >
            <span>Download</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>

        {/* Mobile menu trigger */}
        <motion.button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          whileTap={{ scale: 0.95 }}
          className="md:hidden text-zinc-400 hover:text-white p-2 rounded-lg border border-white/10 bg-white/5 cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </motion.button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-black/95 backdrop-blur-2xl border-b border-white/10 px-6 py-6 space-y-4 overflow-hidden"
          >
            <div className="flex flex-col gap-4 font-medium text-zinc-300 text-base">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onScrollToSection('features');
                }}
                className="text-left py-2 hover:text-white transition-colors border-b border-white/5"
              >
                Features
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAbout();
                }}
                className="text-left py-2 hover:text-white transition-colors border-b border-white/5"
              >
                About
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPricing();
                }}
                className="text-left py-2 hover:text-white transition-colors border-b border-white/5 flex items-center justify-between"
              >
                <span>Pricing</span>
                <span className="text-[10px] uppercase font-semibold text-zinc-400 bg-white/10 px-2 py-0.5 rounded-full">
                  Coming Soon
                </span>
              </button>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTryNexus();
                }}
                className="w-full py-3 rounded-full border border-white/20 text-white font-medium text-sm flex items-center justify-center gap-2 bg-white/5"
              >
                <Sparkles className="w-4 h-4" />
                Launch App
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onScrollToSection('download');
                }}
                className="w-full py-3 rounded-full bg-white text-black font-semibold text-sm flex items-center justify-center gap-1.5"
              >
                Download App
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};


