import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Send,
  Play,
  Pause,
  Copy,
  Check
} from 'lucide-react';
import { citySunsetImg } from '../data/nexusData';
import { NexusLogo } from './NexusLogo';

interface Message {
  id: string;
  sender: 'user' | 'nexus';
  text: string;
  timestamp: string;
  mediaUrl?: string;
  codeSnippet?: string;
  voiceAudio?: boolean;
}

interface TryNexusModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

export const TryNexusModal: React.FC<TryNexusModalProps> = ({
  isOpen,
  onClose,
  initialPrompt = '',
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'nexus',
      text: 'Welcome to Nexus AI Playground. I am your multimodal companion for writing, coding, creative generation, and voice synthesis. How can I assist you today?',
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState(initialPrompt);
  const [isTyping, setIsTyping] = useState(false);
  const [activeMode, setActiveMode] = useState<'chat' | 'image' | 'code' | 'voice'>('chat');
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialPrompt && isOpen) {
      setInput(initialPrompt);
    }
  }, [initialPrompt, isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsgText = input.trim();
    const userMsg: Message = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate intelligent Nexus AI Multimodal Response
    setTimeout(() => {
      let nexusResponse: Message;

      const lower = userMsgText.toLowerCase();

      if (lower.includes('image') || lower.includes('city') || lower.includes('sunset') || lower.includes('create') || activeMode === 'image') {
        nexusResponse = {
          id: 'nexus-' + Date.now(),
          sender: 'nexus',
          text: `✨ Generating photorealistic 8K asset for prompt: "${userMsgText}"`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          mediaUrl: citySunsetImg
        };
      } else if (lower.includes('code') || lower.includes('rust') || lower.includes('python') || lower.includes('function') || activeMode === 'code') {
        nexusResponse = {
          id: 'nexus-' + Date.now(),
          sender: 'nexus',
          text: `⚡ High-performance polyglot synthesis complete:`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          codeSnippet: `// Nexus Polyglot Code Synthesis\nexport async function nexusComputePipeline(data: Record<string, unknown>) {\n  const startTime = performance.now();\n  // Zero-allocation async stream routing\n  const result = await Promise.all([\n    nexusAI.reason({ context: data }),\n    nexusAI.verify()\n  ]);\n  return { result, latencyMs: performance.now() - startTime };\n}`
        };
      } else if (activeMode === 'voice') {
        nexusResponse = {
          id: 'nexus-' + Date.now(),
          sender: 'nexus',
          text: `🎙️ Voice stream synthesized (108ms latency): "I have processed your query with active inflection."`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          voiceAudio: true
        };
      } else {
        nexusResponse = {
          id: 'nexus-' + Date.now(),
          sender: 'nexus',
          text: `I have analyzed your request regarding "${userMsgText}". With Nexus AI's sub-100ms reasoning model, we achieve high accuracy, deep context retention, and zero cognitive friction. How would you like to refine or extend this concept?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }

      setMessages((prev) => [...prev, nexusResponse]);
      setIsTyping(false);
    }, 1100);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-zinc-950 border border-white/15 rounded-3xl w-full max-w-4xl h-[85vh] flex flex-col relative shadow-2xl overflow-hidden text-left"
          >
            
            {/* Playground Top Bar */}
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/60">
              <div className="flex items-center gap-3">
                <NexusLogo className="w-7 h-7 text-white" />
                <div>
                  <div className="font-bold text-white text-sm flex items-center gap-2">
                    Nexus AI Interactive Studio
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="text-[10px] text-zinc-400 font-mono">v4.0 Multimodal Pipeline</div>
                </div>
              </div>

              {/* Mode Switcher */}
              <div className="hidden sm:flex items-center gap-1 bg-zinc-900 p-1 rounded-full border border-white/10 text-xs text-zinc-400">
                <button
                  onClick={() => setActiveMode('chat')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeMode === 'chat' ? 'bg-white text-black font-semibold' : 'hover:text-white'
                  }`}
                >
                  Chat
                </button>
                <button
                  onClick={() => setActiveMode('image')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeMode === 'image' ? 'bg-white text-black font-semibold' : 'hover:text-white'
                  }`}
                >
                  Image Director
                </button>
                <button
                  onClick={() => setActiveMode('code')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeMode === 'code' ? 'bg-white text-black font-semibold' : 'hover:text-white'
                  }`}
                >
                  Code IDE
                </button>
                <button
                  onClick={() => setActiveMode('voice')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeMode === 'voice' ? 'bg-white text-black font-semibold' : 'hover:text-white'
                  }`}
                >
                  Voice Call
                </button>
              </div>

              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-zinc-400 hover:text-white p-2 rounded-full border border-white/10 hover:border-white/30 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Conversation Stream */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'nexus' && (
                    <NexusLogo className="w-6 h-6 text-white shrink-0 mt-1" />
                  )}

                  <div
                    className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed space-y-3 ${
                      msg.sender === 'user'
                        ? 'bg-zinc-800 text-white rounded-tr-xs border border-white/10'
                        : 'bg-zinc-900 text-zinc-200 rounded-tl-xs border border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] text-zinc-400 border-b border-white/5 pb-1">
                      <span className="font-semibold text-zinc-300">
                        {msg.sender === 'user' ? 'You' : 'Nexus AI'}
                      </span>
                      <span>{msg.timestamp}</span>
                    </div>

                    <p>{msg.text}</p>

                    {/* Rendered image if present */}
                    {msg.mediaUrl && (
                      <div className="relative rounded-xl overflow-hidden border border-white/15 aspect-[16/9] mt-2">
                        <img
                          src={msg.mediaUrl}
                          alt="Generated AI Preview"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Rendered code snippet */}
                    {msg.codeSnippet && (
                      <div className="relative bg-black rounded-xl p-3 font-mono text-xs text-zinc-300 border border-white/10 overflow-x-auto">
                        <button
                          onClick={() => handleCopy(msg.codeSnippet!, msg.id)}
                          className="absolute top-2 right-2 text-zinc-400 hover:text-white p-1 rounded bg-zinc-800 cursor-pointer"
                        >
                          {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <pre>{msg.codeSnippet}</pre>
                      </div>
                    )}

                    {/* Voice player if present */}
                    {msg.voiceAudio && (
                      <div className="bg-black/60 p-3 rounded-xl border border-white/10 flex items-center gap-3">
                        <button
                          onClick={() => setIsVoiceActive(!isVoiceActive)}
                          className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold cursor-pointer"
                        >
                          {isVoiceActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-black" />}
                        </button>
                        <div className="flex-1 flex items-center gap-1 h-5">
                          {[40, 70, 30, 90, 60, 100, 50, 80].map((h, i) => (
                            <div
                              key={i}
                              className={`w-1 rounded-full ${isVoiceActive ? 'bg-white animate-pulse' : 'bg-zinc-700'}`}
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-zinc-800 text-zinc-300 font-bold text-xs flex items-center justify-center shrink-0 mt-1">
                      U
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
                  <div className="w-2 h-2 rounded-full bg-white animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-white animate-bounce delay-100" />
                  <div className="w-2 h-2 rounded-full bg-white animate-bounce delay-200" />
                  <span>Nexus AI reasoning...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-4 border-t border-white/10 bg-black">
              <form onSubmit={handleSend} className="bg-zinc-900 border border-white/15 rounded-full p-2 pl-5 flex items-center gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Nexus AI to write code, design an image, or summarize a topic..."
                  className="bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none flex-1"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={!input.trim() || isTyping}
                  className="bg-white text-black hover:bg-zinc-100 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all disabled:opacity-40 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  <span>Send</span>
                  <Send className="w-3.5 h-3.5" />
                </motion.button>
              </form>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

