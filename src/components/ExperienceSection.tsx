import { motion } from 'framer-motion';
import { usePortfolio } from '../hooks/usePortfolio';
import { MapPin } from 'lucide-react';

export default function ExperienceSection() {
  const { experience } = usePortfolio();

  return (
    <section id="experience" className="relative pt-6 pb-28 lg:pt-8 lg:pb-36 px-6">
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-[-5%] w-[500px] h-[500px] rounded-full bg-accent-indigo/[0.025] blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <span className="text-3xl sm:text-4xl lg:text-5xl font-bold font-mono tracking-tight">
            <span className="text-accent-indigo/60">03</span>
            <span className="text-text-muted/50 mx-2">/</span>
            <span className="accent-gradient-text text-lg sm:text-xl lg:text-2xl tracking-[0.15em] uppercase">Experience</span>
          </span>
          <div className="mt-2 h-px w-16 accent-gradient rounded-full" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold chrome-gradient leading-tight mb-16"
        >
          Where I've worked
        </motion.h2>

        {/* Timeline entries */}
        <div className="space-y-0">
          {experience.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${index}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Divider above (except first) */}
              {index > 0 && (
                <div className="border-t border-border-card mb-10 mt-10" />
              )}

              <div className="flex gap-6 lg:gap-10">
                {/* Number column */}
                <div className="hidden sm:flex flex-col items-center pt-1">
                  <span className="text-5xl lg:text-6xl font-bold text-text-muted/20 font-mono leading-none select-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {/* Vertical line connector */}
                  <div className="w-px flex-1 bg-gradient-to-b from-border-card to-transparent mt-4" />
                </div>

                {/* Content column */}
                <div className="flex-1 pb-2">
                  {/* Header row */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl lg:text-2xl font-bold text-text-primary leading-snug">
                        {exp.role}
                      </h3>
                      <p className="text-lg text-accent-cyan font-semibold mt-1">
                        {exp.company}
                      </p>
                    </div>

                    {/* Period pill */}
                    <div className="flex flex-col items-start sm:items-end gap-2 flex-shrink-0">
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-bg-card border border-border-card text-xs font-mono text-text-muted tracking-wide">
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-text-secondary leading-relaxed mb-6 max-w-3xl">
                    {exp.summary}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    {exp.highlights.slice(0, 3).map((highlight, hIdx) => (
                      <motion.li
                        key={hIdx}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.3 + hIdx * 0.1 }}
                        className="flex gap-3 text-sm text-text-secondary leading-relaxed"
                      >
                        <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full accent-gradient" />
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
