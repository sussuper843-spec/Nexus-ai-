import React, { useState } from 'react';
import { X, Check, Sparkles, Send } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (!isOpen) return null;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-6 animate-in fade-in duration-200">
      <div className="bg-zinc-950 border border-white/15 rounded-3xl p-8 sm:p-10 max-w-3xl w-full relative space-y-8 shadow-2xl text-left max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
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
            <span>Pricing & Tiers</span>
            <span className="text-[10px] uppercase font-bold text-zinc-400 bg-white/10 px-2 py-0.5 rounded-full ml-1">
              Coming Soon
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Transparent, Simple Pricing.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Nexus AI will be available with free baseline tier, plus Pro and Enterprise plans for power users.
          </p>
        </div>

        {/* Upcoming Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          
          {/* Pro Plan */}
          <div className="p-6 rounded-3xl bg-zinc-900/60 border border-white/15 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xl text-white">Nexus Pro</h3>
              <span className="text-xs uppercase tracking-wider font-semibold text-zinc-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                Coming Q3
              </span>
            </div>
            <p className="text-xs text-zinc-400">For creators, developers, and power professionals.</p>
            <ul className="space-y-2 text-xs text-zinc-300 pt-2">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-white" /> Unlimited 8K Image Director synthesis</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-white" /> Real-time low-latency voice call mode</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-white" /> 2,000,000 token repository code context</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-white" /> Encrypted Smart Memory Vault</li>
            </ul>
          </div>

          {/* Enterprise Plan */}
          <div className="p-6 rounded-3xl bg-zinc-900/60 border border-white/15 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xl text-white">Nexus Enterprise</h3>
              <span className="text-xs uppercase tracking-wider font-semibold text-zinc-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                Custom VPC
              </span>
            </div>
            <p className="text-xs text-zinc-400">Dedicated compute, SOC2 compliance, & custom SLAs.</p>
            <ul className="space-y-2 text-xs text-zinc-300 pt-2">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-white" /> Self-hosted on-prem / private cloud</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-white" /> Fine-tuned proprietary model weights</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-white" /> 24/7 dedicated engineering support</li>
            </ul>
          </div>

        </div>

        {/* Waitlist Subscription */}
        <div className="bg-black border border-white/10 rounded-2xl p-6 space-y-3">
          <h4 className="font-bold text-white text-sm">Join the Pro Waitlist for 3 Months Free</h4>
          {subscribed ? (
            <div className="text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>You are on the Nexus Pro VIP waitlist! We will notify you first.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="bg-zinc-900 border border-white/10 rounded-full px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white flex-1"
              />
              <button
                type="submit"
                className="bg-white text-black hover:bg-zinc-200 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <span>Notify Me</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
