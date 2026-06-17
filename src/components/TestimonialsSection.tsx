import { usePortfolio } from '../hooks/usePortfolio';

export default function TestimonialsSection() {
  const { testimonials } = usePortfolio();

  // Conditionally hidden when no testimonials
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="relative py-28 lg:py-36 px-6 overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        {/* Section label */}
        <div className="mb-4">
          <span className="text-xs font-mono tracking-[0.3em] text-accent-cyan uppercase">
            05 — Testimonials
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold chrome-gradient leading-tight mb-14">
          What people say
        </h2>
      </div>

      {/* Marquee container */}
      <div className="relative w-full overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-bg-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-bg-primary to-transparent z-10 pointer-events-none" />

        {/* Scrolling track — duplicated for infinite loop */}
        <div className="marquee flex gap-6 w-max">
          {/* First set */}
          {testimonials.map((t, i) => (
            <div
              key={`a-${i}`}
              className="flex-shrink-0 w-[380px] rounded-2xl border border-border-card bg-bg-card/60 p-7 backdrop-blur-sm scroll-snap-align-start"
            >
              {/* Quote */}
              <p className="text-text-secondary italic leading-relaxed mb-6 text-[15px]">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                {/* Avatar circle with initial */}
                <div className="w-10 h-10 rounded-full accent-gradient flex items-center justify-center text-white font-bold text-sm shadow-md shadow-accent-indigo/20">
                  {t.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary uppercase tracking-wide">
                    {t.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {t.role}{t.company ? `, ${t.company}` : ''}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Duplicate set for seamless loop */}
          {testimonials.map((t, i) => (
            <div
              key={`b-${i}`}
              className="flex-shrink-0 w-[380px] rounded-2xl border border-border-card bg-bg-card/60 p-7 backdrop-blur-sm scroll-snap-align-start"
              aria-hidden="true"
            >
              <p className="text-text-secondary italic leading-relaxed mb-6 text-[15px]">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full accent-gradient flex items-center justify-center text-white font-bold text-sm shadow-md shadow-accent-indigo/20">
                  {t.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary uppercase tracking-wide">
                    {t.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {t.role}{t.company ? `, ${t.company}` : ''}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
