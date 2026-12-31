import { Fragment, useEffect, useState } from 'react';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import ImageFrame from '@/components/common/ImageFrame';
import { GoldDivider } from '@/components/common/Ornaments';
import type { Banner, QuickLink } from '@shared/schema';

/**
 * Hero band plus the quick-access panel that overlaps its lower edge.
 *
 * The hero is full-bleed and cinematic: a wide photographic frame, a deep
 * purple wash falling away to the right so the deities stay visible, and gold
 * ornamental detailing drawn as vectors at the corners.
 *
 * The last word of the banner title takes the gold treatment, so an admin
 * typing "ISKCON Juhu" gets ivory "ISKCON" over gold "Juhu" with no markup.
 */
const splitTitle = (title: string) => {
  const parts = title.trim().split(/\s+/);
  if (parts.length === 1) return { lead: parts[0], accent: '' };
  return { lead: parts.slice(0, -1).join(' '), accent: parts[parts.length - 1] };
};

/**
 * Gold flourish for the hero corners: a double scroll bracket with a small
 * finial. Drawn at a fixed size and placed per-corner (rather than stretched
 * across the hero with preserveAspectRatio="none") so the curves keep their
 * geometry instead of smearing on wide screens.
 */
const Corner = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="0 0 150 150"
    width="150"
    height="150"
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
  >
    <g strokeWidth="1.4" opacity="0.9">
      <path d="M2 86V22A20 20 0 0 1 22 2h64" />
      <path d="M2 86V22A20 20 0 0 1 22 2h64" transform="translate(9 9)" opacity="0.5" />
    </g>
    <g strokeWidth="1.2" opacity="0.8">
      {/* inner scroll */}
      <path d="M20 54V32a12 12 0 0 1 12-12h22" />
      <path d="M32 44c0-7 5-12 12-12" opacity="0.7" />
      <circle cx="20" cy="20" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="62" cy="11" r="1.6" fill="currentColor" stroke="none" opacity="0.7" />
      <circle cx="11" cy="62" r="1.6" fill="currentColor" stroke="none" opacity="0.7" />
    </g>
  </svg>
);

/** Hanging temple lamp, used along the hero's top edge. */
const Lamp = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="0 0 40 92"
    width="40"
    height="92"
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
  >
    <path d="M20 0v26" opacity=".75" />
    <path d="M8 26h24l-4 13H12z" opacity=".9" />
    <path d="M11 39c0 7 4 11 9 11s9-4 9-11" opacity=".9" />
    <path d="M20 50v9" opacity=".7" />
    <path d="M20 59c3 3 4 6 4 9 0 4-2 6-4 6s-4-2-4-6c0-3 1-6 4-9z" opacity=".95" />
    <circle cx="20" cy="26" r="2" fill="currentColor" stroke="none" />
  </svg>
);

const Hero = () => {
  const [index, setIndex] = useState(0);
  const { data: banners = [] } = useQuery<Banner[]>({ queryKey: ['/api/banners'] });
  const { data: quickLinks = [] } = useQuery<QuickLink[]>({ queryKey: ['/api/quick-links'] });

  const slides = banners.filter((b) => b.isActive);
  const slide = slides[index];

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => window.clearInterval(id);
  }, [slides.length]);

  const { lead, accent } = splitTitle(slide?.title ?? 'ISKCON Juhu');

  return (
    <section className="t-root bg-temple-ivory">
      {/* ---- Hero ---------------------------------------------------------- */}
      <div className="relative isolate overflow-hidden bg-temple-plum">
        <ImageFrame
          src={slide?.imageUrl}
          alt={slide?.imageAlt || slide?.title || 'ISKCON Juhu deities'}
          ratio=""
          eager
          sizes="100vw"
          label="Hero photograph"
          className="h-[30rem] w-full sm:h-[34rem] lg:h-[clamp(34rem,41vw,40rem)]"
        >
          {/* Readability wash. On wide screens it holds the left third solid
              and then falls away quickly, so the copy stays legible while the
              deities are left fully saturated rather than veiled. On narrow
              screens the copy sits over the art, so it runs top-to-bottom. */}
          <div
            className="absolute inset-0 hidden sm:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(49,5,45,0.96) 0%, rgba(49,5,45,0.93) 26%, rgba(49,5,45,0.62) 44%, rgba(49,5,45,0.18) 62%, rgba(49,5,45,0) 80%)',
            }}
          />
          <div
            className="absolute inset-0 sm:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(49,5,45,0.88) 0%, rgba(49,5,45,0.74) 48%, rgba(49,5,45,0.93) 100%)',
            }}
          />

          {/* Warm lamp light in the upper corners and a gentle vignette —
              the glow the reference gets from the photograph itself, added
              here so the band reads warm whichever image is uploaded. */}
          <div
            className="absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(38% 60% at 4% 0%, rgba(245,196,112,0.22) 0%, rgba(245,196,112,0) 70%), radial-gradient(34% 55% at 97% 2%, rgba(245,196,112,0.20) 0%, rgba(245,196,112,0) 70%)',
            }}
          />
          <div
            className="absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(120% 80% at 50% 45%, rgba(49,5,45,0) 55%, rgba(49,5,45,0.42) 100%)',
            }}
          />
        </ImageFrame>

        {/* Ornamental gold frame -------------------------------------------- */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            boxShadow:
              'inset 0 0 0 1.5px rgba(213,166,75,0.85), inset 0 0 0 7px rgba(49,5,45,0.28), inset 0 0 0 8px rgba(213,166,75,0.45)',
          }}
        />

        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Corner className="absolute left-1.5 top-1.5 text-temple-gold" />
          <Corner className="absolute right-1.5 top-1.5 -scale-x-100 text-temple-gold" />
          <Corner className="absolute bottom-1.5 left-1.5 -scale-y-100 text-temple-gold" />
          <Corner className="absolute bottom-1.5 right-1.5 -scale-100 text-temple-gold" />

          <Lamp className="absolute left-[7.5rem] top-0 hidden text-temple-gold/80 lg:block" />
          <Lamp className="absolute right-[7.5rem] top-0 hidden text-temple-gold/80 lg:block" />
        </div>

        {/* Copy -------------------------------------------------------------- */}
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-shell px-5 pb-16 sm:px-6 lg:px-8">
            <div className="max-w-[33rem]">
              {slide?.eyebrow && (
                <p className="mb-4 flex items-center gap-3 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-temple-gold">
                  <span className="h-px w-10 bg-temple-gold/60" aria-hidden="true" />
                  {slide.eyebrow}
                  <span className="h-px w-10 bg-temple-gold/60" aria-hidden="true" />
                </p>
              )}

              <h1
                className="t-display !text-white"
                style={{ fontSize: 'var(--t-step-h1)', fontWeight: 700, lineHeight: 1.02 }}
              >
                {lead}
                {accent && (
                  <>
                    <br />
                    <span className="text-temple-gold">{accent}</span>
                  </>
                )}
              </h1>

              {slide?.subtitle && (
                <p
                  className="t-display mt-4 max-w-[22ch] !font-normal !leading-snug !text-white"
                  style={{ fontSize: 'var(--t-step-h3)' }}
                >
                  {slide.subtitle}
                </p>
              )}

              {slide?.description && (
                <p className="t-body mt-4 max-w-[30rem] !text-white/80">{slide.description}</p>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {slide?.buttonText && (
                  <Link href={slide.buttonLink || '/contact'} className="t-btn t-btn-magenta">
                    {slide.buttonText}
                  </Link>
                )}
                {slide?.secondaryButtonText && (
                  <Link
                    href={slide.secondaryButtonLink || '/donate'}
                    className="t-btn"
                    style={{
                      background: 'rgba(49,5,45,0.55)',
                      color: '#fff',
                      border: '1px solid rgba(213,166,75,0.6)',
                    }}
                  >
                    {slide.secondaryButtonText}
                    <i className="ri-heart-3-line text-temple-gold" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Slide dots -------------------------------------------------------- */}
        {slides.length > 1 && (
          <div className="absolute bottom-5 left-1/2 z-[2] flex -translate-x-1/2 gap-2">
            {slides.map((b, i) => (
              <button
                key={b.id}
                type="button"
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-7 bg-temple-gold' : 'w-3 bg-white/45 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* ---- Quick access ---------------------------------------------------- */}
      {quickLinks.length > 0 && (
        <div className="relative z-20 mx-auto -mt-11 max-w-[68rem] px-4 sm:-mt-14 sm:px-6 lg:px-8">
          <nav
            aria-label="Quick access"
            className="t-hairline grid grid-cols-2 items-stretch rounded-[1.75rem] border border-temple-gold/45 bg-temple-cream px-2 py-2 shadow-card sm:grid-cols-3 lg:flex lg:rounded-full lg:px-3"
          >
            {quickLinks.map((q, i) => (
              <Fragment key={q.id}>
                {i > 0 && <GoldDivider className="my-4 hidden lg:block" />}
                <Link
                  href={q.link}
                  className="group flex min-h-[6rem] flex-1 flex-col items-center justify-center gap-2 rounded-2xl px-2 py-3 text-center transition-colors hover:bg-temple-ivory lg:min-h-[5.25rem] lg:rounded-full lg:px-3"
                >
                  <i
                    className={`${q.icon} text-[1.9rem] leading-none text-temple-magenta transition-transform duration-200 group-hover:-translate-y-0.5`}
                    aria-hidden="true"
                  />
                  <span className="font-sans text-[0.875rem] font-semibold leading-[1.3] text-temple-purple">
                    {q.label}
                    {q.sublabel && (
                      <>
                        <br />
                        <span className="font-medium">{q.sublabel}</span>
                      </>
                    )}
                  </span>
                </Link>
              </Fragment>
            ))}
          </nav>
        </div>
      )}
    </section>
  );
};

export default Hero;
