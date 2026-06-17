import { Mail, Globe, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Social } from '../types/portfolio';
import type { ComponentType, SVGProps } from 'react';

// ── Brand SVG icons (not available in lucide-react) ──────────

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

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// ── Config ────────────────────────────────────────────────────

interface SocialLinksProps {
  social: Social;
  variant?: 'pills' | 'icons';
  className?: string;
}

type SocialKey = keyof Social;

interface SocialItem {
  key: SocialKey;
  Icon: ComponentType<{ size?: number; className?: string }> | ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  isLink: boolean;
  isSvg?: boolean;
}

const SOCIAL_CONFIG: SocialItem[] = [
  { key: 'github', Icon: GithubIcon, label: 'GitHub', isLink: true, isSvg: true },
  { key: 'linkedin', Icon: LinkedinIcon, label: 'LinkedIn', isLink: true, isSvg: true },
  { key: 'instagram', Icon: InstagramIcon, label: 'Instagram', isLink: true, isSvg: true },
  { key: 'email', Icon: Mail, label: 'Email', isLink: false },
  { key: 'phone', Icon: Phone, label: 'Phone', isLink: false },
  { key: 'website', Icon: Globe, label: 'Website', isLink: true },
];

export default function SocialLinks({ social, variant = 'pills', className = '' }: SocialLinksProps) {
  const visibleSocials = SOCIAL_CONFIG.filter((s) => {
    const value = social[s.key];
    return value && value.trim() !== '';
  });

  if (visibleSocials.length === 0) return null;

  const getHref = (key: string, value: string) => {
    if (key === 'email') return `mailto:${value}`;
    if (key === 'phone') return `tel:${value.replace(/\s/g, '')}`;
    return value;
  };

  const renderIcon = (item: SocialItem, size: number, iconClassName: string) => {
    if (item.isSvg) {
      const SvgIcon = item.Icon as ComponentType<SVGProps<SVGSVGElement>>;
      return <SvgIcon width={size} height={size} className={iconClassName} />;
    }
    const LucideIcon = item.Icon as ComponentType<{ size?: number; className?: string }>;
    return <LucideIcon size={size} className={iconClassName} />;
  };

  if (variant === 'icons') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        {visibleSocials.map((s, i) => {
          const value = social[s.key];
          return (
            <motion.a
              key={s.key}
              href={getHref(s.key, value)}
              target={s.isLink ? '_blank' : undefined}
              rel={s.isLink ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.4 }}
              className="p-2.5 rounded-xl border border-border-card bg-bg-card/50 text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/5"
              aria-label={s.label}
            >
              {renderIcon(s, 18, '')}
            </motion.a>
          );
        })}
      </div>
    );
  }

  // Pills variant (default — used in hero)
  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      {visibleSocials.map((s, i) => {
        const value = social[s.key];
        return (
          <motion.a
            key={s.key}
            href={getHref(s.key, value)}
            target={s.isLink ? '_blank' : undefined}
            rel={s.isLink ? 'noopener noreferrer' : undefined}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + 0.08 * i, duration: 0.5, ease: 'easeOut' }}
            className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-border-card bg-bg-card/60 text-text-secondary hover:border-accent-indigo/40 hover:text-text-primary transition-all duration-300 hover:shadow-lg hover:shadow-accent-indigo/5 backdrop-blur-sm"
          >
            {renderIcon(
              s,
              16,
              'text-text-muted group-hover:text-accent-cyan transition-colors duration-300'
            )}
            <span className="text-sm font-medium">{s.label}</span>
          </motion.a>
        );
      })}
    </div>
  );
}
