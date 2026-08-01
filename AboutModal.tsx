import React from 'react';
import { X, Sparkles, Cpu, ShieldCheck, Layers, ArrowUpRight } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTryNexus: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, onOpenTryNexus }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-6 animate-in fade-in duration-200">
      <div className="bg-zinc-950 border border-white/15 rounded-3xl p-8 sm:p-10 max-w-2xl w-full relative space-y-8 shadow-2xl text-left max-h-[90vh] overflow-y-auto">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2 rounded-full border border-white/10 hover:border-white/30 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>The Nexus AI Manifesto</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Redefining Human-AI Collaboration.
          </h2>
        </div>

        {/* Manifesto Content */}
        <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed font-light">
          <p>
            Nexus AI was born from a singular obsession: to create an AI platform that feels like an extension of human thought rather than an external software utility.
          </p>
          <p>
            Traditional AI interfaces are cluttered with unnecessary sidebars, promotional popups, and artificial friction. Nexus AI is built on quiet luxury design principles—combining pure black aesthetics, sub-100ms inference pipelines, and persistent context vaults.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-zinc-900 border border-white/10 space-y-2">
            <Cpu className="w-5 h-5 text-white" />
            <h4 className="font-bold text-white text-sm">Bimodal Core</h4>
            <p className="text-xs text-zinc-400">Integrated text, voice, vision, and code processing in one unified stream.</p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-900 border border-white/10 space-y-2">
            <ShieldCheck className="w-5 h-5 text-white" />
            <h4 className="font-bold text-white text-sm">Privacy Vault</h4>
            <p className="text-xs text-zinc-400">End-to-end encrypted local state memory that never trains public models.</p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-900 border border-white/10 space-y-2">
            <Layers className="w-5 h-5 text-white" />
            <h4 className="font-bold text-white text-sm">Zero Latency</h4>
            <p className="text-xs text-zinc-400">Sub-100ms first token streaming across global edge datacenters.</p>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-4 flex items-center justify-between border-t border-white/10">
          <span className="text-xs text-zinc-500 font-mono">Nexus AI Architecture v4.0</span>
          <button
            onClick={() => {
              onClose();
              onOpenTryNexus();
            }}
            className="bg-white text-black hover:bg-zinc-200 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all"
          >
            <span>Launch Playground</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
