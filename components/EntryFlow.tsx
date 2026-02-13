"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ScreenState } from '../types';
import { Heart, Send } from 'lucide-react';
import { motion, Variants, animate, useMotionValue, useTransform } from 'framer-motion';

interface Props {
  currentState: ScreenState;
  setScreen: (state: ScreenState) => void;
  updateData: (key: string, value: any) => void;
}

// Mock Data for Reflections
const REFLECTIONS = [
  { text: "I feel lighter… like something lifted off my heart.", time: "2m ago" },
  { text: "I didn’t expect to cry, but I did.", time: "12m ago" },
  { text: "This felt peaceful. Not forced.", time: "45m ago" },
  { text: "I’ve never thought of love this way before.", time: "1h ago" },
  { text: "Finally, silence in the noise.", time: "2h ago" },
  { text: "A love that actually stays. Wow.", time: "3h ago" },
];

const LiveCounter = () => {
  const ref = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Simulate a live count fetching/updating from 0 to target
    const startCount = 24381; 
    
    const controls = animate(0, startCount, {
      duration: 2.5,
      ease: "easeOut",
      onUpdate(value) {
        node.textContent = Math.round(value).toLocaleString();
      },
    });

    return () => controls.stop();
  }, []);

  return (
    <div className="flex flex-col items-center gap-2 my-8">
       <div className="flex items-center gap-3">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"
          />
          <div className="text-[#D4A045] font-serif text-3xl md:text-4xl font-medium tracking-tight divine-text-glow">
              <span ref={ref}>0</span>
          </div>
       </div>
       <span className="text-[#8C7B75]/80 text-xs tracking-[0.2em] uppercase font-medium">
          people have experienced this moment
       </span>
    </div>
  );
};

const ReflectionsMarquee = () => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-10 overflow-hidden relative group">
      <div className="text-center mb-4">
          <span className="text-[#8C7B75]/60 text-xs italic font-serif">Real hearts. Real moments.</span>
      </div>
      
      {/* Gradient Masks for fading edges */}
      <div className="absolute left-0 top-0 bottom-0 w-12 md:w-24 z-10 bg-gradient-to-r from-[#FDFBF7] to-transparent pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-12 md:w-24 z-10 bg-gradient-to-l from-[#FDFBF7] to-transparent pointer-events-none"></div>

      <div className="flex overflow-hidden">
        {/* Doubled content for infinite loop, moving left to right (negative x to 0) */}
        <motion.div 
          className="flex gap-4 md:gap-6 px-4"
          initial={{ x: "-50%" }}
          animate={{ x: "0%" }}
          transition={{ 
            duration: 40, 
            ease: "linear", 
            repeat: Infinity 
          }}
          style={{ width: "max-content" }}
        >
          {/* We duplicate the array to ensure smooth seamless looping */}
          {[...REFLECTIONS, ...REFLECTIONS].map((item, i) => (
             <motion.div 
                key={i}
                whileHover={{ scale: 1.02, y: -2 }}
                className="w-64 md:w-72 flex-shrink-0 bg-[#FDFBF7]/60 backdrop-blur-sm border border-[#E6B65C]/20 rounded-2xl p-5 shadow-[0_2px_15px_rgba(230,182,92,0.05)] flex flex-col justify-between group/card hover:bg-white/80 transition-all duration-300"
             >
                <p className="text-[#3E2E28] font-serif text-lg leading-snug italic mb-3 opacity-90">
                  "{item.text}"
                </p>
                <div className="flex justify-between items-center border-t border-[#E6B65C]/10 pt-3">
                   <span className="text-[#8C7B75]/60 text-[10px] uppercase tracking-wider">Anonymous</span>
                   <span className="text-[#D4A045]/60 text-[10px]">{item.time}</span>
                </div>
             </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export const EntryFlow: React.FC<Props> = ({ currentState, setScreen, updateData }) => {
  const [gratitudeText, setGratitudeText] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Screen 3 Auto-progress
  useEffect(() => {
    if (currentState === ScreenState.MESSAGE_SENT) {
      const timer = setTimeout(() => {
        setScreen(ScreenState.INVITATION);
      }, 5000); 
      return () => clearTimeout(timer);
    }
  }, [currentState, setScreen]);

  const handleGratitudeSubmit = () => {
    if (!gratitudeText.trim()) return;
    setIsSending(true);
    setTimeout(() => {
      updateData('gratitudeMessage', gratitudeText);
      setIsSending(false);
      setScreen(ScreenState.MESSAGE_SENT);
    }, 1500);
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } },
    exit: { opacity: 0, y: -20, filter: "blur(10px)", transition: { duration: 0.8 } }
  };

  if (currentState === ScreenState.ENTRY) {
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex flex-col items-center justify-center h-full w-full relative z-10"
      >
        <div className="w-full max-w-5xl mx-auto px-6 flex flex-col items-center">
            
            {/* Header Section */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-center mb-6"
            >
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#3E2E28] mb-4 tracking-tight leading-[1.1] font-serif">
                Before you ever searched for Him...
                </h1>
                <p className="text-[#D4A045] text-xl md:text-2xl italic divine-text-glow font-serif">
                He was already loving you.
                </p>
            </motion.div>

            {/* Subtext */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="text-center text-stone-600 mb-8 max-w-lg font-light text-base md:text-lg leading-relaxed"
            >
                Not the kind of love that fades. Not the kind that leaves. <span className="text-[#B08038] font-medium">The kind that waits.</span>
            </motion.div>

            {/* Live Counter */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.8 }}
            >
                <LiveCounter />
            </motion.div>

            {/* Reflections Marquee */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="w-full"
            >
                <ReflectionsMarquee />
            </motion.div>
            
            {/* CTA */}
            <motion.div 
            className="flex flex-col gap-5 w-full max-w-sm mt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 1 }}
            >
            <motion.button
                onClick={() => setScreen(ScreenState.GRATITUDE_COMPOSE)}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden bg-gradient-to-br from-[#E6B65C] to-[#D4A045] text-white py-5 px-8 rounded-full text-lg font-serif tracking-wide shadow-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(230,182,92,0.4)]"
            >
                {/* Shimmer Overlay */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-sacred-shimmer pointer-events-none"></div>
                
                {/* Bloom effect on hover */}
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md"></div>
                
                <span className="flex items-center justify-center gap-3 relative z-10 font-medium">
                    <Heart size={20} className="fill-current text-[#FFF0F0]" />
                    Send Him a Message
                </span>
            </motion.button>
            </motion.div>
        </div>
      </motion.div>
    );
  }

  if (currentState === ScreenState.GRATITUDE_COMPOSE) {
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex flex-col items-center justify-center h-full w-full px-6 max-w-2xl mx-auto z-10 relative"
      >
        <motion.label 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="block text-2xl md:text-4xl font-serif text-[#3E2E28] mb-8 text-center leading-relaxed"
        >
          What has His love carried you through?
        </motion.label>
        
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full group"
        >
          {/* Subtle back glow for input */}
          <div className={`absolute -inset-1 bg-gradient-to-r from-[#E6B65C]/20 to-[#FFF0F0]/50 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-1000`}></div>
          
          {isSending ? (
             <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-64 flex items-center justify-center"
             >
                <div className="text-[#D4A045] font-serif italic text-xl animate-pulse">
                   Carrying your words...
                </div>
             </motion.div>
          ) : (
            <textarea
              autoFocus
              value={gratitudeText}
              onChange={(e) => setGratitudeText(e.target.value)}
              placeholder="Thank You for staying with me when I felt alone..."
              className="sacred-input relative w-full h-64 bg-white/50 backdrop-blur-md rounded-xl p-8 text-xl md:text-2xl font-serif text-[#3E2E28] placeholder-[#8C7B75]/40 
              outline-none
              caret-[#E6B65C] resize-none leading-relaxed"
            />
          )}
        </motion.div>

        {!isSending && (
            <div className="flex flex-col items-center w-full">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-[#8C7B75] text-sm mt-6 mb-8 italic"
              >
                There is no perfect wording. Just speak from your heart.
              </motion.p>
              
              <motion.button
                onClick={handleGratitudeSubmit}
                disabled={!gratitudeText.trim()}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative overflow-hidden bg-gradient-to-br from-[#E6B65C] to-[#D4A045] text-white py-4 px-12 rounded-full text-lg font-serif tracking-wide shadow-lg transition-all duration-300
                    ${!gratitudeText.trim() ? 'opacity-50 grayscale cursor-not-allowed' : 'opacity-100 hover:shadow-[0_0_20px_rgba(230,182,92,0.4)]'}
                `}
              >
                {/* Shimmer only when active */}
                {gratitudeText.trim() && (
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-sacred-shimmer pointer-events-none"></div>
                )}
                
                <span className="flex items-center gap-3 relative z-10 font-medium">
                  Send My Gratitude <Send size={18} />
                </span>
              </motion.button>
            </div>
        )}
      </motion.div>
    );
  }

  if (currentState === ScreenState.MESSAGE_SENT) {
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)", transition: { duration: 1.5 } }}
        className="flex flex-col items-center justify-center h-full text-center px-6 z-10 relative"
      >
        <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: -50, opacity: 0 }} // Float up and away
            transition={{ duration: 3, ease: "easeOut" }}
            className="mb-8"
        >
          <div className="w-24 h-24 bg-gradient-to-tr from-[#FFF0F0] to-white rounded-full flex items-center justify-center mx-auto shadow-inner border border-white/50">
            <Send className="text-[#E6B65C]" size={32} />
          </div>
        </motion.div>
        
        <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1.5 }}
            className="text-3xl md:text-4xl font-serif text-[#3E2E28] mb-6 max-w-xl leading-snug divine-text-glow"
        >
          Nothing spoken in love is ever unheard.
        </motion.h2>
        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1.5 }}
            className="text-[#8C7B75] font-light text-lg"
        >
          Your gratitude rises like light.
        </motion.p>
        
        <motion.button 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          onClick={() => setScreen(ScreenState.INVITATION)}
          className="mt-12 text-[#D4A045]/80 text-sm tracking-widest uppercase hover:text-[#D4A045] transition-colors"
        >
          Continue
        </motion.button>
      </motion.div>
    );
  }

  return null;
};