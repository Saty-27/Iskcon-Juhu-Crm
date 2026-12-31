import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import ImageFrame from '@/components/common/ImageFrame';
import useReveal from '@/hooks/useReveal';
import type { Event, HomeSection } from '@shared/schema';

/**
 * "Upcoming Programs" on the deep purple band.
 *
 * Four cards sit in a row on desktop and become a swipeable rail below that;
 * the arrow controls drive the same rail at every width and disable
 * themselves at each end, so they never pretend to do something they cannot.
 *
 * Recurring programmes store their schedule as "Every Day · 5:00 AM - 9:00 PM",
 * which is split into the two metadata lines the reference shows. Dated events
 * fall back to a formatted date and time.
 */
const fmtDate = (v: string | Date) =>
  new Date(v).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const fmtTime = (v: string | Date) =>
  new Date(v).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });

/** Low-contrast mandala used to give the plum band some depth. */
const Mandala = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="none" stroke="currentColor">
    <circle cx="100" cy="100" r="96" strokeWidth="1" />
    <circle cx="100" cy="100" r="74" strokeWidth="1" />
    <circle cx="100" cy="100" r="40" strokeWidth="1" />
    <circle cx="100" cy="100" r="16" strokeWidth="1" />
    {Array.from({ length: 24 }, (_, i) => i * 15).map((a) => (
      <g key={a} transform={`rotate(${a} 100 100)`}>
        <path d="M100 26c7 10 11 20 11 30s-4 20-11 30c-7-10-11-20-11-30s4-20 11-30z" strokeWidth="0.8" />
        <path d="M100 4v12" strokeWidth="0.8" />
      </g>
    ))}
  </svg>
);

const ProgramsSection = () => {
  const reveal = useReveal<HTMLDivElement>();
  const railRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  // With four programmes every card fits on a wide screen, so the rail has
  // nothing to scroll. Showing arrows that can never do anything is worse
  // than hiding them; they come back as soon as more events are added.
  const [canScroll, setCanScroll] = useState(false);

  const { data: events = [] } = useQuery<Event[]>({ queryKey: ['/api/events'] });
  const { data: sections = [] } = useQuery<HomeSection[]>({ queryKey: ['/api/home-sections'] });

  const section = sections.find((s) => s.key === 'programs');
  const programs = events.filter((e) => e.isActive !== false).slice(0, 8);

  const sync = () => {
    const el = railRef.current;
    if (!el) return;
    setCanScroll(el.scrollWidth > el.clientWidth + 4);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    sync();
    const el = railRef.current;
    if (!el) return;
    el.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      el.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [programs.length]);

  const nudge = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' });
  };

  if (programs.length === 0) return null;

  return (
    <section className="t-root t-band-purple relative isolate overflow-hidden">
      {/* Centre glow, kept very low contrast so the cards stay the subject */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(60% 70% at 50% 38%, rgba(142,62,135,0.55) 0%, rgba(142,62,135,0) 72%)',
        }}
      />

      {/* Faint mandala detailing at either shoulder */}
      <Mandala className="pointer-events-none absolute -left-24 top-10 -z-10 w-[26rem] text-temple-gold/[0.07]" />
      <Mandala className="pointer-events-none absolute -right-28 bottom-0 -z-10 w-[30rem] text-temple-gold/[0.06]" />

      <div
        ref={reveal}
        className="t-reveal relative z-10 mx-auto max-w-shell px-4 sm:px-6 lg:px-8"
        style={{
          paddingTop: 'var(--t-section-y)',
          paddingBottom: 'calc(var(--t-section-y) + 3rem)',
        }}
      >
        {/* ---- Heading ---------------------------------------------------- */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            {section?.eyebrow && (
              <p className="t-eyebrow mb-2 !text-temple-gold">{section.eyebrow}</p>
            )}
            <h2
              className="t-display !text-white"
              style={{ fontSize: 'var(--t-step-h2)' }}
            >
              {section?.title ?? 'Join Our Spiritual Programs'}
            </h2>
          </div>

          {section?.ctaText && (
            <Link href={section.ctaLink || '/events'} className="t-btn t-btn-gold">
              {section.ctaText}
              <i className="ri-arrow-right-line" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* ---- Cards ------------------------------------------------------ */}
        <div className="relative">
          <div ref={railRef} className="t-rail -mx-1 gap-4 px-1 pb-1">
            {programs.map((e) => {
              const parts = (e.description || '')
                .split('·')
                .map((x) => x.trim())
                .filter(Boolean);
              const when = parts[0] || fmtDate(e.date as unknown as string);
              const at = parts[1] ?? (parts.length ? null : fmtTime(e.date as unknown as string));

              return (
                <article
                  key={e.id}
                  className="t-zoomwrap t-card t-hairline w-[82%] border border-temple-gold/40 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none sm:w-[46%] lg:w-[calc((100%-3rem)/4)]"
                >
                  <Link
                    href={e.slug ? `/event/${e.slug}` : `/events/${e.id}`}
                    className="block"
                  >
                    <ImageFrame
                      src={e.imageUrl}
                      alt={e.imageAlt || e.title}
                      ratio=""
                      className="h-[11.875rem] w-full sm:h-[11.25rem]"
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 300px"
                      label={e.title}
                      imgClassName="t-zoom"
                    />

                    <div className="bg-temple-cream px-4 py-4">
                      <h3 className="t-display !text-[1.02rem] !leading-snug">{e.title}</h3>

                      <div className="mt-3 flex items-end justify-between gap-3">
                        <div className="min-w-0 space-y-1.5">
                          <p className="flex items-center gap-2 font-sans text-[0.76rem] text-temple-ink-soft">
                            <i className="ri-calendar-2-line text-temple-magenta" aria-hidden="true" />
                            <span className="truncate">{when}</span>
                          </p>
                          {at && (
                            <p className="flex items-center gap-2 font-sans text-[0.76rem] text-temple-ink-soft">
                              <i className="ri-time-line text-temple-gold-deep" aria-hidden="true" />
                              <span className="truncate">{at}</span>
                            </p>
                          )}
                        </div>

                        <span
                          className="t-go flex-none"
                          style={{
                            background: 'transparent',
                            color: 'var(--t-gold-deep)',
                            border: '1px solid rgba(213,166,75,0.75)',
                          }}
                          aria-hidden="true"
                        >
                          <i className="ri-arrow-right-line text-sm" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>

          {/* ---- Rail controls -------------------------------------------- */}
          {canScroll && (
            <>
              <button
                type="button"
                onClick={() => nudge(-1)}
                disabled={atStart}
                aria-label="Previous programs"
                className="t-ctrl absolute -left-2 top-[32%] hidden bg-temple-plum/85 sm:inline-grid lg:-left-6"
              >
                <i className="ri-arrow-left-s-line text-xl" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => nudge(1)}
                disabled={atEnd}
                aria-label="Next programs"
                className="t-ctrl absolute -right-2 top-[32%] hidden bg-temple-plum/85 sm:inline-grid lg:-right-6"
              >
                <i className="ri-arrow-right-s-line text-xl" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
