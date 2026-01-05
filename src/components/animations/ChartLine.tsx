'use client';

import { motion } from 'framer-motion';

interface ChartLineProps {
  pathData: string;
  color: string;
  delay: number;
  duration: number;
  strokeWidth?: number;
}

export function ChartLine({
  pathData,
  color,
  delay,
  duration,
  strokeWidth = 2,
}: ChartLineProps) {
  return (
    <motion.path
      d={pathData}
      stroke={color}
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{
        pathLength: {
          duration,
          delay,
          ease: 'easeInOut',
        },
        opacity: {
          duration: 0.5,
          delay,
        },
      }}
      style={{
        filter: `drop-shadow(0 0 8px ${color})`,
      }}
    />
  );
}
