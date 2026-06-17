import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Code2, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';
import type { Project } from '../types/portfolio';

// ── Project videos (Vite-bundled) ────────────────────────────
import biocryptVid from '../assets/img/biocrypt.mp4';
import thekuaBaVid from '../assets/img/thekua-ba.mp4';
import postlyVid from '../assets/img/Postly.mp4';
import safetySnapVid from '../assets/img/SafetySnap.mp4';

const projectVideos: Record<string, string> = {
  biocrypt: biocryptVid,
  'thekua-ba': thekuaBaVid,
  postly: postlyVid,
  safetysnap: safetySnapVid,
};

function getProjectVideo(project: Project): string | undefined {
  return projectVideos[project.id] || undefined;
}

// ── Per-card accent colors from the warm palette ─────────────
const cardAccents = [
  { from: 'rgba(212, 98, 42, 0.5)', to: 'rgba(232, 148, 58, 0.3)', glow: 'rgba(212, 98, 42, 0.12)' },
  { from: 'rgba(232, 148, 58, 0.5)', to: 'rgba(184, 134, 45, 0.3)', glow: 'rgba(232, 148, 58, 0.12)' },
  { from: 'rgba(184, 134, 45, 0.5)', to: 'rgba(212, 98, 42, 0.3)', glow: 'rgba(184, 134, 45, 0.12)' },
  { from: 'rgba(212, 98, 42, 0.5)', to: 'rgba(184, 134, 45, 0.3)', glow: 'rgba(212, 98, 42, 0.12)' },
];

// ── Card top offset step (in px) — creates the "peek" effect ─
const CARD_TOP_OFFSET = 50;
// ── Fixed top base (sticky top start) ────────────────────────
const STICKY_TOP_BASE = 90;

// ── Single stacking project card ─────────────────────────────
function StackingCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const video = getProjectVideo(project);
  const hasLink = !!project.link;
  const accent = cardAccents[index % cardAccents.length];

  // Scroll-linked animations
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['10%', '0%']);

  const handleCardClick = () => {
    if (hasLink) {
      window.open(project.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      ref={cardRef}
      className="h-full sm:h-full"
      style={{
        /* Each card is sticky; top increases per card so edges peek out */
        position: 'sticky',
        top: `${STICKY_TOP_BASE + index * CARD_TOP_OFFSET}px`,
        zIndex: index + 1,
        paddingBottom: index < total - 1 ? '0px' : '0px',
      }}
    >
      <motion.div
        style={{ scale, opacity }}
        onClick={handleCardClick}
        className={`stack-card group relative overflow-hidden rounded-3xl border border-white/[0.06] ${
          hasLink ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        {/* ── Background image with parallax ── */}
        <div className="relative h-[70vh] sm:h-[65vh] overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            {video ? (
              <motion.video
                src={video}
                aria-hidden="true"
                className="w-full h-full object-cover stack-card-img"
                style={{ y: imgY }}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                draggable={false}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#151010] to-[#0D0806]">
                <div
                  className="absolute inset-0 opacity-[0.03]"
                  style={{
                    backgroundImage: `linear-gradient(rgba(212,98,42,0.3) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(212,98,42,0.3) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                  }}
                />
              </div>
            )}
          </div>

          {/* ── Gradient overlays ── */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0604] via-[#0A0604]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0604]/40 via-transparent to-transparent" />
          {/* Bottom extra darkening for text readability */}
          <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-[#0A0604] via-[#0A0604]/90 to-transparent" />

          {/* ── Animated holographic border ── */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none holo-border"
            style={{
              opacity: 0.6,
            }}
          />

          {/* ── Scan line ── */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div
              className="absolute left-0 right-0 h-px stack-scan-line"
              style={{
                background: `linear-gradient(90deg, transparent, ${accent.from}, transparent)`,
              }}
            />
          </div>

          {/* ── HUD Corner Accents ── */}
          <div className="absolute top-0 left-0 w-12 h-12 pointer-events-none">
            <div
              className="absolute top-0 left-0 w-full h-px"
              style={{ background: `linear-gradient(to right, ${accent.from}, transparent)` }}
            />
            <div
              className="absolute top-0 left-0 h-full w-px"
              style={{ background: `linear-gradient(to bottom, ${accent.from}, transparent)` }}
            />
          </div>
          <div className="absolute top-0 right-0 w-12 h-12 pointer-events-none">
            <div
              className="absolute top-0 right-0 w-full h-px"
              style={{ background: `linear-gradient(to left, ${accent.from}, transparent)` }}
            />
            <div
              className="absolute top-0 right-0 h-full w-px"
              style={{ background: `linear-gradient(to bottom, ${accent.from}, transparent)` }}
            />
          </div>
          <div className="absolute bottom-0 left-0 w-12 h-12 pointer-events-none">
            <div
              className="absolute bottom-0 left-0 w-full h-px"
              style={{ background: `linear-gradient(to right, ${accent.to}, transparent)` }}
            />
            <div
              className="absolute bottom-0 left-0 h-full w-px"
              style={{ background: `linear-gradient(to top, ${accent.to}, transparent)` }}
            />
          </div>
          <div className="absolute bottom-0 right-0 w-12 h-12 pointer-events-none">
            <div
              className="absolute bottom-0 right-0 w-full h-px"
              style={{ background: `linear-gradient(to left, ${accent.to}, transparent)` }}
            />
            <div
              className="absolute bottom-0 right-0 h-full w-px"
              style={{ background: `linear-gradient(to top, ${accent.to}, transparent)` }}
            />
          </div>

          {/* ── Watermark project number ── */}
          <div className="absolute top-6 right-6 sm:top-8 sm:right-10 pointer-events-none select-none watermark-num">
            <span
              className="text-[50px] sm:text-[80px] lg:text-[160px] font-bold font-mono leading-none text-transparent"
              style={{
                WebkitTextStroke: `1px ${accent.from}`,
                opacity: 0.90,
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* ── Top badges ── */}
          <div className="absolute top-5 left-5 sm:top-6 sm:left-8 z-10 flex items-center gap-3">
            {project.highlight && (
              <span className="px-3 py-1 rounded-full text-[9px] font-mono font-semibold tracking-widest uppercase bg-accent-indigo/15 backdrop-blur-md text-accent-cyan border border-accent-indigo/20">
                ✦ Featured
              </span>
            )}
            <span className="px-2.5 py-1 rounded-md text-[10px] font-mono text-accent-cyan/70 bg-[#0A0604]/50 backdrop-blur-sm border border-white/[0.06]">
              {project.year}
            </span>
          </div>

          {/* ── Bottom content overlay (glassmorphism) ── */}
          <div className="absolute bottom-0 left-0 right-0 z-10 p-6 sm:p-8 lg:p-10">
            {/* Title */}
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-2 group-hover:text-white transition-colors duration-300">
              {project.title}
            </h3>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-accent-cyan/70 font-medium mb-3 max-w-xl">
              {project.subtitle}
            </p>

            {/* Description */}
            <p className="text-sm text-text-secondary/70 leading-relaxed mb-5 max-w-2xl line-clamp-2 sm:line-clamp-3">
              {project.description}
            </p>

            {/* Stack + Action row */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6">
              {/* Tech stack chips */}
              <div className="flex flex-wrap gap-1.5 flex-1">
                {project.stack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[10px] font-mono font-medium backdrop-blur-sm text-text-secondary/70 border border-white/[0.08] bg-white/[0.03] hover:border-accent-indigo/30 hover:text-accent-cyan/80 transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 6 && (
                  <span className="px-2 py-1 text-[10px] font-mono text-text-muted">
                    +{project.stack.length - 6}
                  </span>
                )}
              </div>

              {/* Action button */}
              {hasLink ? (
                <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-white accent-gradient opacity-80 group-hover:opacity-100 group-hover:shadow-lg group-hover:shadow-accent-indigo/25 transition-all duration-300 flex-shrink-0">
                  Live Project
                  <ExternalLink size={13} />
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-mono text-text-muted border border-white/[0.06] flex-shrink-0">
                  <Code2 size={12} />
                  Private
                </span>
              )}
            </div>
          </div>

          {/* ── Bottom accent bar on hover ── */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden z-20">
            <div className="h-full w-0 group-hover:w-full accent-gradient transition-all duration-700 ease-out" />
          </div>
        </div>

        {/* ── Card bottom shadow overlay (makes stacking depth visible) ── */}
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            boxShadow: `0 20px 60px ${accent.glow}, 0 0 120px ${accent.glow}`,
          }}
        />
      </motion.div>
    </div>
  );
}

// ── Vertical Progress Rail (only visible in projects section) ─
function ProgressRail({
  total,
  containerRef,
}: {
  total: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const progressHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div
      className="hidden lg:flex fixed left-6 xl:left-10 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-0 transition-opacity duration-500"
      style={{ opacity: isVisible ? 1 : 0, pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      {/* Rail track */}
      <div className="relative w-px h-40 bg-white/[0.06] rounded-full overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-full rounded-full accent-gradient"
          style={{ height: progressHeight }}
        />
      </div>

      {/* Dots */}
      <div className="flex flex-col items-center gap-3 mt-4">
        {Array.from({ length: total }).map((_, i) => {
          const segStart = i / total;
          const segEnd = (i + 1) / total;
          return (
            <ProgressDot
              key={i}
              index={i}
              scrollYProgress={scrollYProgress}
              segStart={segStart}
              segEnd={segEnd}
            />
          );
        })}
      </div>
    </div>
  );
}

function ProgressDot({
  index,
  scrollYProgress,
  segStart,
  segEnd,
}: {
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
  segStart: number;
  segEnd: number;
}) {
  const isActive = useTransform(scrollYProgress, (v) =>
    v >= segStart && v < segEnd ? 1 : 0
  );
  const dotScale = useTransform(isActive, [0, 1], [1, 1.5]);
  const dotOpacity = useTransform(isActive, [0, 1], [0.3, 1]);

  return (
    <motion.div
      style={{ scale: dotScale, opacity: dotOpacity }}
      className="relative flex items-center gap-2"
    >
      <div className="w-2 h-2 rounded-full accent-gradient" />
      <motion.span
        style={{ opacity: dotOpacity }}
        className="text-[10px] font-mono text-accent-cyan/70"
      >
        {String(index + 1).padStart(2, '0')}
      </motion.span>
    </motion.div>
  );
}

// ── Projects Section ─────────────────────────────────────────
export default function ProjectsSection() {
  const { projects } = usePortfolio();
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id="projects" className="relative pt-6 pb-20 lg:pt-8 lg:pb-28 px-4 sm:px-6" ref={sectionRef}>
      {/* Ambient glows */}
      <div className="absolute top-1/4 right-[-8%] w-[600px] h-[600px] rounded-full bg-accent-cyan/[0.02] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-[-5%] w-[400px] h-[400px] rounded-full bg-accent-indigo/[0.02] blur-[100px] pointer-events-none" />

      {/* Progress Rail */}
      <ProgressRail total={projects.length} containerRef={sectionRef} />

      <div className="relative max-w-6xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 lg:mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <span className="text-xs font-mono tracking-[0.3em] text-accent-cyan uppercase">
                04 — Projects
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold chrome-gradient leading-tight"
            >
              Things I've built
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-4 lg:mt-0 lg:text-right flex flex-col items-start lg:items-end gap-2"
          >
            <p className="text-text-secondary text-base max-w-md">
              Scroll down — each project stacks over the previous one.
            </p>
            <div className="flex items-center gap-1.5 text-accent-cyan/50">
              <ArrowUpRight size={14} className="rotate-180" />
              <span className="text-[11px] font-mono tracking-wider uppercase">
                Scroll to explore
              </span>
            </div>
          </motion.div>
        </div>

        {/* ── Stacking cards container ── */}
        <div className="relative">
          {projects.map((project, i) => (
            <StackingCard
              key={project.id}
              project={project}
              index={i}
              total={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
