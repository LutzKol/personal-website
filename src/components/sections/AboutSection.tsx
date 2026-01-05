'use client';

import { motion } from 'framer-motion';

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Section title */}
          <h2 className="text-3xl md:text-4xl font-bold mb-2 gradient-text inline-block">
            About
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded mb-8" />

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Welcome to my digital space. I&apos;m passionate about creating
                innovative solutions and pushing the boundaries of what&apos;s possible.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                Whether it&apos;s exploring new technologies, building creative projects,
                or connecting with like-minded individuals, I&apos;m always looking
                for the next opportunity to grow and make an impact.
              </p>
            </motion.div>

            {/* Visual element */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-20 h-20 border border-blue-500/30 rounded-lg" />
                <div className="absolute bottom-4 right-4 w-16 h-16 border border-purple-500/30 rounded-full" />

                <svg
                  width="120"
                  height="120"
                  viewBox="0 0 200 200"
                  className="glow-blue"
                >
                  <defs>
                    <linearGradient
                      id="aboutLogoGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                  <text
                    x="50%"
                    y="55%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="url(#aboutLogoGradient)"
                    fontSize="80"
                    fontWeight="bold"
                    fontFamily="var(--font-geist-sans), Arial, sans-serif"
                  >
                    LL
                  </text>
                </svg>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
