import React from 'react';
import { motion } from 'motion/react';
import { NexusLogo } from './NexusLogo';
import { Twitter, Instagram, Youtube, Github, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onOpenAbout?: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenContact: () => void;
  onOpenTryNexus?: () => void;
  onScrollToSection?: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAbout,
  onOpenPrivacy,
  onOpenTerms,
  onOpenContact,
  onOpenTryNexus,
  onScrollToSection
}) => {
  const handleLinkClick = (action: () => void) => {
    action();
  };

  return (
    <footer className="border-t border-white/10 bg-black text-zinc-400 text-sm py-16 sm:py-20 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[250px] bg-white/[0.012] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 space-y-16">
        
        {/* Top Grid: Left Logo/Tagline, Center Product & Company, Right Follow & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 text-left">
          
          {/* Left Column (Brand) - 4 cols on lg */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <NexusLogo className="w-8 h-8 text-white" />
              <span className="text-white font-extrabold tracking-wider text-lg">
                Nexus AI
              </span>
            </div>
            <p className="text-zinc-400 text-sm font-normal max-w-sm leading-relaxed">
              The Future of Intelligent Conversations.
            </p>
          </div>

          {/* Center Product & Company - 4 cols on lg */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            
            {/* Product Column */}
            <div className="space-y-4">
              <h4 className="text-white font-semibold text-sm tracking-wide">
                Product
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <button
                    onClick={() => onScrollToSection?.('features-section')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onScrollToSection?.('download')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Download
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenTryNexus?.()}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    AI Models
                  </button>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="space-y-4">
              <h4 className="text-white font-semibold text-sm tracking-wide">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <button
                    onClick={() => onOpenAbout?.()}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleLinkClick(onOpenContact)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleLinkClick(onOpenPrivacy)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleLinkClick(onOpenTerms)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Terms of Service
                  </button>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column (Follow & Contact) - 4 cols on lg */}
          <div className="md:col-span-4 space-y-6">
            
            {/* Follow Section */}
            <div className="space-y-3">
              <h4 className="text-white font-semibold text-sm tracking-wide">
                Follow Nexus AI
              </h4>
              <div className="flex flex-wrap gap-4 text-xs sm:text-sm">
                <a
                  href="https://www.instagram.com/maisarmirhoon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Twitter className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  <span>X (Twitter)</span>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Youtube className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  <span>YouTube</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Direct Contact Info */}
            <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
              <h5 className="text-white font-semibold">Contact</h5>
              <div className="flex items-center gap-2 text-zinc-400">
                <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                <span>Phone:</span>
                <a href="tel:+919220324482" className="text-zinc-300 hover:text-white transition-colors">
                  +919220324482
                </a>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Mail className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                <span>Email:</span>
                <a href="mailto:ssah73587@gmail.com" className="text-zinc-300 hover:text-white transition-colors">
                  ssah73587@gmail.com
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Line Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© 2026 Nexus AI. All rights reserved.</p>
          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-600">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
            <span>Systems Normal • Version 4.2</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

