"use client";

import React, { useState, useRef } from 'react';
import { ScreenState } from '../types';
import { 
  Instagram, MessageCircle, Copy, Check, 
  Download, Facebook, Twitter, Link as LinkIcon, ArrowRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  currentState: ScreenState;
  setScreen: (state: ScreenState) => void;
  updateData: (key: string, value: any) => void;
  userTestimony?: string;
}

export const CelebrationFlow: React.FC<Props> = ({ currentState, setScreen, updateData }) => {
  const [expressionText, setExpressionText] = useState('');
  const [shareText, setShareText] = useState(
    "I found something deeper than romance today —\nI found a love that restores."
  );
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const SITE_URL = "https://godislove.app";

  const triggerConfetti = () => {
    setShowConfetti(false);
    setTimeout(() => setShowConfetti(true), 10);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleExpressionSubmit = () => {
    updateData('testimony', expressionText);
    
    // Construct the share text based on user input
    let newShareText = "";
    if (expressionText.trim()) {
      newShareText = `"${expressionText}"\n\nI found a love that restores.`;
    } else {
      newShareText = "I found something deeper than romance today —\nI found a love that restores.";
    }
    setShareText(newShareText);
    setScreen(ScreenState.TESTIMONY_SHARE);
  };

  const handleCopyLink = () => {
    const fullText = `${shareText}\n\nExperience it here: ${SITE_URL}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    showToast("Copied to clipboard");
    triggerConfetti();
    setTimeout(() => setCopied(false), 2000);
  };

  const shareToPlatform = (platform: 'whatsapp' | 'twitter' | 'facebook') => {
    const encodedText = encodeURIComponent(shareText);
    const encodedUrl = encodeURIComponent(SITE_URL);
    let url = '';

    switch (platform) {
      case 'whatsapp':
        url = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
        break;
      case 'facebook':
        // FB mostly just takes the URL
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
    }
    
    window.open(url, '_blank', 'noopener,noreferrer');
    triggerConfetti();
    showToast("Thank you for sharing love.");
  };

  const generateAndDownloadImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Background: Cream -> Gold -> Rose Gradient
    const grad = ctx.createLinearGradient(0, 0, 1080, 1920);
    grad.addColorStop(0, '#FDFBF7');    // Cream
    grad.addColorStop(0.4, '#F9EDC3');  // Warm Gold
    grad.addColorStop(1, '#FFF0F0');    // Soft Rose
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1920);

    // 2. Sacred Border
    ctx.strokeStyle = 'rgba(230, 182, 92, 0.4)';
    ctx.lineWidth = 20;
    ctx.strokeRect(50, 50, 980, 1820);

    // 3. Main Text (Wrapped)
    ctx.fillStyle = '#3E2E28'; // Warm dark stone
    // Fallback to serif if Playfair isn't fully loaded, but usually it is by now
    ctx.font = 'italic 70px "Playfair Display", serif'; 
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const words = shareText.split(/\s+/); // Split by any whitespace
    let line = '';
    const lines = [];
    const maxWidth = 800;
    const lineHeight = 100;

    // Simple word wrap
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        lines.push(line);
        line = words[n] + ' ';
      } else {
        line = testLine;
      }
    }
    lines.push(line);

    // Draw lines centered vertically
    let startY = 960 - ((lines.length * lineHeight) / 2);
    lines.forEach((l) => {
      ctx.fillText(l.trim(), 540, startY);
      startY += lineHeight;
    });

    // 4. Footer Logo
    ctx.font = 'bold 40px "Inter", sans-serif';
    ctx.fillStyle = '#D4A045'; // Accent Gold
    ctx.fillText('godislove.app', 540, 1750);
    
    ctx.font = '30px "Inter", sans-serif';
    ctx.fillStyle = '#8C7B75';
    ctx.fillText('A journey of return', 540, 1800);

    // 5. Download
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'godislove-story.png';
      link.href = dataUrl;
      link.click();
      triggerConfetti();
      showToast("Image downloaded");
    } catch (e) {
      console.error("Canvas export failed", e);
      showToast("Could not generate image");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.5 } },
  };

  // Screen 7: Celebration Animation (Welcome Home)
  if (currentState === ScreenState.CELEBRATION) {
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center justify-center h-full text-center px-6 relative z-10 overflow-hidden"
      >
        {/* Golden Bloom Effect */}
        <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 0.6 }}
            transition={{ duration: 4, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
           <div className="w-[100vmax] h-[100vmax] bg-gradient-radial from-[#F9EDC3] via-transparent to-transparent opacity-80"></div>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1.5 }}
        >
            <h1 className="text-5xl md:text-8xl font-serif text-[#3E2E28] mb-6 tracking-tight drop-shadow-sm leading-none divine-text-glow">
            Welcome Home.
            </h1>
            <p className="text-2xl md:text-3xl text-[#8C7B75] font-light mb-16">
            Heaven rejoices when love is received.
            </p>

            <motion.button
            onClick={() => setScreen(ScreenState.EXPRESSION)}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden bg-white/90 backdrop-blur text-[#D4A045] py-5 px-12 rounded-full text-xl font-bold shadow-2xl border border-[#E6B65C]/20 hover:bg-white transition-all z-20"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[#F9EDC3]/50 to-transparent -translate-x-full animate-sacred-shimmer pointer-events-none"></div>
              <span className="relative z-10">Share This Joy</span>
            </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  // Screen 8: Expression (How do you feel?)
  if (currentState === ScreenState.EXPRESSION) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center justify-center h-full w-full px-6 max-w-2xl mx-auto z-10 relative"
      >
        <h2 className="text-3xl md:text-5xl font-serif text-[#3E2E28] mb-8 text-center leading-relaxed divine-text-glow">
          How does your heart feel right now?
        </h2>
        
        <div className="w-full bg-white/40 backdrop-blur-md border border-white/60 rounded-3xl p-1 shadow-[0_0_30px_rgba(230,182,92,0.1)] mb-8 group transition-all hover:bg-white/60">
            <textarea
                autoFocus
                value={expressionText}
                onChange={(e) => setExpressionText(e.target.value)}
                placeholder="I feel peace... I feel found..."
                className="w-full h-48 bg-transparent rounded-2xl p-6 text-xl md:text-2xl font-serif text-[#3E2E28] placeholder-[#8C7B75]/40 outline-none resize-none leading-relaxed text-center"
            />
        </div>

        <motion.button
            onClick={handleExpressionSubmit}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden bg-[#1C1917] text-[#FDFBF7] py-4 px-10 rounded-full text-lg font-medium shadow-xl hover:shadow-2xl transition-all flex items-center gap-3"
        >
            {/* Shimmer */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-sacred-shimmer pointer-events-none"></div>
            
            <span className="relative z-10 flex items-center gap-2">
               {expressionText.trim() ? "Create My Share Card" : "Continue"} <ArrowRight size={18} />
            </span>
        </motion.button>
        
        {!expressionText.trim() && (
             <p className="mt-6 text-[#8C7B75] text-sm italic">
                (You can skip this if words haven't come yet)
             </p>
        )}
      </motion.div>
    );
  }

  // Screen 9: Functional Share Interface
  if (currentState === ScreenState.TESTIMONY_SHARE) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center justify-center min-h-full py-10 px-6 w-full max-w-lg mx-auto z-10 relative overflow-y-auto text-[#3E2E28]"
      >
        <h2 className="text-4xl font-serif text-[#3E2E28] mb-8 text-center divine-text-glow">
          Share This Joy
        </h2>

        {/* Editable Share Card */}
        <div className="w-full bg-white/40 backdrop-blur-md border border-white/60 rounded-3xl p-1 shadow-[0_0_40px_rgba(230,182,92,0.15)] mb-10 group transition-all hover:bg-white/50">
          <div className="relative p-6 md:p-8">
             <label className="block text-xs font-bold text-[#D4A045] uppercase tracking-wider mb-4 opacity-70">
                Your Message (Editable)
             </label>
             <textarea
                value={shareText}
                onChange={(e) => setShareText(e.target.value)}
                className="w-full bg-transparent text-2xl font-serif text-[#3E2E28] placeholder-[#8C7B75]/40 outline-none resize-none leading-relaxed text-center h-48"
             />
             <div className="mt-4 pt-4 border-t border-[#D4A045]/20 flex justify-center">
                <span className="text-[#D4A045] font-semibold text-sm">
                   godislove.app
                </span>
             </div>
          </div>
        </div>

        {/* Primary Share Actions */}
        <div className="grid grid-cols-4 gap-4 w-full mb-10">
           <ShareButton 
             icon={<MessageCircle size={24} />} 
             label="WhatsApp" 
             onClick={() => shareToPlatform('whatsapp')} 
             color="bg-green-100 text-green-700 hover:bg-green-200" 
             delay={0}
           />
           <ShareButton 
             icon={<Twitter size={24} />} 
             label="X" 
             onClick={() => shareToPlatform('twitter')} 
             color="bg-slate-100 text-slate-700 hover:bg-slate-200" 
             delay={1}
           />
           <ShareButton 
             icon={<Facebook size={24} />} 
             label="Facebook" 
             onClick={() => shareToPlatform('facebook')} 
             color="bg-blue-100 text-blue-700 hover:bg-blue-200" 
             delay={2}
           />
           <ShareButton 
             icon={copied ? <Check size={24} /> : <LinkIcon size={24} />} 
             label="Copy Link" 
             onClick={handleCopyLink} 
             color="bg-amber-100 text-amber-800 hover:bg-amber-200" 
             delay={3}
           />
        </div>

        {/* Instagram/Image Generation Section */}
        <div className="w-full flex flex-col gap-3">
            <button
              onClick={generateAndDownloadImage}
              className="group relative overflow-hidden w-full bg-[#1C1917] text-[#FDFBF7] py-4 rounded-xl font-medium shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3"
            >
              {/* Shimmer */}
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-sacred-shimmer pointer-events-none"></div>
              
              <Instagram size={20} className="text-[#E6B65C]" />
              <span>Download Story Image</span>
              <Download size={16} className="opacity-50" />
            </button>
            
            <button 
              onClick={handleCopyLink} // Usually just copying caption/link is what's needed for Insta
              className="text-[#8C7B75] text-sm hover:text-[#3E2E28] transition-colors py-2 flex items-center justify-center gap-2"
            >
              <Copy size={14} /> Copy Caption for Instagram
            </button>
        </div>

        {/* Restart */}
        <button 
          onClick={() => setScreen(ScreenState.ENTRY)}
          className="mt-12 text-[#D4A045]/60 text-xs tracking-[0.3em] uppercase hover:text-[#D4A045] transition-colors"
        >
          Start Over
        </button>

        {/* Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#3E2E28] text-[#FDFBF7] px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 text-sm font-medium"
            >
              <div className="w-2 h-2 bg-[#E6B65C] rounded-full animate-pulse"></div>
              {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Golden Dust Confetti Burst */}
        <AnimatePresence>
            {showConfetti && <ConfettiBurst />}
        </AnimatePresence>
      </motion.div>
    );
  }

  return null;
};

// Helper Subcomponent for Buttons
const ShareButton = ({ icon, label, onClick, color, delay }: any) => (
  <motion.button
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 0.1 * delay, duration: 0.5 }}
    onClick={onClick}
    className={`flex flex-col items-center gap-2 group`}
  >
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md transition-all duration-300 transform group-hover:-translate-y-1 group-hover:shadow-lg ${color}`}>
       {icon}
    </div>
    <span className="text-[10px] uppercase tracking-wider text-[#8C7B75] font-bold opacity-70 group-hover:opacity-100 transition-opacity">
      {label}
    </span>
  </motion.button>
);

const ConfettiBurst = () => {
  // Generate subtle golden dust particles
  const particles = Array.from({ length: 40 }).map((_, i) => {
    const angle = Math.random() * 360; // Spread all around
    // Variance in distance
    const velocity = Math.random() * 200 + 50; 
    return {
      id: i,
      angle: angle * (Math.PI / 180),
      velocity,
      size: Math.random() * 3 + 1, // Small particles (1px to 4px)
      // Warm golden palette
      color: ['#E6B65C', '#F9EDC3', '#D4A045', '#FFF0F0'][Math.floor(Math.random() * 4)],
      delay: Math.random() * 0.2 // Slight staggered start
    };
  });

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center overflow-hidden">
        {particles.map((p) => (
            <motion.div
                key={p.id}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{ 
                    x: Math.cos(p.angle) * p.velocity, 
                    y: Math.sin(p.angle) * p.velocity + (Math.random() * 50), // Slight gravity/drift down
                    opacity: [0, 1, 0], // Fade in then out
                    scale: [0, 1, 0] // Grow then shrink
                }}
                transition={{ duration: 1.5, ease: "easeOut", delay: p.delay }}
                className="absolute rounded-full"
                style={{
                    backgroundColor: p.color,
                    width: p.size,
                    height: p.size,
                    boxShadow: `0 0 ${p.size * 2}px ${p.color}` // Glow
                }}
            />
        ))}
    </div>
  );
};