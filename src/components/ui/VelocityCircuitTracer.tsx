'use client';

import * as React from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';

/**
 * VelocityCircuitTracer
 * 
 * Bespoke MNC Engineering Interaction:
 * Continuous SVG data conduit spine that travels down the viewport.
 * A glowing energy pulse accelerates based on scroll velocity and illuminates
 * system nodes as the user navigates through architectural chapters.
 */
export function VelocityCircuitTracer() {
  const { scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollYProgress);

  // Smooth out velocity fluctuations with calibrated physics spring
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 25,
    stiffness: 200,
  });

  // Calculate dynamic pulse glow intensity based on scroll speed
  const glowOpacity = useTransform(smoothVelocity, [-1, 0, 1], [0.8, 0.2, 0.8]);
  const pulseHeight = useTransform(smoothVelocity, [-1, 0, 1], [180, 60, 180]);

  // Track the vertical position of the signal head along the viewport height
  const signalY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div 
      aria-hidden="true" 
      className="fixed left-3 sm:left-6 lg:left-8 top-0 bottom-0 w-4 pointer-events-none z-30 hidden md:flex flex-col items-center select-none"
    >
      {/* Background Micro Conduit Rail */}
      <div className="absolute top-0 bottom-0 w-[1px] bg-[#33302C]/60" />

      {/* Dynamic Progress Conduit (Filled as user scrolls) */}
      <motion.div 
        className="absolute top-0 w-[1px] bg-gradient-to-b from-[#D97719]/80 via-[#FF9B36]/90 to-[#F3D0A1]"
        style={{ height: signalY }}
      />

      {/* Traveling Energy Signal Pulse */}
      <motion.div
        className="absolute w-2.5 rounded-full blur-[2px] bg-[#FF9B36]"
        style={{
          top: signalY,
          height: pulseHeight,
          opacity: glowOpacity,
          transform: 'translateY(-50%)',
        }}
      />

      {/* Center Signal Bead */}
      <motion.div
        className="absolute w-1.5 h-1.5 rounded-full bg-[#F8F6F2] shadow-[0_0_12px_#FF9B36]"
        style={{
          top: signalY,
          transform: 'translateY(-50%)',
        }}
      />
    </div>
  );
}
