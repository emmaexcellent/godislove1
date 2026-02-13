"use client";

import React, { useRef, useEffect } from 'react';

interface Props {
  intensity?: 'normal' | 'high';
}

const Particles: React.FC<Props> = ({ intensity = 'normal' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particleCount = intensity === 'high' ? 180 : 80;
    
    // Create particles with "depth" (z-index simulated by size and speed)
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 2 + 0.5, // Depth factor
      size: Math.random() * 2.5,
      opacity: Math.random() * 0.4 + 0.1,
      speedY: Math.random() * 0.2 + 0.05,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.015
    }));

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        // Upward float
        p.y -= p.speedY * p.z; // Faster if "closer" (larger z)
        p.wobble += p.wobbleSpeed;
        p.x += Math.sin(p.wobble) * 0.2; // Gentle horizontal drift

        // Wrap around
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        // Depth-based size
        const radius = p.size * p.z * 0.5; 
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        
        // Sacred Gold Color #E6B65C (RGB: 230, 182, 92)
        ctx.fillStyle = `rgba(230, 182, 92, ${p.opacity})`;
        
        // Subtle glow for larger particles
        if (p.z > 1.8) {
            ctx.shadowBlur = 15;
            ctx.shadowColor = "rgba(230, 182, 92, 0.4)";
        } else {
            ctx.shadowBlur = 0;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0; // Reset
      });

      requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 mix-blend-screen"
    />
  );
};

export default Particles;