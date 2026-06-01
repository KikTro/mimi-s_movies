'use client';

import { useState, useEffect } from 'react';
import { Heart, X, Sparkles, MessageCircleHeart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const romanticNotes = [
  "You are the prettiest, most wonderful girl in the entire universe! 🌸",
  "My heart beats at 24 frames per second for you, Shirsa! 🎬",
  "A million stars in the sky, but you're my only spotlight! ✨",
  "I love you past the end credits, forever and always! 💖",
  "This little cinema corner is all yours, made by your forever boy. 🧸",
  "To my favorite movie, my favorite song, and my favorite person! ❤️",
  "You are my absolute happy ending, Mimi. Happy streaming! 🍿",
  "Every movie is better when I'm cuddling with you! 🌹"
];

export default function LoveWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);
  const [wiggle, setWiggle] = useState(false);

  useEffect(() => {
    // Periodically wiggle the heart to draw playful attention
    const interval = setInterval(() => {
      setWiggle(true);
      setTimeout(() => setWiggle(false), 1000);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const triggerLoveBurst = (e: React.MouseEvent) => {
    // Get click location relative to screen width to center the hearts burst
    const xPercentage = (e.clientX / (typeof window !== 'undefined' ? window.innerWidth : 1)) * 100;
    
    const event = new CustomEvent('love-burst', {
      detail: { x: xPercentage }
    });
    window.dispatchEvent(event);
  };

  const handleNextNote = (e: React.MouseEvent) => {
    triggerLoveBurst(e);
    setNoteIndex((prev) => (prev + 1) % romanticNotes.length);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90] select-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 26 }}
            className="absolute bottom-20 right-0 w-80 sm:w-96 glass-card p-6 rounded-3xl shadow-[0_20px_50px_rgba(236,72,153,0.25)] border border-pink-500/20 backdrop-blur-2xl text-white select-text"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-pink-500/10 pb-4 mb-4 select-none">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
                <span className="text-sm font-black uppercase tracking-wider text-pink-200">A Message for Mimi</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-xl transition-colors cursor-pointer text-pink-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Note Content */}
            <div className="py-2 min-h-[90px] flex items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={noteIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="font-medium text-white/95 text-base sm:text-lg leading-relaxed select-text italic font-serif"
                >
                  "{romanticNotes[noteIndex]}"
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-6 flex flex-col gap-2.5 select-none">
              <button
                onClick={handleNextNote}
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 active:scale-98 text-xs font-black uppercase tracking-widest text-white rounded-2xl shadow-lg shadow-pink-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white" /> Next Sweet Note!
              </button>
              
              <button
                onClick={triggerLoveBurst}
                className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest text-pink-300 rounded-xl transition-all border border-pink-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Shower Screen with Hearts ❤️
              </button>
            </div>

            {/* Subtext */}
            <span className="block text-[8px] text-pink-400/40 text-center mt-4 font-bold select-none">
              MADE WITH PURE LOVE BY YOUR FOREVER BOY
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <motion.button
        onClick={(e) => {
          setIsOpen(!isOpen);
          triggerLoveBurst(e);
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className={`w-14 h-14 rounded-full bg-gradient-to-tr from-pink-500 via-rose-500 to-fuchsia-500 flex items-center justify-center text-white shadow-[0_8px_30px_rgba(236,72,153,0.4)] cursor-pointer hover:shadow-[0_8px_30px_rgba(236,72,153,0.65)] transition-all ${
          wiggle ? 'animate-[bounce_1s_infinite]' : ''
        }`}
        title="A Message for Mimi 💖"
      >
        <Heart className="w-7 h-7 fill-white text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.2)]" />
      </motion.button>
    </div>
  );
}
