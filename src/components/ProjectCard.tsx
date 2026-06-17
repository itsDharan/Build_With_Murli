import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative rounded-2xl border backdrop-blur-sm transition-all duration-500 overflow-hidden ${
        project.highlight
          ? 'border-accent-indigo/40 bg-bg-card/80 accent-glow hover:border-accent-cyan/50'
          : 'border-border-card bg-bg-card/60 hover:border-accent-indigo/25'
      }`}
    >
      {/* Highlight badge */}
      {project.highlight && (
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-semibold tracking-wider uppercase accent-gradient text-white shadow-lg shadow-accent-indigo/20">
            Featured
          </span>
        </div>
      )}

      {/* Image area / placeholder */}
      <div className="relative h-48 sm:h-56 overflow-hidden bg-gradient-to-br from-[#151010] to-[#0D0806]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          /* Dark placeholder with title overlay */
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {/* Subtle grid */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `linear-gradient(rgba(212,98,42,0.4) 1px, transparent 1px),
                                  linear-gradient(90deg, rgba(212,98,42,0.4) 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
              }}
            />
            {/* Glow spot */}
            <div
              className={`absolute w-40 h-40 rounded-full blur-[80px] ${
                project.highlight ? 'bg-accent-indigo/10' : 'bg-accent-cyan/5'
              }`}
            />
            {/* Number */}
            <span className="relative text-7xl font-bold font-mono text-text-muted/[0.06] select-none">
              {String(index + 1).padStart(2, '0')}
            </span>
            {/* Title */}
            <span className="relative text-lg font-semibold text-text-muted/30 mt-2">
              {project.title}
            </span>
          </div>
        )}

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-bg-card/90 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 pt-4">
        {/* Title row */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <h3 className="text-xl font-bold text-text-primary leading-snug group-hover:text-white transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-accent-cyan font-medium mt-0.5">
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Meta row */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-text-muted px-2.5 py-1 rounded-md bg-bg-primary/50 border border-border-card">
            {project.year}
          </span>
          <span className="text-xs text-text-muted">
            {project.role}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-text-secondary leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Stack chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border border-accent-indigo/15 bg-accent-indigo/[0.06] text-text-secondary hover:border-accent-cyan/30 hover:text-accent-cyan transition-all duration-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Live project button — hidden when link is empty */}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white accent-gradient hover:shadow-lg hover:shadow-accent-indigo/20 transition-all duration-300"
          >
            <span>Live Project</span>
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </motion.div>
  );
}
