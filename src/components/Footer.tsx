import { useState, useRef } from 'react';
import type { SVGProps } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  Phone,
  Globe,
} from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';
import heroVideo from '../assets/img/Footer.mp4';

/* ─── Brand SVG icons (not in lucide-react) ─── */
function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={20} height={20} {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={20} height={20} {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={20} height={20} {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function SparklesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={14} height={14} {...props}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
      <path d="M4 17v2" />
      <path d="M5 18H3" />
    </svg>
  );
}

/* ─── Animation variants ─── */
const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (delay: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, delay, ease },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};

export default function Footer() {
  const { profile, education } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const videoScale = useTransform(scrollYProgress, [0, 0.5], [1.15, 1]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.3], [0.4, 0.7]);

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

  /* ─── Social links array ─── */
  const socials = [
    profile.social.github && {
      label: 'GitHub',
      href: profile.social.github,
      icon: <GithubIcon />,
    },
    profile.social.linkedin && {
      label: 'LinkedIn',
      href: profile.social.linkedin,
      icon: <LinkedinIcon />,
    },
    profile.social.instagram && {
      label: 'Instagram',
      href: profile.social.instagram,
      icon: <InstagramIcon />,
    },
    profile.social.website && {
      label: 'Website',
      href: profile.social.website,
      icon: <Globe size={20} />,
    },
  ].filter(Boolean) as { label: string; href: string; icon: React.JSX.Element }[];

  return (
    <footer id="contact" ref={sectionRef} className="ft-root">

      {/* ═══ Full-width video background ═══ */}
      <div className="ft-video-bg">
        <motion.div className="ft-video-scale-wrap" style={{ scale: videoScale }}>
          <motion.video
            src={heroVideo}
            autoPlay
            loop
            muted
            playsInline
            className="ft-video"
            style={{ opacity: videoOpacity }}
          />
        </motion.div>
        {/* Dark overlays */}
        <div className="ft-video-darken" />
        <div className="ft-video-gradient-top" />
        <div className="ft-video-gradient-bottom" />
        <div className="ft-video-radial" />
      </div>

      {/* ═══ Content floating on top of video ═══ */}
      <div className="ft-content-overlay">
        <motion.div
          className="ft-content-wrapper"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* ── Headline ── */}
          <motion.p variants={fadeUp} custom={0} className="ft-label">
            <SparklesIcon className="ft-label-icon" />
            GET IN TOUCH
          </motion.p>
          <motion.h2 variants={fadeUp} custom={0.1} className="ft-title">
            Let's Work<br />
            <span className="ft-title-accent">Together</span>
            <span className="ft-title-dot">.</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={0.2} className="ft-subtitle">
            Have a project in mind or just want to say hi?
            I'm always open to new ideas and collaborations.
          </motion.p>

          {/* ── Contact cards row ── */}
          <div className="ft-cards-row">
            {/* Email */}
            {profile.social.email && (
              <motion.div variants={scaleIn} custom={0.3} className="ft-card">
                <div className="ft-card-shine" />
                <div className="ft-card-icon">
                  <Mail size={20} />
                </div>
                <div className="ft-card-body">
                  <span className="ft-card-label">Email</span>
                  <a href={`mailto:${profile.social.email}`} className="ft-card-value">
                    {profile.social.email}
                  </a>
                </div>
                <div className="ft-card-actions">
                  <button
                    onClick={handleCopyEmail}
                    className="ft-copy-btn"
                    aria-label="Copy email"
                    title="Copy email address"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                  <a href={`mailto:${profile.social.email}`} className="ft-action-btn" aria-label="Send email">
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.div>
            )}

            {/* Phone */}
            {profile.social.phone && (
              <motion.div variants={scaleIn} custom={0.4} className="ft-card">
                <div className="ft-card-shine" />
                <div className="ft-card-icon">
                  <Phone size={20} />
                </div>
                <div className="ft-card-body">
                  <span className="ft-card-label">Phone</span>
                  <a href={`tel:${profile.social.phone.replace(/\s/g, '')}`} className="ft-card-value">
                    {profile.social.phone}
                  </a>
                </div>
                <div className="ft-card-actions">
                  <a href={`tel:${profile.social.phone.replace(/\s/g, '')}`} className="ft-action-btn" aria-label="Call">
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.div>
            )}
          </div>

          {/* ── LinkedIn CTA ── */}
          {profile.social.linkedin && (
            <motion.a
              variants={scaleIn}
              custom={0.5}
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="ft-cta"
            >
              <span className="ft-cta-text">LET'S CONNECT ON LINKEDIN</span>
              <ArrowUpRight size={22} className="ft-cta-arrow" />
              <span className="ft-cta-fill" />
            </motion.a>
          )}

          {/* ── Social grid ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="ft-socials"
          >
            {socials.map((s) => (
              <motion.a
                key={s.label}
                variants={staggerItem}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-chip"
              >
                {s.icon}
                <span>{s.label}</span>
                <ArrowUpRight size={14} className="ft-chip-arrow" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ═══ Credit row ═══ */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="ft-credits"
      >
        <div className="ft-credits-inner">
          <div className="ft-credits-divider" />
          <div className="ft-credits-row">
            <motion.div variants={fadeUp} custom={0.1} className="ft-credit-item">
              <span className="ft-credit-label">EDUCATION</span>
              <span className="ft-credit-val">
                {education?.[0]?.institution || 'National Institute of Technology Jamshedpur'}
              </span>
            </motion.div>
            <motion.div variants={fadeUp} custom={0.2} className="ft-credit-item">
              <span className="ft-credit-label">EXPERIENCE</span>
              <span className="ft-credit-val">Intern (BGSW)</span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
