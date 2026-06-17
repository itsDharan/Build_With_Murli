import { useRef, useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Mail, Phone, GraduationCap, FileText } from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';
import avatarImg from '../assets/img/avatar.png';
import resumePreviewImg from '../assets/img/resume-preview.png';
import type { SVGProps } from 'react';

// ── Brand SVG icons ──────────────────────────────────────────

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// ── Per-letter hover effect for hero heading ────────────────

function HeroLetters({ text }: { text: string }) {
  return (
    <>
      {text.split('').map((char, i) => (
        <span
          key={i}
          className="hero-letter"
          style={{
            display: 'inline-block',
            transition: 'all 0.3s ease',
            cursor: 'default',
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLSpanElement).style.webkitTextFillColor = '#FFFFFF';
            (e.target as HTMLSpanElement).style.textShadow = '0 0 20px rgba(255,255,255,0.3)';
            (e.target as HTMLSpanElement).style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLSpanElement).style.webkitTextFillColor = '';
            (e.target as HTMLSpanElement).style.textShadow = '';
            (e.target as HTMLSpanElement).style.transform = '';
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </>
  );
}

// ── Component ────────────────────────────────────────────────

export default function HeroSection() {
  const { profile, education } = usePortfolio();
  const avatarRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, x: 0, y: 0 });

  const collegeName = education[0]?.institution || '';
  const degree = education[0]?.degree || '';

  // 3D parallax
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!avatarRef.current) return;
    const rect = avatarRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const maxTilt = 20;
    const maxTranslate = 12;
    const dampX = window.innerWidth / 2;
    const dampY = window.innerHeight / 2;
    setTilt({
      rotateY: (deltaX / dampX) * maxTilt,
      rotateX: -(deltaY / dampY) * maxTilt,
      x: (deltaX / dampX) * maxTranslate,
      y: (deltaY / dampY) * maxTranslate,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0, x: 0, y: 0 });
  }, []);

  // Social links config — only show non-empty
  const socialItems = [
    { key: 'github', href: profile.social.github, label: 'GitHub', Icon: GithubIcon, isSvg: true, isLink: true },
    { key: 'linkedin', href: profile.social.linkedin, label: 'LinkedIn', Icon: LinkedinIcon, isSvg: true, isLink: true },
    { key: 'email', href: `mailto:${profile.social.email}`, label: 'Email', Icon: Mail, isSvg: false, isLink: false },
    { key: 'phone', href: `tel:${profile.social.phone.replace(/\s/g, '')}`, label: 'Phone', Icon: Phone, isSvg: false, isLink: false },
  ].filter((s) => {
    if (s.key === 'email') return !!profile.social.email;
    if (s.key === 'phone') return !!profile.social.phone;
    return !!s.href;
  });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Ambient background effects ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent-indigo/[0.04] blur-[120px]" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent-cyan/[0.03] blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(212,98,42,0.15) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(212,98,42,0.15) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* ── Left sidebar: socials + info (absolute to hero only) ── */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="hidden lg:flex absolute left-6 xl:left-10 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-6"
      >
        {/* Social links — vertical stack */}
        <div className="flex flex-col items-center gap-3">
          {socialItems.map((s) => (
            <a
              key={s.key}
              href={s.href}
              target={s.isLink ? '_blank' : undefined}
              rel={s.isLink ? 'noopener noreferrer' : undefined}
              className="group relative flex items-center"
              aria-label={s.label}
            >
              {/* Icon button */}
              <div className="p-2.5 rounded-xl border border-border-card bg-bg-card/60 text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/5 backdrop-blur-sm">
                {s.isSvg ? (
                  <s.Icon width={17} height={17} />
                ) : (
                  <s.Icon size={17} />
                )}
              </div>
              {/* Hover label tooltip */}
              <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-bg-card border border-border-card text-xs font-medium text-text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap shadow-xl">
                {s.label}
              </span>
            </a>
          ))}
        </div>

        {/* Vertical line */}
        <div className="w-px h-16 bg-gradient-to-b from-border-card to-transparent" />
      </motion.div>

      {/* ── Left-bottom: College & Resume ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="hidden lg:flex absolute left-6 xl:left-10 bottom-10 z-30 flex-col gap-3 max-w-[200px]"
      >
        {/* College — links to NIT Jamshedpur */}
        <a
          href="https://nitjsr.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start gap-2.5 text-text-muted hover:text-accent-cyan transition-colors duration-200"
        >
          <GraduationCap size={14} className="mt-0.5 flex-shrink-0 text-accent-cyan" />
          <div>
            <p className="text-[11px] font-mono leading-snug text-text-secondary group-hover:text-accent-cyan transition-colors">
              {collegeName.includes('National') ? 'NIT Jamshedpur' : collegeName}
            </p>
            <p className="text-[10px] font-mono text-text-muted mt-0.5">
              {degree.includes('Computer') ? 'CSE' : degree}
            </p>
          </div>
        </a>

        {/* Resume link with futuristic hover preview card */}
        <div className="relative group/resume">
          <a
            href="https://drive.google.com/file/d/1UEsCdJVGlS6nvTsqZJ-2kBamoOItdM7e/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-text-muted hover:text-accent-cyan transition-colors duration-200"
            aria-label="View Resume"
          >
            <FileText size={14} className="flex-shrink-0 text-accent-cyan" />
            <span className="text-[11px] font-mono text-text-secondary group-hover/resume:text-accent-cyan transition-colors">
              Resume
            </span>
            <span className="w-0 group-hover/resume:w-3 h-px accent-gradient transition-all duration-300" />
          </a>

          {/* Hover preview card */}
          <div className="absolute bottom-full left-0 mb-3 w-52 opacity-0 scale-90 translate-y-2 group-hover/resume:opacity-100 group-hover/resume:scale-100 group-hover/resume:translate-y-0 transition-all duration-300 ease-out pointer-events-none group-hover/resume:pointer-events-auto z-50">
            <a
              href="https://drive.google.com/file/d/1UEsCdJVGlS6nvTsqZJ-2kBamoOItdM7e/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="block relative rounded-xl overflow-hidden border border-accent-indigo/30 bg-bg-card/90 backdrop-blur-xl shadow-2xl shadow-accent-indigo/20 hover:border-accent-cyan/50 transition-colors duration-300"
            >
              {/* HUD corner accents */}
              <div className="absolute top-0 left-0 w-6 h-6 pointer-events-none z-20">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-accent-cyan/60 to-transparent" />
                <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-accent-cyan/60 to-transparent" />
              </div>
              <div className="absolute top-0 right-0 w-6 h-6 pointer-events-none z-20">
                <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-l from-accent-cyan/60 to-transparent" />
                <div className="absolute top-0 right-0 h-full w-px bg-gradient-to-b from-accent-cyan/60 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 w-6 h-6 pointer-events-none z-20">
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-accent-indigo/60 to-transparent" />
                <div className="absolute bottom-0 left-0 h-full w-px bg-gradient-to-t from-accent-indigo/60 to-transparent" />
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 pointer-events-none z-20">
                <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-l from-accent-indigo/60 to-transparent" />
                <div className="absolute bottom-0 right-0 h-full w-px bg-gradient-to-t from-accent-indigo/60 to-transparent" />
              </div>

              {/* Resume preview image */}
              <div className="relative">
                <img
                  src={resumePreviewImg}
                  alt="Resume Preview"
                  className="w-full h-auto object-cover"
                  draggable={false}
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card/80 via-transparent to-transparent" />
              </div>

              {/* Bottom label */}
              <div className="absolute bottom-0 left-0 right-0 px-3 py-2 flex items-center justify-between z-10">
                <span className="text-[10px] font-mono text-accent-cyan/90 tracking-wider uppercase">
                  View Resume
                </span>
                <span className="text-[10px] font-mono text-text-muted">
                  PDF →
                </span>
              </div>

              {/* Animated scan line */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-cyan/40 to-transparent animate-scan" />
              </div>
            </a>
          </div>
        </div>
      </motion.div>

      {/* ── Center content ── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto text-center px-4 lg:px-16">
        {/* ── Headline + Avatar grid ── */}
        <div className="relative grid place-items-center">
          {/* Main headline — per-letter hover effect */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hero-heading font-bold leading-[0.9] tracking-tighter select-none row-start-1 col-start-1"
          >
            <HeroLetters text={`Hi, I'm ${profile.shortName}`} />
          </motion.h1>

          {/* Avatar — overlaps headline, pushed slightly lower (translate-y-[50%]) */}
          <motion.div
            ref={avatarRef}
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="row-start-1 col-start-1 translate-y-[53%] z-10"
            style={{ perspective: '800px' }}
          >
            <motion.div
              className="relative"
              animate={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
                x: tilt.x,
                y: tilt.y,
              }}
              transition={{ type: 'spring', stiffness: 150, damping: 20, mass: 0.8 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-[-20%] rounded-full bg-accent-cyan/[0.07] blur-[40px] pointer-events-none" />
              <div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[60%] h-5 rounded-full bg-accent-indigo/10 blur-2xl"
                style={{ transform: `translateZ(-20px) translateX(${-tilt.x * 0.5}px)` }}
              />
              <div className="relative w-52 h-52 sm:w-58 sm:h-58 md:w-74 md:h-74 rounded-full overflow-hidden">
                <img
                  src={avatarImg}
                  alt={profile.name}
                  className="w-full h-full object-cover mix-blend-lighten"
                  draggable={false}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Spacer for avatar overlap */}
        <div className="h-20 sm:h-24 md:h-28" />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="text-lg sm:text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto leading-relaxed font-light"
        >
          {profile.tagline}
        </motion.p>

        {/* Mobile-only social row (hidden on lg+ since sidebar shows) */}
        <div className="mt-8 lg:hidden flex flex-wrap items-center justify-center gap-3">
          {socialItems.map((s) => (
            <a
              key={s.key}
              href={s.href}
              target={s.isLink ? '_blank' : undefined}
              rel={s.isLink ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-border-card bg-bg-card/60 text-text-secondary hover:border-accent-indigo/40 hover:text-text-primary transition-all duration-300 text-sm"
              aria-label={s.label}
            >
              {s.isSvg ? (
                <s.Icon width={15} height={15} className="text-text-muted" />
              ) : (
                <s.Icon size={15} className="text-text-muted" />
              )}
              <span>{s.label}</span>
            </a>
          ))}
        </div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-8 lg:mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative px-8 py-3.5 rounded-full font-semibold text-sm text-white overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-accent-indigo/20"
          >
            <span className="absolute inset-0 accent-gradient opacity-90 group-hover:opacity-100 transition-opacity" />
            <span className="relative z-10">View Projects</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3.5 rounded-full font-semibold text-sm text-text-secondary border border-border-card bg-bg-card/50 hover:border-accent-indigo/40 hover:text-text-primary transition-all duration-300 backdrop-blur-sm"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-text-muted uppercase">
            Scroll
          </span>
          <ChevronDown size={16} className="text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
