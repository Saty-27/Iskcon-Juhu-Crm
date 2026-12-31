import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import ImageFrame from '@/components/common/ImageFrame';
import { Laurel } from '@/components/common/Ornaments';
import TempleArt from './TempleArt';
import { ARCH_CLIP_ID, TempleArchDefs, TempleArchOutline } from './TempleArch';
import useReveal from '@/hooks/useReveal';
import aboutBackdrop from '@/assets/about-krishna-bg.webp';
import aboutBackdropPortrait from '@/assets/about-krishna-bg-portrait.webp';
import type { HomeAbout, Stat } from '@shared/schema';

/**
 * "About ISKCON Juhu".
 *
 * The whole band is the illustrated backdrop — Krishna with the flute, the
 * temple, the lotus corners and the scalloped gold border all come from one
 * artwork plate that spans the section edge to edge, rather than from a
 * boxed-in panel. The content sits over it.
 *
 * A cream scrim keeps the copy legible where it crosses the illustration; it
 * is weighted to the left so the figure stays visible on the right.
 */
const AboutSection = () => {
  const reveal = useReveal<HTMLDivElement>();
  const { data: about } = useQuery<HomeAbout>({ queryKey: ['/api/home-about'] });
  const { data: stats = [] } = useQuery<Stat[]>({ queryKey: ['/api/stats'] });

  const activeStats = stats.filter((s) => s.isActive).slice(0, 3);
  const clip = `url(#${ARCH_CLIP_ID})`;

  return (
    <section
      className="t-root relative isolate z-0 -mt-12 overflow-hidden bg-temple-cream sm:-mt-16 lg:-mt-24"
      style={{ borderTopLeftRadius: '50% 5.5rem', borderTopRightRadius: '50% 5.5rem' }}
    >
      <TempleArchDefs />

      {/* ---- Full-bleed artwork ------------------------------------------
          Two plates: the landscape one for wide screens, the portrait one
          below 1024px. Swapping the art beats cropping a single landscape
          plate, which would push Krishna off the edge on a phone. */}
      <picture>
        <source media="(max-width: 1023px)" srcSet={aboutBackdropPortrait} />
        <img
          src={aboutBackdrop}
          alt=""
          aria-hidden="true"
          decoding="async"
          sizes="100vw"
          /* Held back so the illustration reads as a watermark the copy can
             sit on, rather than competing with it. */
          className="pointer-events-none absolute inset-y-0 left-0 -z-20 h-full w-full max-w-none object-cover object-[70%_top] opacity-[0.7] lg:left-auto lg:right-[-24%] lg:w-[128%] lg:object-center lg:opacity-[0.8]"
        />
      </picture>

      {/* A light lift under the copy only; the figure keeps its detail. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,243,223,0.58) 0%, rgba(255,243,223,0.46) 52%, rgba(255,243,223,0.10) 74%, rgba(255,243,223,0) 88%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 lg:hidden"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,243,223,0.70) 0%, rgba(255,243,223,0.66) 55%, rgba(255,243,223,0.34) 100%)',
        }}
      />

      <div
        ref={reveal}
        className="t-reveal relative mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8"
        style={{
          paddingTop: 'calc(var(--t-section-y) + 3.5rem)',
          paddingBottom: 'var(--t-section-y)',
        }}
      >
        <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:gap-14 lg:pr-[10rem] xl:pr-[12rem]">
          {/* ---- Arched photograph ------------------------------------- */}
          <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
            <TempleArchOutline
              className="pointer-events-none absolute -inset-[0.85rem] text-temple-gold/55"
              width={1}
            />

            {/* Gold rim: the padding shows through as a band because the
                child is clipped by the same arch, inset by that padding. */}
            <div
              className="relative p-[3px]"
              style={{ clipPath: clip, WebkitClipPath: clip, background: 'var(--t-gold)' }}
            >
              <ImageFrame
                src={about?.imageUrl}
                alt={about?.imageAlt || 'ISKCON Juhu temple'}
                ratio="300 / 250"
                sizes="(max-width: 1024px) 88vw, 440px"
                label="Temple photograph"
                className="w-full"
                imgClassName="object-[center_28%] contrast-[1.1] saturate-[1.12] brightness-[1.02]"
                style={{ clipPath: clip, WebkitClipPath: clip }}
                placeholderArt={
                  <div className="absolute inset-0 flex items-end justify-center pb-[4%]">
                    <TempleArt className="w-[94%] text-temple-gold-deep/55" />
                  </div>
                }
              />
            </div>

            <span
              aria-hidden="true"
              className="absolute left-1/2 top-[-1.75rem] h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-temple-gold"
            />
          </div>

          {/* ---- Copy --------------------------------------------------- */}
          <div>
            {about?.eyebrow && <p className="t-eyebrow mb-3 !tracking-[0.2em]">{about.eyebrow}</p>}

            <h2
              className="t-display max-w-[20ch] !leading-[1.12]"
              style={{ fontSize: 'var(--t-step-h2)', fontWeight: 700 }}
            >
              {about?.title ?? 'A Place for Devotion, Learning and Service'}
            </h2>

            {about?.description && <p className="t-body mt-5 max-w-[46ch]">{about.description}</p>}

            {about?.buttonText && (
              <Link href={about.buttonLink || '/about'} className="t-btn t-btn-magenta mt-7">
                {about.buttonText}
                <i className="ri-arrow-right-line" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {/* ---- Statistics ---------------------------------------------- */}
        {activeStats.length > 0 && (
          <dl className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {activeStats.map((s) => (
              <div
                key={s.id}
                className="t-hairline flex items-center justify-center gap-3 rounded-[1.25rem] border border-temple-gold/40 bg-[rgba(255,248,234,0.72)] px-5 py-7 shadow-card backdrop-blur-[2px] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lift motion-reduce:transform-none motion-reduce:transition-none sm:gap-4"
              >
                <Laurel className="flex-none text-temple-gold" />

                <div className="text-center">
                  <dt
                    className="t-display whitespace-nowrap !text-temple-purple"
                    style={{ fontSize: 'clamp(1.85rem, 1.35rem + 1.5vw, 2.5rem)', fontWeight: 700 }}
                  >
                    {s.value}
                    {s.suffix && (
                      <span
                        className={`text-[0.72em] ${/^[A-Za-z]/.test(s.suffix) ? 'pl-1.5' : ''}`}
                      >
                        {s.suffix}
                      </span>
                    )}
                  </dt>
                  <dd className="mt-1.5 font-sans text-[0.95rem] font-semibold leading-snug text-temple-ink">
                    {s.label}
                  </dd>
                </div>

                <Laurel flip className="flex-none text-temple-gold" />
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
};

export default AboutSection;
