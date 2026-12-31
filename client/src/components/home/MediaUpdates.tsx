import { useState } from 'react';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import ImageFrame from '@/components/common/ImageFrame';
import { GoldRule } from '@/components/common/Ornaments';
import useReveal from '@/hooks/useReveal';
import type { BlogPost, HomeSection, Video } from '@shared/schema';

/**
 * "Media & Updates" on warm ivory: a three-up video grid, then the latest
 * posts beside the Bhagavad Gita promotional card.
 *
 * Videos open in a modal rather than navigating away, so a visitor keeps
 * their place on the page.
 */
/** Returns an embeddable URL, or null when the link is not a single video
 *  (a channel or playlist link, for instance) and must be opened on YouTube. */
const embedUrl = (url: string) => {
  const id =
    url.match(/[?&]v=([\w-]{6,})/)?.[1] ??
    url.match(/youtu\.be\/([\w-]{6,})/)?.[1] ??
    url.match(/embed\/([\w-]{6,})/)?.[1];
  return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
};

const fmtDate = (v: string | Date | null) =>
  v
    ? new Date(v).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    : '';

const MediaUpdates = () => {
  const reveal = useReveal<HTMLDivElement>();
  const [playing, setPlaying] = useState<Video | null>(null);

  const { data: videos = [] } = useQuery<Video[]>({ queryKey: ['/api/videos'] });
  const { data: posts = [] } = useQuery<BlogPost[]>({ queryKey: ['/api/blog-posts'] });
  const { data: sections = [] } = useQuery<HomeSection[]>({ queryKey: ['/api/home-sections'] });

  const media = sections.find((s) => s.key === 'media');
  const updatesHeading = sections.find((s) => s.key === 'updates');
  const gita = sections.find((s) => s.key === 'gita_promo');

  const topVideos = [...videos].sort((a, b) => a.order - b.order).slice(0, 3);
  const latest = posts.filter((p) => p.isPublished).slice(0, 3);

  return (
    <section className="t-root t-band-ivory relative overflow-hidden">
      <div
        ref={reveal}
        className="t-reveal relative mx-auto max-w-shell px-4 sm:px-6 lg:px-8"
        style={{ paddingTop: 'var(--t-section-y)', paddingBottom: 'var(--t-section-y)' }}
      >
        {/* ---- Heading ---------------------------------------------------- */}
        <header className="mb-10 text-center">
          <div className="mb-2 flex items-center justify-center gap-4 text-temple-gold">
            <GoldRule className="hidden sm:block" width={110} />
            <h2 className="t-display whitespace-nowrap" style={{ fontSize: 'var(--t-step-h2)' }}>
              {media?.title ?? 'Media & Updates'}
            </h2>
            <GoldRule className="hidden sm:block" width={110} />
          </div>
          {media?.subtitle && <p className="t-body mx-auto max-w-[60ch]">{media.subtitle}</p>}
        </header>

        {/* ---- Video grid -------------------------------------------------- */}
        {topVideos.length > 0 && (
          <div className="mb-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topVideos.map((v) => (
              <article key={v.id} className="t-zoomwrap t-card t-hairline border border-temple-gold/35">
                <button
                  type="button"
                  onClick={() => {
                    // Only open the in-page player for a real video link;
                    // channel and playlist links go to YouTube instead.
                    if (embedUrl(v.youtubeUrl)) setPlaying(v);
                    else window.open(v.youtubeUrl, '_blank', 'noopener,noreferrer');
                  }}
                  className="block w-full text-left"
                  aria-label={`Play ${v.title}`}
                >
                  <ImageFrame
                    src={v.thumbnailUrl}
                    alt={v.thumbnailAlt || v.title}
                    ratio="16 / 9"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px"
                    label={v.title}
                    imgClassName="t-zoom"
                  >
                    <span className="absolute inset-0 bg-temple-plum/15" aria-hidden="true" />
                    <span
                      className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/92 shadow-pill"
                      aria-hidden="true"
                    >
                      <i className="ri-play-fill text-2xl leading-none text-temple-magenta" />
                    </span>
                    {v.duration && (
                      <span className="absolute bottom-2.5 right-2.5 rounded-md bg-temple-plum/85 px-2 py-0.5 font-sans text-[0.72rem] font-medium text-white">
                        {v.duration}
                      </span>
                    )}
                  </ImageFrame>

                  <div className="bg-temple-cream px-4 py-3.5">
                    <h3 className="font-sans text-[0.9rem] font-semibold leading-snug text-temple-magenta">
                      {v.title}
                    </h3>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}

        {/* ---- Latest updates + Gita promo ---------------------------------- */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div>
            <h3 className="t-display mb-5" style={{ fontSize: 'var(--t-step-h3)' }}>
              {updatesHeading?.title ?? 'Latest Updates'}
            </h3>

            {latest.length === 0 ? (
              <p className="t-body">No updates have been published yet.</p>
            ) : (
              <ul className="space-y-3">
                {latest.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="t-rowhover t-hairline flex items-center gap-4 rounded-[var(--t-r-md)] border border-temple-cream-300 bg-white p-3 transition-colors hover:border-temple-gold/50"
                    >
                      <ImageFrame
                        src={p.imageUrl}
                        alt={p.imageAlt || p.title}
                        ratio="4 / 3"
                        sizes="92px"
                        className="w-[5.75rem] flex-none rounded-lg"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-sans text-[0.88rem] font-semibold leading-snug text-temple-purple">
                          {p.title}
                        </h4>
                        <p className="mt-1.5 flex items-center gap-1.5 font-sans text-[0.74rem] text-temple-ink-soft">
                          <i className="ri-calendar-2-line text-temple-gold-deep" aria-hidden="true" />
                          {fmtDate(p.publishedAt)}
                        </p>
                      </div>
                      <span className="t-go t-go-outline flex-none" aria-hidden="true">
                        <i className="ri-arrow-right-line text-sm" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Promotional card ------------------------------------------------ */}
          {gita && (
            <article className="relative isolate flex min-h-[18rem] flex-col justify-between overflow-hidden rounded-[var(--t-r-lg)] bg-temple-purple p-6 shadow-card">
              <ImageFrame
                src={gita.imageUrl}
                alt={gita.imageAlt || gita.title}
                ratio=""
                sizes="(max-width: 1024px) 92vw, 460px"
                label="Promotional photograph"
                className="absolute inset-0 -z-10 h-full w-full"
              />
              <div
                className="absolute inset-0 -z-10"
                aria-hidden="true"
                style={{
                  background:
                    'linear-gradient(100deg, rgba(67,11,61,0.96) 0%, rgba(67,11,61,0.86) 46%, rgba(49,5,45,0.52) 100%)',
                }}
              />

              <div>
                {gita.eyebrow && <p className="t-eyebrow !text-temple-gold">{gita.eyebrow}</p>}
                <h3
                  className="t-display mt-2 max-w-[14ch] !text-white"
                  style={{ fontSize: 'var(--t-step-h3)' }}
                >
                  {gita.title}
                </h3>
                {gita.subtitle && (
                  <p className="t-body mt-3 max-w-[30ch] !text-white/80">{gita.subtitle}</p>
                )}
              </div>

              {gita.ctaText && (
                <Link href={gita.ctaLink || '/bhagavad-gita'} className="t-btn t-btn-magenta mt-6 self-start">
                  {gita.ctaText}
                  <i className="ri-arrow-right-line" aria-hidden="true" />
                </Link>
              )}
            </article>
          )}
        </div>
      </div>

      {/* ---- Video modal ---------------------------------------------------- */}
      <Dialog open={Boolean(playing)} onOpenChange={(o) => !o && setPlaying(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="font-display text-temple-purple">{playing?.title}</DialogTitle>
          </DialogHeader>
          {playing && embedUrl(playing.youtubeUrl) && (
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
              <iframe
                src={embedUrl(playing.youtubeUrl) as string}
                title={playing.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default MediaUpdates;
