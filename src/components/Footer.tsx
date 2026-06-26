import { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Mail, Phone, ArrowUpRight, Copy, Check, MapPin, Sparkles, Terminal, ChevronRight } from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';
import type { Social } from '../types/portfolio';
import type { SVGProps } from 'react';

// Brand SVG icons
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

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
];

interface SocialLinkItem {
  key: string;
  href: string;
  label: string;
  description: string;
  Icon: React.ComponentType<SVGProps<SVGSVGElement>> | React.ComponentType<{ size?: number; className?: string }>;
  isSvg?: boolean;
}

function getVisibleSocials(social: Social): SocialLinkItem[] {
  const items: SocialLinkItem[] = [];
  if (social.github) items.push({ key: 'github', href: social.github, label: 'GitHub', description: 'View repositories & code', Icon: GithubIcon, isSvg: true });
  if (social.linkedin) items.push({ key: 'linkedin', href: social.linkedin, label: 'LinkedIn', description: 'Professional network', Icon: LinkedinIcon, isSvg: true });
  return items;
}

/* ── HUD Corner Accents ── */
function HudCorners({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {/* Top-left */}
      <div className="absolute top-0 left-0">
        <div className="w-4 h-px bg-gradient-to-r from-[#D4622A] to-transparent" />
        <div className="w-px h-4 bg-gradient-to-b from-[#D4622A] to-transparent" />
      </div>
      {/* Top-right */}
      <div className="absolute top-0 right-0">
        <div className="w-4 h-px bg-gradient-to-l from-[#E8943A] to-transparent ml-auto" />
        <div className="w-px h-4 bg-gradient-to-b from-[#E8943A] to-transparent ml-auto" />
      </div>
      {/* Bottom-left */}
      <div className="absolute bottom-0 left-0">
        <div className="w-px h-4 bg-gradient-to-t from-[#D4622A] to-transparent" />
        <div className="w-4 h-px bg-gradient-to-r from-[#D4622A] to-transparent mt-auto absolute bottom-0 left-0" />
      </div>
      {/* Bottom-right */}
      <div className="absolute bottom-0 right-0">
        <div className="w-px h-4 bg-gradient-to-t from-[#E8943A] to-transparent ml-auto" />
        <div className="w-4 h-px bg-gradient-to-l from-[#E8943A] to-transparent absolute bottom-0 right-0" />
      </div>
    </div>
  );
}

/* ── Animated gradient border wrapper ── */
function GlassPanel({
  children,
  className = '',
  hoverGlow = false,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`group/panel relative rounded-2xl ${className}`}
    >
      {/* Animated gradient border */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[#D4622A]/30 via-transparent to-[#E8943A]/20 opacity-60 group-hover/panel:opacity-100 transition-opacity duration-500" />
      {/* Hover glow */}
      {hoverGlow && (
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-[#D4622A]/0 via-[#E8943A]/0 to-[#B8862D]/0 group-hover/panel:from-[#D4622A]/10 group-hover/panel:via-[#E8943A]/5 group-hover/panel:to-[#B8862D]/10 blur-xl transition-all duration-700 pointer-events-none" />
      )}
      {/* Glass background */}
      <div className="relative rounded-2xl bg-[#151010]/80 backdrop-blur-xl border border-[#2A1A12]/60 overflow-hidden">
        <HudCorners />
        {children}
      </div>
    </motion.div>
  );
}

/* ── Animated scanning line ── */
function ScanLine() {
  return (
    <motion.div
      className="absolute left-0 right-0 h-px pointer-events-none"
      style={{
        background: 'linear-gradient(90deg, transparent, #D4622A40, #E8943A30, transparent)',
      }}
      animate={{ top: ['0%', '100%'] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
    />
  );
}

/* ── Animated counter for the year ── */
function AnimatedYear() {
  const count = useMotionValue(2020);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [display, setDisplay] = useState(2020);

  useEffect(() => {
    const controls = animate(count, new Date().getFullYear(), {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
    });
    const unsub = rounded.on('change', (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [count, rounded]);

  return <span>{display}</span>;
}

export default function Footer() {
  const { profile } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const socialLinks = getVisibleSocials(profile.social);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = profile.social.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#080503]">
      {/* ── Background Effects ── */}
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#D4622A 1px, transparent 1px), linear-gradient(90deg, #D4622A 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient glow orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[#D4622A]/[0.04] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#E8943A]/[0.03] blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#B8862D]/[0.02] blur-[180px] pointer-events-none" />

      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4622A]/40 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#D4622A]/[0.03] to-transparent pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-0">

        {/* ── HERO HEADING ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2A1A12] bg-[#151010]/60 backdrop-blur-sm mb-6"
          >
            <Sparkles size={13} className="text-[#E8943A]" />
            <span className="text-xs font-mono tracking-widest text-[#A89888] uppercase">Open for Opportunities</span>
          </motion.div>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1]">
            <span className="block bg-gradient-to-r from-[#F0E6DC] via-[#E8943A] to-[#D4622A] bg-clip-text text-transparent">
              Let's Build
            </span>
            <span className="block bg-gradient-to-r from-[#D4622A] via-[#E8943A] to-[#B8862D] bg-clip-text text-transparent mt-1">
              Something Amazing
            </span>
          </h2>

          <p className="mt-5 text-[#A89888] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Have a project in mind or just want to chat? I'm always excited to connect
            and explore new ideas together.
          </p>
        </motion.div>

        {/* ── Animated gradient separator ── */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-px mx-auto max-w-2xl mb-16 mt-10 origin-center"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4622A]/60 to-transparent" />
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#E8943A] shadow-[0_0_12px_#E8943A80]"
            animate={{ left: ['0%', '100%', '0%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* ── EMAIL — Full-width prominent panel ── */}
        {profile.social.email && (
          <GlassPanel hoverGlow delay={0.1} className="mb-6 max-w-4xl mx-auto">
            <div className="relative p-6 sm:p-8">
              <ScanLine />
              {/* Label */}
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4622A]/20 to-[#E8943A]/10 border border-[#D4622A]/20 flex items-center justify-center">
                  <Mail size={15} className="text-[#E8943A]" />
                </div>
                <span className="text-xs font-mono tracking-[0.2em] text-[#6B5B4F] uppercase">Primary Contact</span>
              </div>
              {/* Email row */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                <span className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#F0E6DC] tracking-tight break-all">
                  {profile.social.email}
                </span>
                <div className="flex items-center gap-3 shrink-0 ml-auto">
                  {/* Copy button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCopyEmail}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2A1A12] bg-[#151010]/60 text-[#A89888] hover:text-[#E8943A] hover:border-[#E8943A]/30 transition-all duration-300 cursor-pointer"
                    aria-label="Copy email"
                    title="Copy email"
                  >
                    {copied ? (
                      <>
                        <Check size={15} className="text-green-400" />
                        <span className="text-xs font-mono text-green-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={15} />
                        <span className="text-xs font-mono">Copy</span>
                      </>
                    )}
                  </motion.button>
                  {/* Send Email CTA */}
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={`mailto:${profile.social.email}`}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4622A] to-[#E8943A] text-[#0A0604] font-semibold text-sm hover:shadow-[0_0_30px_#D4622A40] transition-shadow duration-500"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight size={15} />
                  </motion.a>
                </div>
              </div>
            </div>
          </GlassPanel>
        )}

        {/* ── PHONE + LOCATION — Side-by-side panels ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 max-w-4xl mx-auto">
          {profile.social.phone && (
            <GlassPanel hoverGlow delay={0.2}>
              <a
                href={`tel:${profile.social.phone.replace(/\s/g, '')}`}
                className="relative block p-6 group"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#E8943A]/20 to-[#B8862D]/10 border border-[#E8943A]/20 flex items-center justify-center">
                    <Phone size={15} className="text-[#E8943A]" />
                  </div>
                  <span className="text-xs font-mono tracking-[0.2em] text-[#6B5B4F] uppercase">Phone</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-[#F0E6DC] group-hover:text-[#E8943A] transition-colors duration-300">
                    {profile.social.phone}
                  </span>
                  <ArrowUpRight size={16} className="text-[#6B5B4F] group-hover:text-[#E8943A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>
              </a>
            </GlassPanel>
          )}

          <GlassPanel hoverGlow delay={0.25}>
            <div className="relative p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#B8862D]/20 to-[#D4622A]/10 border border-[#B8862D]/20 flex items-center justify-center">
                  <MapPin size={15} className="text-[#B8862D]" />
                </div>
                <span className="text-xs font-mono tracking-[0.2em] text-[#6B5B4F] uppercase">Location</span>
              </div>
              <span className="text-lg font-semibold text-[#F0E6DC]">{profile.location}</span>
            </div>
          </GlassPanel>
        </div>

        {/* ── SOCIAL LINKS — Large interactive cards ── */}
        {socialLinks.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-20 max-w-4xl mx-auto">
            {socialLinks.map((s, i) => (
              <motion.a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative rounded-2xl"
              >
                {/* Glow on hover */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-[#D4622A]/0 to-[#E8943A]/0 group-hover:from-[#D4622A]/15 group-hover:to-[#E8943A]/10 blur-xl transition-all duration-700 pointer-events-none" />
                {/* Gradient border */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[#D4622A]/20 via-transparent to-[#E8943A]/20 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Card body */}
                <div className="relative rounded-2xl bg-[#151010]/80 backdrop-blur-xl border border-[#2A1A12]/60 p-6 overflow-hidden">
                  <HudCorners />
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4622A]/15 to-[#E8943A]/10 border border-[#D4622A]/20 flex items-center justify-center group-hover:border-[#E8943A]/40 group-hover:shadow-[0_0_20px_#D4622A20] transition-all duration-500">
                        {s.isSvg ? (
                          <s.Icon width={22} height={22} className="text-[#E8943A] group-hover:text-[#F0E6DC] transition-colors duration-300" />
                        ) : (
                          <s.Icon size={22} className="text-[#E8943A] group-hover:text-[#F0E6DC] transition-colors duration-300" />
                        )}
                      </div>
                      <div>
                        <span className="block text-lg font-semibold text-[#F0E6DC] group-hover:text-[#E8943A] transition-colors duration-300">
                          {s.label}
                        </span>
                        <span className="block text-xs text-[#6B5B4F] mt-0.5">{s.description}</span>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-[#6B5B4F] group-hover:text-[#E8943A] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 mt-1"
                    />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {/* ── DIVIDER before bottom section ── */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-px bg-gradient-to-r from-transparent via-[#2A1A12] to-transparent mb-12 origin-center"
        />

        {/* ── BOTTOM SECTION: Brand + Nav + Copyright ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 pb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[#F0E6DC] via-[#E8943A] to-[#D4622A] bg-clip-text text-transparent">
              {profile.name}
            </h3>
            <p className="text-sm text-[#A89888] leading-relaxed max-w-xs">
              {profile.specialization}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#6B5B4F]">
              <Terminal size={12} />
              <span className="font-mono">Ready to collaborate</span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
                className="inline-block w-1.5 h-3.5 bg-[#E8943A] ml-0.5"
              />
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-xs font-mono tracking-[0.3em] text-[#6B5B4F] uppercase mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-[#D4622A]" />
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link, _i) => (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="group flex items-center gap-2.5 text-sm text-[#A89888] hover:text-[#F0E6DC] transition-colors duration-200"
                  >
                    <ChevronRight
                      size={12}
                      className="text-[#2A1A12] group-hover:text-[#E8943A] transition-colors duration-200"
                    />
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 w-0 group-hover:w-full h-px bg-gradient-to-r from-[#D4622A] to-[#E8943A] transition-all duration-300" />
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-xs font-mono tracking-[0.3em] text-[#6B5B4F] uppercase mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-[#E8943A]" />
              Quick Links
            </h4>
            <div className="space-y-3">
              {socialLinks.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-sm text-[#A89888] hover:text-[#F0E6DC] transition-colors duration-200"
                >
                  <div className="w-6 h-6 rounded-md bg-[#2A1A12]/50 border border-[#2A1A12] flex items-center justify-center group-hover:border-[#E8943A]/30 transition-colors duration-300">
                    {s.isSvg ? (
                      <s.Icon width={12} height={12} className="text-[#6B5B4F] group-hover:text-[#E8943A] transition-colors duration-300" />
                    ) : (
                      <s.Icon size={12} className="text-[#6B5B4F] group-hover:text-[#E8943A] transition-colors duration-300" />
                    )}
                  </div>
                  <span>{s.label}</span>
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#E8943A]" />
                </a>
              ))}
              {profile.social.email && (
                <a
                  href={`mailto:${profile.social.email}`}
                  className="group flex items-center gap-3 text-sm text-[#A89888] hover:text-[#F0E6DC] transition-colors duration-200"
                >
                  <div className="w-6 h-6 rounded-md bg-[#2A1A12]/50 border border-[#2A1A12] flex items-center justify-center group-hover:border-[#E8943A]/30 transition-colors duration-300">
                    <Mail size={12} className="text-[#6B5B4F] group-hover:text-[#E8943A] transition-colors duration-300" />
                  </div>
                  <span>Email</span>
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#E8943A]" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── ANIMATED FOOTER BAR ── */}
      <div className="relative">
        {/* Top line */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#2A1A12] to-transparent" />
        {/* Moving light */}
        <motion.div
          className="absolute top-0 h-px w-32 bg-gradient-to-r from-transparent via-[#E8943A]/60 to-transparent pointer-events-none"
          animate={{ left: ['-10%', '110%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-xs text-[#6B5B4F] font-mono flex items-center gap-1.5"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4622A]/60" />
              © <AnimatedYear /> {profile.name}. All rights reserved.
            </motion.p>
            {/* Status indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-2 text-xs text-[#6B5B4F] font-mono"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400/60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span>Available for work</span>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
