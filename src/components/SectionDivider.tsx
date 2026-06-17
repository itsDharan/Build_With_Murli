import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface SectionDividerProps {
  variant?: 'glow' | 'wave' | 'gradient';
}

/**
 * Animated divider between sections — reacts to scroll with parallax.
 */
export default function SectionDivider({ variant = 'glow' }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Parallax: the glow line scales in as it enters viewport
  const scaleX = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 1, 0.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  if (variant === 'wave') {
    return (
      <div ref={ref} className="relative h-24 -my-12 z-10 overflow-hidden pointer-events-none">
        <motion.div style={{ opacity }} className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full h-16 opacity-30">
            <path
              d="M0 30 C360 0, 720 60, 1080 30 S1440 0, 1440 30"
              stroke="url(#wave-grad)"
              strokeWidth="1"
              fill="none"
            />
            <defs>
              <linearGradient id="wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="20%" stopColor="#D4622A" />
                <stop offset="50%" stopColor="#E8943A" />
                <stop offset="80%" stopColor="#B8862D" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </div>
    );
  }

  if (variant === 'gradient') {
    return (
      <div ref={ref} className="relative h-32 -my-16 z-10 pointer-events-none">
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-full max-w-4xl mx-auto px-6">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-accent-indigo/30 to-transparent" />
            <div className="h-20 w-full bg-gradient-to-b from-accent-indigo/[0.03] to-transparent" />
          </div>
        </motion.div>
      </div>
    );
  }

  // Default: glow line
  return (
    <div ref={ref} className="relative h-20 -my-10 z-10 pointer-events-none flex items-center justify-center">
      <motion.div
        style={{ scaleX, opacity }}
        className="h-px w-full max-w-3xl mx-6 origin-center"
      >
        <div className="h-full w-full bg-gradient-to-r from-transparent via-accent-cyan/40 to-transparent" />
        {/* Glow effect */}
        <div className="h-4 w-full -mt-2 bg-gradient-to-r from-transparent via-accent-cyan/10 to-transparent blur-md" />
      </motion.div>
    </div>
  );
}
