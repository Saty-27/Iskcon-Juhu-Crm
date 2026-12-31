import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import ImageFrame from '@/components/common/ImageFrame';
import { Lotus } from '@/components/common/Ornaments';
import useReveal from '@/hooks/useReveal';
import type { ExploreCard, HomeSection } from '@shared/schema';

/**
 * "Explore Devotion" — a 3 x 2 grid of photographic cards on warm ivory.
 *
 * Each card reserves a landscape frame with a gold hairline, a dark gradient
 * at the foot for legibility, a white serif title and a circular arrow. The
 * zoom on hover is applied to the image alone so the title never re-renders
 * mid-transform and stays crisp.
 */
const ExploreSection = () => {
  const reveal = useReveal<HTMLDivElement>();
  const { data: cards = [] } = useQuery<ExploreCard[]>({ queryKey: ['/api/explore-cards'] });
  const { data: sections = [] } = useQuery<HomeSection[]>({ queryKey: ['/api/home-sections'] });

  const section = sections.find((s) => s.key === 'explore');
  if (cards.length === 0) return null;

  return (
    <section
      className="t-root t-band-ivory relative isolate z-0 -mt-10 overflow-hidden sm:-mt-14 lg:-mt-20"
      style={{ borderTopLeftRadius: '50% 4.5rem', borderTopRightRadius: '50% 4.5rem' }}
    >
      {/* Subtle gold ornamental detailing behind the grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0, rgba(213,166,75,0.9) 0, rgba(213,166,75,0) 55%)',
        }}
      />

      <div
        ref={reveal}
        className="t-reveal relative mx-auto max-w-[78.125rem] px-4 sm:px-6 lg:px-8"
        style={{
          paddingTop: 'calc(var(--t-section-y) + 2.5rem)',
          paddingBottom: 'var(--t-section-y)',
        }}
      >
        <header className="mb-10 text-center">
          <Lotus className="mx-auto mb-3 text-temple-gold" />
          <h2 className="t-display" style={{ fontSize: 'var(--t-step-h2)' }}>
            {section?.title ?? 'Explore Devotion'}
          </h2>
          {section?.subtitle && (
            <p className="t-body mx-auto mt-3 max-w-[56ch]">{section.subtitle}</p>
          )}
        </header>

        <div className="grid gap-[1.125rem] sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {cards.map((c, i) => (
            <Link
              key={c.id}
              href={c.link}
              aria-label={c.title}
              className="t-zoomwrap group relative block overflow-hidden rounded-[1.25rem] bg-temple-purple shadow-card transition-[transform,box-shadow] duration-[350ms] ease-out hover:-translate-y-1 hover:shadow-lift motion-reduce:transform-none motion-reduce:transition-none"
            >
              <ImageFrame
                src={c.imageUrl}
                alt={c.imageAlt || c.title}
                ratio="1.55 / 1"
                eager={i < 3}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 390px"
                label={c.title}
                imgClassName="t-zoom"
              >
                {/* Bottom-weighted scrim: enough for white type, not so much
                    that it veils the photograph. */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(30,10,25,0.85) 0%, rgba(30,10,25,0.35) 40%, rgba(30,10,25,0.02) 100%)',
                  }}
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-[1.125rem] pl-[1.375rem]">
                  <h3 className="t-display !text-[1.3rem] !text-white drop-shadow-sm sm:!text-[1.45rem]">
                    {c.title}
                  </h3>
                  <span
                    className="grid h-10 w-10 flex-none place-items-center rounded-full bg-temple-gold text-temple-purple transition-transform duration-[350ms] ease-out group-hover:translate-x-[3px] motion-reduce:transform-none sm:h-[2.75rem] sm:w-[2.75rem]"
                    aria-hidden="true"
                  >
                    <i className="ri-arrow-right-line text-base" />
                  </span>
                </div>
              </ImageFrame>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
