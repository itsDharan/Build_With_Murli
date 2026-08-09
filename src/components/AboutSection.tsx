import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePortfolio } from '../hooks/usePortfolio';
import { MapPin, BookOpen, Award, Rocket, FileText } from 'lucide-react';
import aboutImg from '../assets/img/about.png';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function AboutSection() {
  const { profile } = usePortfolio();
  const sectionRef = useRef<HTMLDivElement>(null);

  // Subtle parallax on the background image
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '1%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);

  const stats = [
    { icon: Rocket, label: '10+ Projects Delivered', href: 'https://github.com/itsDharan?tab=repositories', external: true },
    { icon: Award, label: '@ Bosch Industry Experience', href: 'https://drive.google.com/file/d/1bJyRdcx0gU-AW2ZF5VveDehnXb5Segw2/view?usp=drivesdk', external: true },
    { icon: BookOpen, label: 'Research Publication', href: 'https://drive.google.com/file/d/18PIWVwRz_X31xCx2tisC7TxBn_ayghbi/view?pli=1', external: true },
    { icon: MapPin, label: 'Sonepur, Bihar, India', href: 'https://en.wikipedia.org/wiki/Sonpur,_Bihar', external: true },
    { icon: FileText, label: 'Resume', href: 'https://drive.google.com/file/d/1Gkj833W6WiZIDunvs4-QJYEu-2LPjduV/view?usp=drivesdk', external: true },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-[80vh] lg:min-h-[90vh] overflow-x-hidden scroll-mt-40"
    >
      {/* ── Background image — covers right half on desktop, full on mobile ── */}
      <div className="absolute inset-0">
        <motion.div
          style={{ y: imgY, scale: imgScale }}
          className="absolute inset-0 lg:left-[30%]"
        >
          <img
            src={aboutImg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center"
            draggable={false}
          />
        </motion.div>

        {/* ── Gradient overlays for text readability ── */}

        {/* Left fade: dark → transparent (desktop: covers text area) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0604] via-[#0A0604]/95 to-transparent lg:via-[#0A0604]/80" />

        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0604] via-[#0A0604]/40 to-transparent" />

        {/* Top fade (subtle) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0604]/70 via-transparent to-transparent h-1/3" />

        {/* Right edge fade on desktop */}
        <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0604]/80 to-transparent" />

        {/* Overall tint for warmth */}
        <div className="absolute inset-0 bg-[#0A0604]/20" />
      </div>

      {/* ── Content layer ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 pt-6 pb-28 lg:pt-8 lg:pb-36 flex flex-col justify-center min-h-[80vh] lg:min-h-[90vh]">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <span className="text-3xl sm:text-4xl lg:text-5xl font-bold font-mono tracking-tight">
            <span className="text-accent-indigo/60">01</span>
            <span className="text-text-muted/50 mx-2">/</span>
            <span className="accent-gradient-text text-lg sm:text-xl lg:text-2xl tracking-[0.15em] uppercase">About</span>
          </span>
          <div className="mt-2 h-px w-16 accent-gradient rounded-full" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          custom={1}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold chrome-gradient leading-tight mb-10 max-w-2xl"
        >
          A little about me
        </motion.h2>

        {/* Bio — constrained width so it overlaps the image edge */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          custom={2}
          className="max-w-xl lg:max-w-2xl xl:max-w-3xl mb-12"
        >
          <div className="relative pl-5 border-l border-accent-indigo/25">
            {/* Accent pip at top of border */}
            <div className="absolute top-0 left-[-3px] w-[5px] h-6 rounded-full accent-gradient" />
            <p
              className="text-base sm:text-lg text-text-secondary/90 leading-relaxed"
              style={{ overflowWrap: 'normal', wordBreak: 'normal' }}
            >
              {profile.bio}
            </p>
          </div>
        </motion.div>

        {/* ── Stat pills — frosted glass, clickable with links ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl lg:max-w-2xl"
        >
          {stats.map((stat, i) => (
            <motion.a
              key={stat.label}
              href={stat.href}
              target={stat.external ? '_blank' : undefined}
              rel={stat.external ? 'noopener noreferrer' : undefined}
              variants={fadeUp}
              custom={3 + i}
              className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0A0604]/60 backdrop-blur-md border border-white/[0.04] hover:border-accent-indigo/30 hover:bg-[#0A0604]/70 transition-all duration-500 cursor-pointer hover:shadow-lg hover:shadow-accent-indigo/10"
            >
              <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-accent-indigo/10 flex items-center justify-center group-hover:bg-accent-indigo/20 transition-colors duration-300">
                <stat.icon size={16} className="text-accent-cyan group-hover:text-accent-cyan transition-colors" />
              </div>
              <span className="text-sm text-text-primary/85 font-medium leading-snug group-hover:text-white transition-colors duration-300">
                {stat.label}
              </span>
              <svg className="w-3.5 h-3.5 ml-auto text-text-muted opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </motion.a>
          ))}
        </motion.div>


      </div>
    </section>
  );
}
