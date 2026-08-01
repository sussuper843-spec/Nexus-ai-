import React, { useState, useEffect } from 'react';
import { Navbar } from './.../Navbar';
import { Hero } from './.../Hero';
import { LivePreview } from './.../LivePreview';
import { Features } from './.../Features';
import { WhyNexus } from './.../WhyNexus';
import { AppShowcase } from './.../AppShowcase';
import { DownloadSection } from './.../DownloadSection';
import { TrustSection } from './.../TrustSection';
import { Footer } from './.../Footer';
import { MouseCursorGlow } from './.../MouseCursorGlow';
import { ScrollProgress } from './.../ScrollProgress';
import { LoadingScreen } from './.../LoadingScreen';

import { AboutModal } from './.../AboutModal';
import { PricingModal } from './.../PricingModal';
import { TryNexusModal } from './.../TryNexusModal';
import { LegalModals } from './.../LegalModals';

export default function App() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [tryNexusOpen, setTryNexusOpen] = useState(false);
  const [playgroundPrompt, setPlaygroundPrompt] = useState('');
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | 'contact' | null>(null);

  // Command + K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setTryNexusOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenTryNexusWithPrompt = (prompt: string) => {
    setPlaygroundPrompt(prompt);
    setTryNexusOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-['Manrope',sans-serif] relative overflow-x-hidden">
      
      {/* 1. Initial Launch Screen */}
      <LoadingScreen />

      {/* 2. Top Scroll Progress Line */}
      <ScrollProgress />

      {/* 3. Dynamic Desktop Mouse Glow & Follower */}
      <MouseCursorGlow />

      {/* Top Fixed Navbar */}
      <Navbar
        onOpenAbout={() => setAboutOpen(true)}
        onOpenPricing={() => setPricingOpen(true)}
        onOpenTryNexus={() => {
          setPlaygroundPrompt('');
          setTryNexusOpen(true);
        }}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Page Flow */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenTryNexus={() => {
            setPlaygroundPrompt('');
            setTryNexusOpen(true);
          }}
          onScrollToDownload={() => handleScrollToSection('download')}
        />

        {/* Live AI Preview */}
        <LivePreview />

        {/* Features Section */}
        <Features onOpenTryNexusWithPrompt={handleOpenTryNexusWithPrompt} />

        {/* Why Nexus AI Section */}
        <WhyNexus />

        {/* App Showcase Carousel */}
        <AppShowcase />

        {/* Download Section */}
        <DownloadSection
          onOpenTryNexus={() => {
            setPlaygroundPrompt('');
            setTryNexusOpen(true);
          }}
        />

        {/* Built for the Future Trust Section */}
        <TrustSection />
      </main>

      {/* Premium Footer */}
      <Footer
        onOpenAbout={() => setAboutOpen(true)}
        onOpenPrivacy={() => setLegalType('privacy')}
        onOpenTerms={() => setLegalType('terms')}
        onOpenContact={() => setLegalType('contact')}
        onOpenTryNexus={() => {
          setPlaygroundPrompt('');
          setTryNexusOpen(true);
        }}
        onScrollToSection={handleScrollToSection}
      />

      {/* Overlays and Modals */}
      <AboutModal
        isOpen={aboutOpen}
        onClose={() => setAboutOpen(false)}
        onOpenTryNexus={() => {
          setAboutOpen(false);
          setPlaygroundPrompt('');
          setTryNexusOpen(true);
        }}
      />

      <PricingModal
        isOpen={pricingOpen}
        onClose={() => setPricingOpen(false)}
      />

      <TryNexusModal
        isOpen={tryNexusOpen}
        onClose={() => setTryNexusOpen(false)}
        initialPrompt={playgroundPrompt}
      />

      <LegalModals
        activeType={legalType}
        onClose={() => setLegalType(null)}
      />

      {/* Floating Keyboard Shortcut Hint (Desktop) */}
      <div className="fixed bottom-6 right-6 z-40 hidden lg:flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-full text-[11px] text-zinc-400 font-mono shadow-xl">
        <span className="bg-white/10 px-1.5 py-0.5 rounded text-white text-[10px]">⌘K</span>
        <span>Quick Nexus AI Studio</span>
      </div>

    </div>
  );
}

