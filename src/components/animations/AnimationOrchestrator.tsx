'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CryptoChartAnimation } from './CryptoChartAnimation';
import { LogoReveal } from './LogoReveal';

type AnimationPhase = 'charts' | 'fadeOut' | 'logo' | 'complete';

interface AnimationOrchestratorProps {
  onComplete: () => void;
}

export function AnimationOrchestrator({ onComplete }: AnimationOrchestratorProps) {
  const [phase, setPhase] = useState<AnimationPhase>('charts');

  useEffect(() => {
    // Timeline:
    // 0-6s: Chart animations playing
    // 6-7s: Charts fade out
    // 7-10s: Logo reveal and settle
    // 10s: Animation complete

    const timers = [
      setTimeout(() => setPhase('fadeOut'), 6000),
      setTimeout(() => setPhase('logo'), 7000),
      setTimeout(() => {
        setPhase('complete');
        onComplete();
      }, 10000),
    ];

    // Lock scroll during animation
    document.body.style.overflow = 'hidden';

    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = 'auto';
    };
  }, [onComplete]);

  if (phase === 'complete') {
    return null;
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#0a0a0f] flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background gradient effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <AnimatePresence mode="wait">
        {(phase === 'charts' || phase === 'fadeOut') && (
          <motion.div
            key="charts"
            className="w-full h-full flex items-center justify-center p-8"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <CryptoChartAnimation />
          </motion.div>
        )}

        {phase === 'logo' && (
          <motion.div
            key="logo"
            className="w-full h-full flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <LogoReveal />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
