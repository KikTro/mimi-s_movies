'use client';

import { useState, useEffect } from 'react';
import { useUserStore } from '@/store/useUserStore';
import { 
  Settings, 
  Sliders, 
  Trash2, 
  Check, 
  Languages,
  Heart,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SettingsPage() {
  const [mounted, setMounted] = useState(false);
  const { clearMyList, clearContinueWatching } = useUserStore();
  
  // Settings Options
  const [subtitleSize, setSubtitleSize] = useState('medium');
  const [subtitleColor, setSubtitleColor] = useState('yellow');
  
  // Alert Statuses
  const [alertText, setAlertText] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'info'>('success');

  useEffect(() => {
    setMounted(true);
  }, []);

  const triggerAlert = (text: string, type: 'success' | 'info' = 'success') => {
    setAlertText(text);
    setAlertType(type);
    setTimeout(() => {
      setAlertText('');
    }, 2000);
  };

  const handleClearWatchlist = () => {
    if (confirm('Are you sure you want to clear your watchlist? This cannot be undone.')) {
      clearMyList();
      triggerAlert('Your watchlist has been cleared!', 'success');
    }
  };

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear your "Continue Watching" history? This cannot be undone.')) {
      clearContinueWatching();
      triggerAlert('Your watch history has been reset!', 'success');
    }
  };

  const handleLoveBurst = (e: React.MouseEvent) => {
    const xPercentage = (e.clientX / (typeof window !== 'undefined' ? window.innerWidth : 1)) * 100;
    const event = new CustomEvent('love-burst', {
      detail: { x: xPercentage }
    });
    window.dispatchEvent(event);
    triggerAlert('Love burst sent to your screen! 💖', 'success');
  };

  if (!mounted) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--color-kik-bg)] pb-20 pt-8 md:pt-12 select-none">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
        {/* Title */}
        <div className="flex items-center gap-3.5 mb-10">
          <Settings className="w-8 h-8 text-white" />
          <h1 className="text-3xl font-black text-white tracking-tight select-text">Settings</h1>
        </div>

        {/* Global Floating Toast Alert */}
        <AnimatePresence>
          {alertText && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className={`fixed bottom-8 right-8 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl border backdrop-blur-2xl shadow-2xl ${
                alertType === 'success'
                  ? 'bg-white text-black border-white/10'
                  : 'bg-white/10 border-white/10 text-white'
              }`}
            >
              <Check className="w-4 h-4 flex-shrink-0" />
              <span className="text-xs font-black uppercase tracking-wider">{alertText}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col gap-8">
          
          {/* 1. Subtitle Configuration */}
          <section className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl transition-all duration-300 hover:border-white/20">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2.5">
              <Languages className="w-5 h-5 text-white" /> Captions & Subtitles
            </h2>
            
            <div className="flex flex-col gap-6">
              {/* Text Size */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-semibold text-white">Subtitle Text Size</span>
                  <span className="text-xs text-gray-400 mt-1">Adjust captions readability scaling.</span>
                </div>
                <div className="flex gap-2 bg-black/40 p-1 rounded-xl border border-white/5 self-start md:self-auto">
                  {['small', 'medium', 'large'].map((size) => (
                    <button
                      key={size}
                      onClick={() => {
                        setSubtitleSize(size);
                        triggerAlert(`Subtitle size set to ${size}!`, 'info');
                      }}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                        subtitleSize === size
                          ? 'bg-white text-black shadow-lg font-extrabold'
                          : 'bg-white/5 text-white/50 border border-white/5 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Caption Style Theme */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-white/5 pt-6">
                <div>
                  <span className="block text-sm font-semibold text-white">Caption Theme Color</span>
                  <span className="text-xs text-gray-400 mt-1">Select text colors to fit readability contrast.</span>
                </div>
                <div className="flex gap-2 bg-black/40 p-1 rounded-xl border border-white/5 self-start md:self-auto">
                  {['white', 'yellow', 'cyan'].map((color) => (
                    <button
                      key={color}
                      onClick={() => {
                        setSubtitleColor(color);
                        triggerAlert(`Captions set to ${color} theme!`, 'info');
                      }}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                        subtitleColor === color
                          ? 'bg-white text-black shadow-lg font-extrabold'
                          : 'bg-white/5 text-white/50 border border-white/5 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 2. Privacy & Storage Management */}
          <section className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl transition-all duration-300 hover:border-white/20">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2.5">
              <Sliders className="w-5 h-5 text-white" /> Cache & Storage
            </h2>
            
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-red-500/5 rounded-2xl border border-red-500/10">
                <div>
                  <span className="block text-sm font-bold text-red-400">Clear Watch History</span>
                  <span className="text-xs text-gray-400 mt-0.5">Clears items saved inside your "Continue Watching" row.</span>
                </div>
                <button
                  onClick={handleClearHistory}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Reset History
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-red-500/5 rounded-2xl border border-red-500/10">
                <div>
                  <span className="block text-sm font-bold text-red-400">Reset Saved Watchlist</span>
                  <span className="text-xs text-gray-400 mt-0.5">Deletes all items bookmarked in your My List collection.</span>
                </div>
                <button
                  onClick={handleClearWatchlist}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Reset Watchlist
                </button>
              </div>
            </div>
          </section>

          {/* 3. A Gift of Love Card */}
          <section className="bg-gradient-to-br from-pink-950/40 via-purple-950/30 to-black/20 backdrop-blur-2xl border border-pink-500/20 rounded-3xl p-6 md:p-8 shadow-[0_20px_50px_rgba(236,72,153,0.15)] relative overflow-hidden group transition-all duration-500 hover:border-pink-500/30">
            {/* Shimmer Ambient Gradient behind */}
            <div className="absolute -top-1/4 -right-1/4 w-80 h-80 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-pink-500/15 transition-all duration-700 animate-pulse" />
            
            <h2 className="text-xl font-black text-white mb-4 flex items-center gap-2.5 tracking-tight">
              <Heart className="w-5.5 h-5.5 text-pink-500 fill-pink-500 animate-pulse" /> A Gift of Love to My Mimi, Shirsa
            </h2>
            
            <p className="text-sm text-pink-100/80 leading-relaxed max-w-xl mb-6">
              This little cinematic world is made with absolute adoration and love by your forever boy. This place is yours, now and always. No ads, no subscriptions, no payments—just endless movies, cozy cuddles, and a small token of my heart to yours.
            </p>

            <div className="flex flex-col md:flex-row gap-8 items-center border-t border-pink-500/10 pt-6 mt-2">
              {/* Romantic Illustration */}
              <div className="relative w-40 h-40 bg-pink-950/20 p-1.5 rounded-2xl shadow-xl flex-shrink-0 overflow-hidden border border-pink-500/20 select-none flex items-center justify-center">
                <img 
                  src="/love_illustration.png" 
                  alt="Love Illustration" 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>

              {/* Interactive buttons and copy */}
              <div className="flex-1 flex flex-col gap-4 w-full">
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-pink-300 uppercase tracking-widest flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-pink-400" /> Made for Shirsa, by her forever
                  </span>
                  <span className="text-sm font-medium text-pink-100/70">
                    Press the button below to trigger a romantic shower of floating pink hearts across your entire screen!
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-1">
                  <button 
                    onClick={handleLoveBurst}
                    className="px-8 py-3.5 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 active:scale-95 text-xs font-black text-white rounded-xl transition-all shadow-lg shadow-pink-500/25 flex items-center justify-center gap-2.5 cursor-pointer uppercase tracking-widest"
                  >
                    <Heart className="w-4 h-4 fill-white" /> Send a Kiss / Love Burst! 💖
                  </button>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
