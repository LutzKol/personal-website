'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChartLine } from './ChartLine';
import { generateChartPath, chartConfigs } from '@/lib/chartData';

interface CryptoChartAnimationProps {
  width?: number;
  height?: number;
}

export function CryptoChartAnimation({
  width = 800,
  height = 400,
}: CryptoChartAnimationProps) {
  const [paths, setPaths] = useState<string[]>([]);

  useEffect(() => {
    // Generate chart paths on mount
    const generatedPaths = chartConfigs.map((config) =>
      generateChartPath(width, height, 60, config.trend, config.seed)
    );
    setPaths(generatedPaths);
  }, [width, height]);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-full max-w-4xl"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Subtle grid background */}
      <defs>
        <pattern
          id="grid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="rgba(99, 102, 241, 0.1)"
            strokeWidth="0.5"
          />
        </pattern>
        {/* Glow filter */}
        <filter id="chartGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Grid */}
      <rect width="100%" height="100%" fill="url(#grid)" />

      {/* Horizontal lines */}
      {[0.25, 0.5, 0.75].map((ratio) => (
        <motion.line
          key={ratio}
          x1="0"
          y1={height * ratio}
          x2={width}
          y2={height * ratio}
          stroke="rgba(99, 102, 241, 0.15)"
          strokeWidth="1"
          strokeDasharray="5,5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      ))}

      {/* Chart lines */}
      <g filter="url(#chartGlow)">
        {paths.map((pathData, index) => (
          <ChartLine
            key={index}
            pathData={pathData}
            color={chartConfigs[index].color}
            delay={chartConfigs[index].delay}
            duration={chartConfigs[index].duration}
            strokeWidth={2.5}
          />
        ))}
      </g>

      {/* Price indicators (animated dots at end of lines) */}
      {paths.length > 0 &&
        chartConfigs.map((config, index) => {
          // Get the last point from the path
          const path = paths[index];
          if (!path) return null;

          // Extract last coordinates from path
          const lastLMatch = path.match(/L\s*([\d.]+)\s*([\d.]+)\s*$/);
          if (!lastLMatch) return null;

          const cx = parseFloat(lastLMatch[1]);
          const cy = parseFloat(lastLMatch[2]);

          return (
            <motion.circle
              key={`dot-${index}`}
              cx={cx}
              cy={cy}
              r="5"
              fill={config.color}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: config.delay + config.duration,
                duration: 0.3,
                type: 'spring',
                stiffness: 200,
              }}
              style={{
                filter: `drop-shadow(0 0 10px ${config.color})`,
              }}
            />
          );
        })}
    </svg>
  );
}
