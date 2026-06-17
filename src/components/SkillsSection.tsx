import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { usePortfolio } from '../hooks/usePortfolio';
import {
  Code2,
  Brain,
  BarChart3,
  Globe,
  Wrench,
} from 'lucide-react';
import { type ComponentType, useEffect, useRef, useState } from 'react';

/* ── icon map ─────────────────────────────────────────── */
const CATEGORY_ICONS: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Languages: Code2,
  'ML / AI': Brain,
  'Data & Analytics': BarChart3,
  'Web Development': Globe,
  'Tools & Infra': Wrench,
};

/* ── accent palette per card index ────────────────────── */
const CARD_ACCENTS = [
  { from: '#D4622A', to: '#E8943A' },   // orange → amber
  { from: '#E8943A', to: '#B8862D' },   // amber  → gold
  { from: '#B8862D', to: '#D4622A' },   // gold   → orange
  { from: '#D4622A', to: '#B8862D' },   // orange → gold
  { from: '#E8943A', to: '#D4622A' },   // amber  → orange
  { from: '#B8862D', to: '#E8943A' },   // gold   → amber
];

/* ── animation variants ───────────────────────────────── */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardV = {
  hidden: { opacity: 0, y: 50, rotateX: 8 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const chipV = {
  hidden: { opacity: 0, scale: 0.7, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' as const },
  },
};

/* ── floating particles inside a card ─────────────────── */
function FloatingParticles({ color }: { color: string }) {
  const particles = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 2,
    duration: 4 + Math.random() * 4,
    delay: Math.random() * 3,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: color,
            boxShadow: `0 0 6px ${color}`,
          }}
          animate={{
            y: [0, -20, 5, -15, 0],
            x: [0, 8, -5, 10, 0],
            opacity: [0, 0.7, 0.3, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/* ── HUD corner brackets ──────────────────────────────── */
function HUDBrackets({ color }: { color: string }) {
  const bracketStyle = `absolute w-4 h-4 pointer-events-none`;
  const borderColor = color;

  return (
    <>
      {/* top-left */}
      <div
        className={`${bracketStyle} top-0 left-0`}
        style={{
          borderTop: `1.5px solid ${borderColor}`,
          borderLeft: `1.5px solid ${borderColor}`,
          borderTopLeftRadius: '4px',
          opacity: 0.6,
        }}
      />
      {/* top-right */}
      <div
        className={`${bracketStyle} top-0 right-0`}
        style={{
          borderTop: `1.5px solid ${borderColor}`,
          borderRight: `1.5px solid ${borderColor}`,
          borderTopRightRadius: '4px',
          opacity: 0.6,
        }}
      />
      {/* bottom-left */}
      <div
        className={`${bracketStyle} bottom-0 left-0`}
        style={{
          borderBottom: `1.5px solid ${borderColor}`,
          borderLeft: `1.5px solid ${borderColor}`,
          borderBottomLeftRadius: '4px',
          opacity: 0.6,
        }}
      />
      {/* bottom-right */}
      <div
        className={`${bracketStyle} bottom-0 right-0`}
        style={{
          borderBottom: `1.5px solid ${borderColor}`,
          borderRight: `1.5px solid ${borderColor}`,
          borderBottomRightRadius: '4px',
          opacity: 0.6,
        }}
      />
    </>
  );
}

/* ── animated border glow wrapper ─────────────────────── */
function GlowBorder({ from, to, hovered }: { from: string; to: string; hovered: boolean }) {
  return (
    <motion.div
      className="absolute -inset-px rounded-2xl pointer-events-none"
      style={{
        background: `linear-gradient(135deg, ${from}, ${to}, ${from})`,
        backgroundSize: '200% 200%',
      }}
      animate={
        hovered
          ? { opacity: 0.6, backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }
          : { opacity: 0.12 }
      }
      transition={
        hovered
          ? { opacity: { duration: 0.3 }, backgroundPosition: { duration: 3, repeat: Infinity, ease: 'linear' } }
          : { opacity: { duration: 0.5 } }
      }
    >
      {/* inner mask to hollow out the border */}
      <div className="absolute inset-px rounded-[15px] bg-bg-card" />
    </motion.div>
  );
}

/* ── scan line that sweeps on hover ───────────────────── */
function ScanLine({ color, active }: { color: string; active: boolean }) {
  return (
    <motion.div
      className="absolute left-0 right-0 h-px pointer-events-none"
      style={{
        background: `linear-gradient(90deg, transparent 0%, ${color} 50%, transparent 100%)`,
        boxShadow: `0 0 8px ${color}`,
      }}
      initial={{ top: '-2px', opacity: 0 }}
      animate={
        active
          ? { top: ['0%', '100%'], opacity: [0, 0.7, 0.7, 0] }
          : { top: '-2px', opacity: 0 }
      }
      transition={
        active
          ? { duration: 1.8, repeat: Infinity, ease: 'linear' }
          : { duration: 0.2 }
      }
    />
  );
}

/* ── skill count indicator (animated counter) ─────────── */
function SkillCount({ count, color }: { count: number; color: string }) {
  const mv = useMotionValue(0);
  const display = useTransform(mv, (v) => Math.round(v));
  const [val, setVal] = useState(0);
  const ref = useRef(false);

  useEffect(() => {
    if (!ref.current) {
      ref.current = true;
      const ctrl = animate(mv, count, { duration: 1.2, ease: 'easeOut' });
      mv.on('change', (v) => setVal(Math.round(v)));
      return () => ctrl.stop();
    }
  }, [count, mv]);

  return (
    <div
      className="flex items-center justify-center w-7 h-7 rounded-md text-[11px] font-mono font-bold"
      style={{
        background: `${color}18`,
        color,
        border: `1px solid ${color}30`,
        textShadow: `0 0 8px ${color}`,
      }}
    >
      {val || count}
    </div>
  );
}

/* ── mesh / grid pattern ──────────────────────────────── */
function MeshPattern({ color }: { color: string }) {
  return (
    <div
      className="absolute inset-0 rounded-2xl pointer-events-none opacity-[0.03]"
      style={{
        backgroundImage: `
          linear-gradient(${color} 1px, transparent 1px),
          linear-gradient(90deg, ${color} 1px, transparent 1px)
        `,
        backgroundSize: '24px 24px',
      }}
    />
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function SkillsSection() {
  const { skills } = usePortfolio();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="skills" className="relative pt-6 pb-28 lg:pt-8 lg:pb-36 px-6 overflow-hidden">
      {/* ── ambient background glows ── */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-accent-indigo/[0.04] blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent-teal/[0.03] blur-[120px] pointer-events-none" />
      <div className="absolute top-40 left-0 w-[300px] h-[300px] rounded-full bg-accent-cyan/[0.03] blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* ── section label ── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 flex items-center gap-3"
        >
          <div className="h-px w-10 bg-gradient-to-r from-accent-indigo to-transparent" />
          <span className="text-sm font-mono tracking-[0.3em] text-accent-cyan uppercase">
            02 — Skills
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-accent-indigo/20 to-transparent" />
        </motion.div>

        {/* ── headline ── */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold chrome-gradient leading-tight mb-4"
        >
          Tech Arsenal
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-text-secondary text-lg max-w-2xl mb-16"
        >
          The technologies, frameworks, and tools I wield across the full ML &amp; development lifecycle — always evolving, always shipping.
        </motion.p>

        {/* ── skills grid ── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.categories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.name] || Code2;
            const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
            const isHovered = hoveredIdx === idx;

            return (
              <motion.div
                key={category.name}
                variants={cardV}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="group relative rounded-2xl p-px cursor-default"
                style={{ perspective: '600px' }}
              >
                {/* animated border glow */}
                <GlowBorder from={accent.from} to={accent.to} hovered={isHovered} />

                {/* card body */}
                <div className="relative rounded-2xl bg-bg-card/80 backdrop-blur-xl p-6 h-full overflow-hidden">
                  {/* mesh grid background */}
                  <MeshPattern color={accent.from} />

                  {/* floating particles */}
                  <FloatingParticles color={accent.from} />

                  {/* scan line */}
                  <ScanLine color={accent.from} active={isHovered} />

                  {/* HUD brackets */}
                  <HUDBrackets color={accent.from} />

                  {/* ── header row ── */}
                  <div className="relative flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      {/* icon with pulsing glow */}
                      <div className="relative">
                        {/* pulsing glow ring */}
                        <motion.div
                          className="absolute -inset-1.5 rounded-xl"
                          style={{
                            background: `radial-gradient(circle, ${accent.from}40 0%, transparent 70%)`,
                          }}
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.4, 0.15, 0.4],
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                        <div
                          className="relative w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                          style={{
                            background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                            boxShadow: `0 4px 20px ${accent.from}50`,
                          }}
                        >
                          <Icon size={18} className="text-white" />
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-text-primary tracking-tight">
                          {category.name}
                        </h3>
                        <span
                          className="text-[10px] font-mono uppercase tracking-widest"
                          style={{ color: accent.from }}
                        >
                          module
                        </span>
                      </div>
                    </div>

                    {/* count badge */}
                    <SkillCount count={category.items.length} color={accent.from} />
                  </div>

                  {/* ── divider ── */}
                  <div
                    className="relative h-px mb-5"
                    style={{
                      background: `linear-gradient(90deg, transparent 0%, ${accent.from}30 50%, transparent 100%)`,
                    }}
                  />

                  {/* ── skill chips ── */}
                  <motion.div variants={stagger} className="relative flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <motion.span
                        key={item}
                        variants={chipV}
                        whileHover={{
                          scale: 1.08,
                          y: -2,
                          transition: { duration: 0.2 },
                        }}
                        className="relative px-2 py-0.9 rounded-lg text-xs font-mono font-medium cursor-default transition-colors duration-300"
                        style={{
                          border: `1px solid ${accent.from}25`,
                          background: `${accent.from}0A`,
                          color: '#A89888',
                        }}
                        onMouseEnter={(e) => {
                          const el = e.currentTarget;
                          el.style.borderColor = `${accent.from}60`;
                          el.style.color = accent.from;
                          el.style.background = `${accent.from}15`;
                          el.style.boxShadow = `0 0 12px ${accent.from}25, inset 0 0 12px ${accent.from}08`;
                        }}
                        onMouseLeave={(e) => {
                          const el = e.currentTarget;
                          el.style.borderColor = `${accent.from}25`;
                          el.style.color = '#A89888';
                          el.style.background = `${accent.from}0A`;
                          el.style.boxShadow = 'none';
                        }}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </motion.div>


                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── bottom decorative line ── */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 h-px origin-left"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, #D4622A30 30%, #E8943A30 70%, transparent 100%)',
          }}
        />
      </div>
    </section>
  );
}
