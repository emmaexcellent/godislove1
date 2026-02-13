"use client";

import React, { useState } from 'react';
import { ScreenState, ScriptureSlide } from '../types';
import { ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  currentState: ScreenState;
  setScreen: (state: ScreenState) => void;
  updateData: (key: string, value: any) => void;
}

const SCRIPTURES: ScriptureSlide[] = [
  {
    reference: "Romans 3:23",
    text: "For all have sinned and fall short of the glory of God.",
    explanation: "We have all wandered. But love never stopped searching. Falling short does not mean falling beyond love.",
  },
  {
    reference: "John 3:16",
    text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    explanation: "This was never about punishment. It was always about rescue. God didn't wait for you to be perfect; He loved you enough to bridge the gap Himself.",
  },
  {
    reference: "Luke 15:7",
    text: "I tell you that in the same way there will be more rejoicing in heaven over one sinner who repents than over ninety-nine righteous persons who do not need to repent.",
    explanation: "Your return isn't a burden. It's the biggest celebration in Heaven.",
  },
  {
    reference: "Romans 10:9",
    text: "If you declare with your mouth, “Jesus is Lord,” and believe in your heart that God raised him from the dead, you will be saved.",
    explanation: "Faith is not perfection. It is trust. This is not about religion. It is about returning to Love.",
  }
];

export const ConversionFlow: React.FC<Props> = ({ currentState, setScreen, updateData }) => {
  const [slideIndex, setSlideIndex] = useState(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.2 } },
    exit: { opacity: 0, transition: { duration: 0.8 } }
  };

  // Screen 4: Invitation (Twilight Background)
  if (currentState === ScreenState.INVITATION) {
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex flex-col items-center justify-center h-full text-center px-6 max-w-3xl mx-auto z-10 relative text-[#FDFBF7]"
      >
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.5, delay: 0.2 }}
        >
            <h2 className="text-4xl md:text-6xl font-serif mb-8 text-[#FDFBF7] leading-tight divine-text-glow">
              Love always gives first.
            </h2>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#E6B65C]/50 to-transparent mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl text-[#FDFBF7]/80 font-light mb-6 max-w-xl mx-auto">
              He gave Himself completely — not to control you... but to bring you home.
            </p>
            <p className="text-lg text-[#E6B65C]/80 font-serif italic mb-16">
              And love only asks for one thing in return — your heart.
            </p>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="flex flex-col gap-6 w-full max-w-xs"
        >
          {/* Invitation Button */}
          <motion.button
            onClick={() => setScreen(ScreenState.REPENTANCE)}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden bg-gradient-to-br from-[#E6B65C] to-[#D4A045] text-white py-4 px-8 rounded-full text-lg font-serif font-bold shadow-[0_0_30px_rgba(230,182,92,0.3)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(230,182,92,0.5)]"
          >
            {/* Shimmer */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-sacred-shimmer pointer-events-none"></div>
            
            <span className="relative z-10">I want to respond to that love</span>
          </motion.button>
          
          <button className="text-[#8C7B75] hover:text-[#B09F99] text-sm tracking-widest uppercase transition-colors duration-300">
            I need time
          </button>
        </motion.div>
      </motion.div>
    );
  }

  // Screen 5: Guided Repentance
  if (currentState === ScreenState.REPENTANCE) {
    const currentSlide = SCRIPTURES[slideIndex];
    const isLastSlide = slideIndex === SCRIPTURES.length - 1;

    const nextSlide = () => {
      if (isLastSlide) {
        setScreen(ScreenState.CONFESSION);
      } else {
        setSlideIndex(prev => prev + 1);
      }
    };

    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex flex-col items-center justify-center h-full w-full px-6 z-10 relative"
      >
        <motion.div 
            key={slideIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl bg-[#1C1917]/50 backdrop-blur-xl p-8 md:p-14 rounded-3xl shadow-2xl border border-[#E6B65C]/10 min-h-[450px] flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-center mb-8">
              <div className="text-[#E6B65C]/80 font-bold tracking-[0.2em] text-xs uppercase">
                Step {slideIndex + 1} of {SCRIPTURES.length}
              </div>
              <div className="text-[#8C7B75] text-xs tracking-widest uppercase">
                Take your time
              </div>
            </div>
            
            <h3 className="text-2xl md:text-3xl font-serif text-[#FDFBF7] mb-6 leading-relaxed divine-text-glow">
              "{currentSlide.text}"
            </h3>
            
            <p className="text-right text-[#E6B65C]/60 italic mb-10 font-serif text-sm tracking-wide">
                — {currentSlide.reference}
            </p>
            
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#E6B65C]/30 to-transparent mb-10"></div>
            
            <p className="text-lg text-[#FDFBF7]/80 leading-relaxed font-light">
              {currentSlide.explanation}
            </p>
          </div>
          
          <div className="mt-12 flex justify-between items-center">
            <span className="text-[#8C7B75] text-sm italic">Breathe. You are safe here.</span>
            <motion.button
              onClick={nextSlide}
              whileHover={{ x: 5 }}
              className="text-[#E6B65C] hover:text-[#FFD700] py-3 px-6 rounded-full font-medium transition-all flex items-center gap-3 group text-lg"
            >
              {isLastSlide ? "Yes, I believe" : "Next"}
              <div className="p-2 rounded-full bg-white/5 group-hover:bg-[#E6B65C]/20 transition-colors">
                 <ChevronRight size={20} />
              </div>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  // Screen 6: Confession
  if (currentState === ScreenState.CONFESSION) {
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit={{ opacity: 0, scale: 1.2, filter: "brightness(2)", transition: { duration: 1 } }}
        className="flex flex-col items-center justify-center h-full text-center px-6 max-w-4xl mx-auto fade-in z-10 relative"
      >
        <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-sm text-[#E6B65C]/80 font-bold mb-12 uppercase tracking-[0.3em]"
        >
          Say this with me — slowly
        </motion.h2>
        
        <div className="relative mb-16">
            <div className="absolute -inset-10 bg-[#E6B65C]/5 blur-3xl rounded-full"></div>
            <p className="relative text-2xl md:text-4xl font-serif text-[#FDFBF7] leading-relaxed drop-shadow-lg max-w-3xl mx-auto">
                "Jesus, I believe You loved me before I understood love. I believe You gave Yourself for me. Today, I return my heart to You. Teach me to walk in Your love."
            </p>
        </div>

        <motion.div className="flex flex-col items-center gap-4">
          <motion.button
            onClick={() => {
              updateData('conversionTimestamp', new Date().toISOString());
              setScreen(ScreenState.CELEBRATION);
            }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden bg-gradient-to-br from-[#E6B65C] to-[#D4A045] text-white py-5 px-12 rounded-full text-xl font-serif font-bold shadow-[0_0_50px_rgba(230,182,92,0.3)] hover:shadow-[0_0_80px_rgba(230,182,92,0.6)] transition-all duration-300"
          >
             {/* Shimmer */}
             <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-sacred-shimmer pointer-events-none"></div>
             
             <span className="flex items-center gap-3 relative z-10">
                <Check size={24} />
                I have said this
             </span>
          </motion.button>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="text-[#8C7B75] text-sm italic"
          >
            Even if your voice trembled — it was heard.
          </motion.p>
        </motion.div>
      </motion.div>
    );
  }

  return null;
};