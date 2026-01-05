'use client';

import { motion } from 'framer-motion';

interface LogoRevealProps {
  onComplete?: () => void;
}

export function LogoReveal({ onComplete }: LogoRevealProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* LL Logo */}
      <motion.div
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 0.3,
          duration: 1.2,
          type: 'spring',
          stiffness: 100,
          damping: 15,
        }}
        onAnimationComplete={onComplete}
      >
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          className="glow-purple"
        >
          <defs>
            <linearGradient
              id="logoGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
            <filter id="logoGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <text
            x="50%"
            y="55%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="url(#logoGradient)"
            filter="url(#logoGlow)"
            fontSize="100"
            fontWeight="bold"
            fontFamily="var(--font-geist-sans), Arial, sans-serif"
          >
            LL
          </text>
        </svg>
      </motion.div>

      {/* Brand name */}
      <motion.h1
        className="text-2xl md:text-3xl font-light tracking-[0.3em] text-gray-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        LUKISRUKIS
      </motion.h1>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <span className="text-xs text-gray-500 tracking-widest">SCROLL</span>
        <motion.div
          className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2"
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          transition={{ repeat: Infinity, duration: 1.5, repeatType: 'reverse' }}
        >
          <motion.div
            className="w-1.5 h-1.5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
