import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import useAuth from '@/hooks/useAuth';
import logoIskcon from '@/assets/logo-iskcon.png';
import type { LiveVideo, SiteSettings, NavLink as NavLinkRow } from '@shared/schema';

/**
 * Site header: a thin mantra strip, the ivory brand row, and a rounded
 * navigation container with a gold hairline. The nav is a normal block in the
 * document flow, so it never overlaps the hero.
 *
 * Every label and destination comes from the database (`nav_links`,
 * `site_settings`), with a built-in order used only before those rows exist.
 */
type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

const FALLBACK_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Darshan', href: '/darshan' },
  { label: 'Bhagavad Gita', href: '/bhagavad-gita' },
  { label: 'Programs', href: '/events' },
  { label: 'Seva', href: '/donate' },
  { label: 'Media', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isLiveVideoOpen, setIsLiveVideoOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, navigate] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const navRef = useRef<HTMLDivElement>(null);
  const mantraTrackRef = useRef<HTMLDivElement>(null);
  const mantraBoxRef = useRef<HTMLDivElement>(null);
  const [mantraScrolls, setMantraScrolls] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: liveVideos = [] } = useQuery<LiveVideo[]>({ queryKey: ['/api/live-videos'] });
  const { data: settings } = useQuery<SiteSettings>({ queryKey: ['/api/site-settings'] });
  const { data: navRows = [] } = useQuery<NavLinkRow[]>({ queryKey: ['/api/nav-links'] });

  /** Flat rows → top-level items with their dropdown children. */
  const nav = useMemo<NavItem[]>(() => {
    if (navRows.length === 0) return FALLBACK_NAV;
    const tops = navRows.filter((r) => !r.parentLabel);
    return tops.map((t) => {
      const children = navRows
        .filter((r) => r.parentLabel === t.label)
        .map((r) => ({ label: r.label, href: r.link }));
      return { label: t.label, href: t.link, ...(children.length ? { children } : {}) };
    });
  }, [navRows]);

  const liveVideo = liveVideos.find((v) => v.isActive) ?? liveVideos[0];
  const mantra = settings?.mantraText ?? '';
  const donateText = settings?.donateText ?? 'Donate Now';
  const donateLink = settings?.donateLink ?? '/donate';

  // Close the dropdown when the pointer leaves the nav or focus moves away.
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenDropdown(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  // The mantra only scrolls when it does not fit. On a wide screen it sits
  // still, reading from the left edge exactly as in the design; on a narrow
  // one it marquees rather than being cut off mid-word.
  useEffect(() => {
    const box = mantraBoxRef.current;
    const track = mantraTrackRef.current;
    if (!box || !track) return;

    const measure = () => {
      const single = track.firstElementChild as HTMLElement | null;
      if (!single) return;
      setMantraScrolls(single.scrollWidth > box.clientWidth + 1);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, [mantra]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) return;
    setSearchOpen(false);
    setSearchTerm('');
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const isActive = (href: string) => (href === '/' ? location === '/' : location.startsWith(href));

  return (
    <header className="t-root relative z-50">
      {/* ---- Announcement strip ------------------------------------------- */}
      <div className="bg-temple-plum">
        <div className="mx-auto flex h-9 max-w-shell items-center gap-4 px-4 sm:px-6 lg:px-8">
          <div ref={mantraBoxRef} className="min-w-0 flex-1 overflow-hidden">
            {mantra && (
              <div
                ref={mantraTrackRef}
                className={mantraScrolls ? 't-marquee' : 'flex'}
                aria-hidden="true"
              >
                <span className="flex-none whitespace-nowrap pr-16 font-sans text-[0.72rem] font-light tracking-[0.14em] text-temple-gold-soft/90">
                  {mantra}
                </span>
                {mantraScrolls && (
                  <span className="flex-none whitespace-nowrap pr-16 font-sans text-[0.72rem] font-light tracking-[0.14em] text-temple-gold-soft/90">
                    {mantra}
                  </span>
                )}
              </div>
            )}
            <span className="sr-only">{mantra}</span>
          </div>

          <p className="flex flex-none items-center gap-2 font-sans text-[0.72rem] tracking-[0.06em] text-temple-gold-soft/90">
            <i className="ri-time-line text-[0.85rem]" aria-hidden="true" />
            <span className="hidden sm:inline">{settings?.darshanLabel ?? "Today's Darshan"}:</span>
            <span className="font-medium text-temple-gold">{settings?.darshanTiming ?? ''}</span>
          </p>
        </div>
      </div>

      {/* ---- Brand row --------------------------------------------------- */}
      <div className="bg-temple-ivory">
        <div className="mx-auto flex max-w-shell items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex min-w-0 items-center gap-3.5" aria-label="ISKCON Juhu home">
            <img
              src={logoIskcon}
              alt="ISKCON Juhu"
              width={168}
              height={64}
              decoding="async"
              {...{ fetchpriority: 'high' }}
              className="h-12 w-auto flex-none object-contain sm:h-14"
            />
            <span
              aria-hidden="true"
              className="hidden h-9 w-px flex-none bg-temple-gold/45 sm:block"
            />
            <span className="hidden min-w-0 max-w-[13rem] font-sans text-[0.68rem] font-semibold uppercase leading-[1.5] tracking-[0.1em] text-temple-ink-soft/85 sm:block">
              {settings?.organisationName ?? 'International Society for Krishna Consciousness'}
            </span>
          </Link>

          <div className="ml-auto hidden flex-none items-center gap-6 lg:flex">
            {[
              { label: 'Visit Us', href: settings?.visitUsLink ?? '/contact', icon: 'ri-map-pin-line' },
              { label: 'Live Darshan', href: '#live', icon: 'ri-live-line' },
              { label: 'Get Updates', href: settings?.getUpdatesLink ?? '#newsletter', icon: 'ri-mail-line' },
            ].map((item) =>
              item.href === '#live' ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setIsLiveVideoOpen(true)}
                  className="flex items-center gap-2 font-sans text-[0.8rem] font-medium text-temple-purple transition-colors hover:text-temple-magenta"
                >
                  <i className={`${item.icon} text-base text-temple-magenta`} aria-hidden="true" />
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-2 font-sans text-[0.8rem] font-medium text-temple-purple transition-colors hover:text-temple-magenta"
                >
                  <i className={`${item.icon} text-base text-temple-magenta`} aria-hidden="true" />
                  {item.label}
                </Link>
              ),
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            className="ml-auto grid h-11 w-11 flex-none place-items-center rounded-full border border-temple-cream-300 text-temple-purple lg:hidden"
          >
            <i className="ri-menu-line text-xl" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ---- Navigation -------------------------------------------------- */}
      <div className="bg-temple-ivory pb-5 pt-1">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <div
            ref={navRef}
            className="t-hairline relative hidden items-center gap-1 rounded-full border border-temple-gold/45 bg-white px-3 py-2 shadow-pill lg:flex"
          >
            <nav className="flex flex-1 items-center justify-start gap-0.5" aria-label="Main">
              {nav.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                  onMouseLeave={() => item.children && setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 font-sans text-[0.84rem] font-medium transition-colors xl:px-4 ${
                      isActive(item.href)
                        ? 'bg-temple-cream text-temple-magenta'
                        : 'text-temple-purple hover:bg-temple-cream-50 hover:text-temple-magenta'
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <i className="ri-arrow-down-s-line text-sm opacity-70" aria-hidden="true" />
                    )}
                  </Link>

                  {item.children && openDropdown === item.label && (
                    <div className="absolute left-1/2 top-full z-20 w-56 -translate-x-1/2 pt-2">
                      <div className="t-hairline overflow-hidden rounded-xl border border-temple-cream-300 bg-white py-1.5 shadow-lift">
                        {item.children.map((c) => (
                          <Link
                            key={c.label}
                            href={c.href}
                            className="block px-4 py-2.5 font-sans text-[0.82rem] text-temple-purple transition-colors hover:bg-temple-cream-50 hover:text-temple-magenta"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="flex flex-none items-center gap-2 pl-2">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search"
                aria-expanded={searchOpen}
                className="grid h-9 w-9 place-items-center rounded-full bg-temple-cream/70 text-temple-purple transition-colors hover:bg-temple-cream hover:text-temple-magenta"
              >
                <i className="ri-search-line text-lg" aria-hidden="true" />
              </button>

              {isAuthenticated && user?.role === 'admin' && (
                <Link
                  href="/admin"
                  className="grid h-9 w-9 place-items-center rounded-full text-temple-purple transition-colors hover:bg-temple-cream-50"
                  aria-label="Admin dashboard"
                >
                  <i className="ri-dashboard-line text-lg" aria-hidden="true" />
                </Link>
              )}

              <Link href={donateLink} className="t-btn t-btn-magenta">
                {donateText}
              </Link>
            </div>

            {searchOpen && (
              <form
                onSubmit={submitSearch}
                className="absolute right-3 top-full z-20 mt-2 flex w-80 items-center gap-2 rounded-full border border-temple-cream-300 bg-white p-1.5 shadow-lift"
              >
                <i className="ri-search-line pl-3 text-temple-ink-soft" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={settings?.searchPlaceholder ?? 'Search the site'}
                  aria-label="Search"
                  className="min-w-0 flex-1 bg-transparent font-sans text-[0.85rem] text-temple-ink outline-none"
                />
                <button type="submit" className="t-btn t-btn-magenta !px-4 !py-2">
                  Go
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ---- Mobile drawer ----------------------------------------------- */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-temple-plum/70"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-temple-ivory shadow-lift">
            <div className="flex items-center justify-between border-b border-temple-cream-300 px-5 py-4">
              <span className="t-display text-[1.15rem]">Menu</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-temple-cream-300 text-temple-purple"
              >
                <i className="ri-close-line text-xl" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <form onSubmit={submitSearch} className="mb-4 flex items-center gap-2 rounded-full border border-temple-cream-300 bg-white p-1.5">
                <i className="ri-search-line pl-3 text-temple-ink-soft" aria-hidden="true" />
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={settings?.searchPlaceholder ?? 'Search the site'}
                  aria-label="Search"
                  className="min-w-0 flex-1 bg-transparent font-sans text-[0.9rem] outline-none"
                />
              </form>

              <nav aria-label="Mobile">
                {nav.map((item) => (
                  <div key={item.label} className="border-b border-temple-cream-300/80 last:border-0">
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        className="flex-1 py-3.5 font-sans text-[0.95rem] font-medium text-temple-purple"
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenDropdown(openDropdown === item.label ? null : item.label)
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={openDropdown === item.label}
                          className="grid h-9 w-9 place-items-center text-temple-ink-soft"
                        >
                          <i
                            className={`ri-arrow-down-s-line text-lg transition-transform ${
                              openDropdown === item.label ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                    {item.children && openDropdown === item.label && (
                      <div className="pb-3 pl-4">
                        {item.children.map((c) => (
                          <Link
                            key={c.label}
                            href={c.href}
                            className="block py-2 font-sans text-[0.88rem] text-temple-ink-soft"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>

            <div className="space-y-2 border-t border-temple-cream-300 p-5">
              <Link href={donateLink} className="t-btn t-btn-magenta w-full">
                {donateText}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsLiveVideoOpen(true);
                }}
                className="t-btn t-btn-outline-plum w-full"
              >
                <i className="ri-live-line" aria-hidden="true" /> Live Darshan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---- Live darshan ------------------------------------------------- */}
      <Dialog open={isLiveVideoOpen} onOpenChange={setIsLiveVideoOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="font-display text-temple-purple">
              {liveVideo?.title ?? 'Live Darshan'}
            </DialogTitle>
          </DialogHeader>
          {liveVideo ? (
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
              <iframe
                src={toEmbed(liveVideo.youtubeUrl)}
                title={liveVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          ) : (
            <p className="t-body py-6 text-center">
              Live darshan is not streaming right now. Please check back at aarti time.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </header>
  );
};

/** Accepts a watch, share or embed URL and returns an embeddable one. */
function toEmbed(url: string) {
  const id =
    url.match(/[?&]v=([\w-]{6,})/)?.[1] ??
    url.match(/youtu\.be\/([\w-]{6,})/)?.[1] ??
    url.match(/embed\/([\w-]{6,})/)?.[1];
  return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : url;
}

export default Header;
