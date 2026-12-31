import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Helmet } from "react-helmet";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ImageFrame from "@/components/common/ImageFrame";
import { GoldDivider } from "@/components/common/Ornaments";
import useReveal from "@/hooks/useReveal";

interface AboutPageData {
  eyebrow: string;
  title: string;
  subtitle: string | null;
  heroImageUrl: string | null;
  heroImageAlt: string | null;
  metaDescription: string | null;
}

interface AboutSection {
  id: number;
  anchor: string;
  eyebrow: string | null;
  title: string;
  body: string;
  imageUrl: string | null;
  imageAlt: string | null;
  layout: string;
  isActive: boolean;
  sortOrder: number;
}

interface Stat {
  id: number;
  value: number;
  suffix: string;
  label: string;
  isActive: boolean;
}

interface FooterSettings {
  address: string | null;
  phone: string | null;
  email: string | null;
  templeHours: string | null;
  templeHoursSpecial: string | null;
}

/** One content band. The image swaps sides according to the stored layout. */
const SectionBand = ({ section, index }: { section: AboutSection; index: number }) => {
  const reveal = useReveal();
  const isFull = section.layout === "full" || !section.imageUrl;
  const imageFirst = section.layout === "left";

  return (
    <section
      id={section.anchor}
      ref={reveal}
      className={`t-reveal scroll-mt-28 px-5 py-12 sm:px-8 lg:py-16 ${
        index % 2 === 1 ? "bg-[var(--t-ivory)]" : "bg-white"
      }`}
    >
      <div
        className={
          isFull
            ? "mx-auto max-w-[62rem]"
            : "mx-auto grid max-w-[78rem] items-center gap-10 lg:grid-cols-2 lg:gap-14"
        }
      >
        {!isFull && imageFirst && (
          <ImageFrame
            src={section.imageUrl}
            alt={section.imageAlt ?? section.title}
            ratio="4 / 3"
            className="w-full rounded-2xl"
            sizes="(min-width: 1024px) 36rem, 92vw"
          />
        )}

        <div>
          {section.eyebrow && <p className="t-eyebrow mb-3">{section.eyebrow}</p>}
          <h2 className="t-display text-[clamp(1.5rem,1.1rem_+_1.6vw,2.25rem)] leading-[1.18]">
            {section.title}
          </h2>
          <GoldDivider className="my-5" />
          <div className="space-y-4">
            {section.body
              .split("\n\n")
              .filter(Boolean)
              .map((para, i) => (
                <p key={i} className="t-body max-w-[62ch]">
                  {para}
                </p>
              ))}
          </div>
        </div>

        {!isFull && !imageFirst && (
          <ImageFrame
            src={section.imageUrl}
            alt={section.imageAlt ?? section.title}
            ratio="4 / 3"
            className="w-full rounded-2xl"
            sizes="(min-width: 1024px) 36rem, 92vw"
          />
        )}
      </div>
    </section>
  );
};

export default function About() {
  const { data: page } = useQuery<AboutPageData>({ queryKey: ["/api/about-page"] });
  const { data: sections = [] } = useQuery<AboutSection[]>({ queryKey: ["/api/about-sections"] });
  const { data: stats = [] } = useQuery<Stat[]>({ queryKey: ["/api/stats"] });
  const { data: footer } = useQuery<FooterSettings>({ queryKey: ["/api/footer-settings"] });

  const visible = sections.filter((s) => s.isActive);
  const activeStats = stats.filter((s) => s.isActive);

  // Links arrive as /about#prabhupada, but the sections only exist once the
  // query resolves, so the browser's own jump happens too early.
  useEffect(() => {
    if (!window.location.hash || visible.length === 0) return;
    const el = document.getElementById(window.location.hash.slice(1));
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [visible.length]);

  const title = page?.title ?? "About ISKCON Juhu";

  return (
    <>
      <Helmet>
        <title>{title} | ISKCON Juhu</title>
        {page?.metaDescription && <meta name="description" content={page.metaDescription} />}
      </Helmet>

      <Header />

      <main className="t-root">
        {/* Page header */}
        <section className="t-band-cream px-5 pb-12 pt-10 sm:px-8 lg:pb-16 lg:pt-14">
          <div className="mx-auto max-w-[78rem]">
            <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs text-black/50">
              <Link href="/" className="hover:underline">Home</Link>
              <span aria-hidden="true">›</span>
              <span>{title}</span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
              <div>
                {page?.eyebrow && <p className="t-eyebrow mb-3">{page.eyebrow}</p>}
                <h1 className="t-display text-[clamp(1.9rem,1.3rem_+_2.4vw,3rem)] leading-[1.12]">
                  {title}
                </h1>
                {page?.subtitle && (
                  <p className="t-body mt-5 max-w-[58ch]">{page.subtitle}</p>
                )}
              </div>

              {page?.heroImageUrl && (
                <ImageFrame
                  src={page.heroImageUrl}
                  alt={page.heroImageAlt ?? title}
                  ratio="4 / 3"
                  eager
                  className="w-full rounded-2xl"
                  sizes="(min-width: 1024px) 34rem, 92vw"
                />
              )}
            </div>
          </div>
        </section>

        {/* Stats */}
        {activeStats.length > 0 && (
          <section className="t-band-purple px-5 py-10 sm:px-8">
            <div className="mx-auto grid max-w-[78rem] gap-8 sm:grid-cols-3">
              {activeStats.map((stat) => (
                <div key={stat.id} className="text-center">
                  <p className="t-display text-[clamp(1.8rem,1.3rem_+_1.6vw,2.6rem)] text-[var(--t-gold)]">
                    {stat.value.toLocaleString("en-IN")}
                    <span
                      className={`text-[0.72em] ${/^[A-Za-z]/.test(stat.suffix) ? "pl-1.5" : ""}`}
                    >
                      {stat.suffix}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-white/75">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Content bands */}
        {visible.length === 0 ? (
          <section className="px-5 py-16 sm:px-8">
            <p className="t-body mx-auto max-w-[62rem]">
              Content for this page has not been added yet.
            </p>
          </section>
        ) : (
          visible.map((section, i) => (
            <SectionBand key={section.id} section={section} index={i} />
          ))
        )}

        {/* Visit us */}
        {footer && (
          <section id="visit" className="t-band-cream scroll-mt-28 px-5 py-14 sm:px-8">
            <div className="mx-auto max-w-[78rem]">
              <p className="t-eyebrow mb-3">Visit the temple</p>
              <h2 className="t-display text-[clamp(1.5rem,1.1rem_+_1.6vw,2.25rem)]">
                You are welcome here
              </h2>
              <GoldDivider className="my-5" />

              <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Address", footer.address],
                  ["Temple hours", footer.templeHours],
                  ["Phone", footer.phone],
                  ["Email", footer.email],
                ]
                  .filter(([, v]) => Boolean(v))
                  .map(([label, value]) => (
                    <div key={label as string}>
                      <dt className="text-xs uppercase tracking-wider text-black/50">{label}</dt>
                      <dd className="mt-1 text-sm text-black/80">{value}</dd>
                    </div>
                  ))}
              </dl>

              {footer.templeHoursSpecial && (
                <p className="mt-4 text-xs text-black/55">{footer.templeHoursSpecial}</p>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="t-btn t-btn-magenta">Contact us</Link>
                <Link href="/donate" className="t-btn t-btn-outline-plum">Offer seva</Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
