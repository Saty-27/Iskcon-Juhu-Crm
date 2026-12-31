import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import ImageFrame from '@/components/common/ImageFrame';
import type { HomeSection, Quote } from '@shared/schema';

/**
 * Panoramic quote banner.
 *
 * A wide photographic frame sits behind a warm sunset wash; the temple
 * skyline and the meditating figure are drawn as vectors over it so they stay
 * sharp at any density and do not depend on the photograph that gets uploaded.
 */
const QuoteBanner = () => {
  const [index, setIndex] = useState(0);
  const { data: quotes = [] } = useQuery<Quote[]>({ queryKey: ['/api/quotes'] });
  const { data: sections = [] } = useQuery<HomeSection[]>({ queryKey: ['/api/home-sections'] });

  const banner = sections.find((s) => s.key === 'quote');
  const active = quotes.filter((q) => q.isActive);

  useEffect(() => {
    if (active.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % active.length), 8000);
    return () => window.clearInterval(id);
  }, [active.length]);

  if (active.length === 0) return null;
  const quote = active[index % active.length];

  return (
    <section className="t-root relative isolate overflow-hidden">
      {/* Photographic plate ------------------------------------------------ */}
      <ImageFrame
        src={banner?.imageUrl}
        alt={banner?.imageAlt || 'Sunset over the temple'}
        ratio=""
        sizes="100vw"
        label="Panoramic banner photograph"
        className="absolute inset-0 -z-20 h-full w-full"
      />

      {/* Warm sunset wash --------------------------------------------------- */}
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(180deg, rgba(126,47,110,0.92) 0%, rgba(176,74,114,0.90) 38%, rgba(214,116,110,0.90) 70%, rgba(234,150,112,0.92) 100%)',
        }}
      />
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(52% 110% at 76% 112%, rgba(255,214,150,0.55) 0%, rgba(255,214,150,0) 62%)',
        }}
      />

      {/* Temple silhouettes along the foot ---------------------------------- */}
      <svg
        viewBox="0 0 1200 150"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 -z-10 h-14 w-full text-[#5c1f4e]/35 sm:h-20"
        aria-hidden="true"
        fill="currentColor"
      >
        <path d="M0 126h52l8-22 7 22h44l6-30 7 30h56l11-40 10 40h68l9-27 8 27h62l13-47 12 47h76l9-32 9 32h68l11-42 11 42h84l8-25 8 25h70l12-36 11 36h82l9-27 9 27h58v24H0z" />
      </svg>

      {/* Meditating figure --------------------------------------------------- */}
      <svg
        viewBox="0 0 160 170"
        className="absolute bottom-0 right-[8%] -z-10 hidden h-[62%] max-h-[9rem] w-auto text-[#4e1a44]/70 sm:block"
        aria-hidden="true"
        fill="currentColor"
      >
        <circle cx="80" cy="32" r="18" />
        <path d="M80 54c-17 0-30 12-33 29l-5 29c-1 7 3 12 10 12h56c7 0 11-5 10-12l-5-29c-3-17-16-29-33-29z" />
        <path d="M30 136c12-10 28-15 50-15s38 5 50 15c5 4 3 10-4 10H34c-7 0-9-6-4-10z" />
      </svg>

      <div className="relative mx-auto flex max-w-[1000px] flex-col items-center px-6 py-16 text-center sm:py-20">
        <blockquote className="relative">
          <span
            className="t-display pointer-events-none absolute -left-8 -top-4 select-none !text-[2.8rem] !leading-none !text-temple-gold/90 sm:-left-12"
            aria-hidden="true"
          >
            &ldquo;
          </span>

          <p
            className="t-display !text-white"
            style={{ fontSize: 'var(--t-step-h2)', fontWeight: 600 }}
          >
            {quote.text}
          </p>

          <span
            className="t-display pointer-events-none absolute -bottom-8 -right-6 select-none !text-[2.8rem] !leading-none !text-temple-gold/90 sm:-right-10"
            aria-hidden="true"
          >
            &rdquo;
          </span>
        </blockquote>

        {quote.source && (
          <cite className="mt-6 font-sans text-[0.9rem] font-medium not-italic text-white/92">
            — {quote.source}
          </cite>
        )}

        {active.length > 1 && (
          <div className="mt-6 flex gap-1.5">
            {active.map((q, i) => (
              <button
                key={q.id}
                type="button"
                aria-label={`Show quote ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default QuoteBanner;
