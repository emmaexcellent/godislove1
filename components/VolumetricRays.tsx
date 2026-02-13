"use client";

import React from 'react';
import { motion } from 'framer-motion';

export const VolumetricRays: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Ray 1 - Warm White */}
      <motion.div 
        initial={{ rotate: -15, opacity: 0 }}
        animate={{ rotate: -10, opacity: 0.3 }}
        transition={{ duration: 12, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        className="absolute -top-1/2 left-1/4 w-96 h-[200vh] bg-gradient-to-b from-white/20 to-transparent blur-3xl transform origin-top"
      />
      {/* Ray 2 - Soft Gold */}
      <motion.div 
        initial={{ rotate: 15, opacity: 0 }}
        animate={{ rotate: 20, opacity: 0.25 }}
        transition={{ duration: 18, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 1 }}
        className="absolute -top-1/2 right-1/4 w-[500px] h-[200vh] bg-gradient-to-b from-[#E6B65C]/20 to-transparent blur-3xl transform origin-top"
      />
      {/* Ray 3 - Gentle Rose Hint */}
      <motion.div 
        initial={{ rotate: 0, opacity: 0 }}
        animate={{ rotate: 5, opacity: 0.15 }}
        transition={{ duration: 25, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: 2 }}
        className="absolute -top-1/2 left-1/2 w-[400px] h-[200vh] bg-gradient-to-b from-[#FFF0F0]/30 to-transparent blur-3xl transform origin-top"
      />
      
      {/* Bottom Glow - Warm Ambient */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-1/2 left-0 right-0 h-[80vh] bg-gradient-to-t from-[#E6B65C]/15 to-transparent blur-3xl"
      />
    </div>
  );
};