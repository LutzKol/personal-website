'use client';

import { useState } from 'react';
import { AnimationOrchestrator } from '@/components/animations/AnimationOrchestrator';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { motion } from 'framer-motion';

export default function Home() {
  const [animationComplete, setAnimationComplete] = useState(false);

  return (
    <main className="bg-[#0a0a0f] min-h-screen">
      {/* Full-screen animation overlay */}
      {!animationComplete && (
        <AnimationOrchestrator onComplete={() => setAnimationComplete(true)} />
      )}

      {/* Main content - fades in after animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: animationComplete ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ContactSection />
      </motion.div>
    </main>
  );
}
