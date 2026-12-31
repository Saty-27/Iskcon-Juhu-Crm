import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import logoIskcon from '@/assets/logo-iskcon.png';
import { TempleSkyline } from '@/components/common/Ornaments';
import type {
  FooterLink,
  FooterSettings,
  Policy,
  SiteSettings,
  SocialLink,
} from '@shared/schema';

/**
 * Deep navy footer with gold detailing: brand and socials, two link columns,
 * contact details, and an ornamental temple skyline along the foot.
 *
 * The link columns come from `footer_links` (grouped "quick" / "resources"),
 * contact details from `footer_settings`, and the policy row from the
 * published policies, so nothing here is hardcoded.
 */
const iconFor = (platform: string) => {
  const p = platform.toLowerCase();
  if (p.includes('you')) return 'ri-youtube-fill';
  if (p.includes('insta')) return 'ri-instagram-fill';
  if (p.includes('face')) return 'ri-facebook-fill';
  if (p === 'x' || p.includes('twitter')) return 'ri-twitter-x-fill';
  if (p.includes('whats')) return 'ri-whatsapp-fill';
  if (p.includes('tele')) return 'ri-telegram-fill';
  if (p.includes('link')) return 'ri-linkedin-fill';
  return 'ri-global-line';
};

const Footer = () => {
  const { data: footer } = useQuery<FooterSettings>({ queryKey: ['/api/footer-settings'] });
  const { data: settings } = useQuery<SiteSettings>({ queryKey: ['/api/site-settings'] });
  const { data: socials = [] } = useQuery<SocialLink[]>({ queryKey: ['/api/social-links'] });
  const { data: links = [] } = useQuery<FooterLink[]>({ queryKey: ['/api/footer-links'] });
  const { data: policies = [] } = useQuery<Policy[]>({ queryKey: ['/api/policies'] });

  const quick = links.filter((l) => l.group === 'quick');
  const resources = links.filter((l) => l.group === 'resources');
  const year = new Date().getFullYear();

  const Column = ({ title, rows }: { title: string; rows: FooterLink[] }) =>
    rows.length === 0 ? null : (
      <nav aria-label={title}>
        <h3 className="font-sans text-[0.95rem] font-semibold text-white">{title}</h3>
        <span
          className="mt-2 block h-px w-10 bg-temple-gold/70"
          aria-hidden="true"
        />
        <ul className="mt-4 space-y-2.5">
          {rows.map((l) => (
            <li key={l.id}>
              <Link
                href={l.link}
                className="font-sans text-[0.85rem] text-white/65 transition-colors hover:text-temple-gold"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );

  return (
    <footer className="t-root relative isolate overflow-hidden bg-temple-navy">
      <div className="relative mx-auto max-w-shell px-4 pb-40 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* ---- Brand ---------------------------------------------------- */}
          <div>
            <Link href="/" className="flex items-center gap-3" aria-label="ISKCON Juhu home">
              <img
                src={logoIskcon}
                alt="ISKCON Juhu"
                width={48}
                height={48}
                decoding="async"
                className="h-12 w-12 object-contain"
              />
              <span className="t-display block text-[1.3rem] !text-white">ISKCON Juhu</span>
            </Link>

            <p className="mt-4 max-w-[34ch] font-sans text-[0.82rem] leading-relaxed text-white/60">
              {footer?.introDescription ??
                settings?.organisationName ??
                'International Society for Krishna Consciousness.'}
            </p>

            {socials.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {socials
                  .filter((s) => s.isActive !== false)
                  .map((s) => (
                    <li key={s.id}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.platform}
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-temple-gold hover:bg-temple-gold hover:text-temple-navy"
                      >
                        <i className={`${s.icon || iconFor(s.platform)} text-base`} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
              </ul>
            )}
          </div>

          <Column title="Quick Links" rows={quick} />
          <Column title="Resources" rows={resources} />

          {/* ---- Contact --------------------------------------------------- */}
          <div>
            <h3 className="font-sans text-[0.95rem] font-semibold text-white">Contact Us</h3>
            <span className="mt-2 block h-px w-10 bg-temple-gold/70" aria-hidden="true" />
            <ul className="mt-4 space-y-3 font-sans text-[0.85rem] text-white/65">
              {footer?.address && (
                <li className="flex gap-2.5">
                  <i className="ri-map-pin-line mt-0.5 flex-none text-temple-gold" aria-hidden="true" />
                  <span className="leading-relaxed">{footer.address}</span>
                </li>
              )}
              {footer?.phone && (
                <li className="flex gap-2.5">
                  <i className="ri-phone-line mt-0.5 flex-none text-temple-gold" aria-hidden="true" />
                  <a href={`tel:${footer.phone.replace(/\s+/g, '')}`} className="transition-colors hover:text-temple-gold">
                    {footer.phone}
                  </a>
                </li>
              )}
              {footer?.email && (
                <li className="flex gap-2.5">
                  <i className="ri-mail-line mt-0.5 flex-none text-temple-gold" aria-hidden="true" />
                  <a href={`mailto:${footer.email}`} className="break-all transition-colors hover:text-temple-gold">
                    {footer.email}
                  </a>
                </li>
              )}
              {footer?.templeHours && (
                <li className="flex gap-2.5">
                  <i className="ri-time-line mt-0.5 flex-none text-temple-gold" aria-hidden="true" />
                  <span>{footer.templeHours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* ---- Ornamental skyline ---------------------------------------------- */}
      <TempleSkyline className="pointer-events-none absolute inset-x-0 bottom-[3.25rem] -z-0 h-28 w-full text-temple-gold/35" />

      {/* ---- Bottom bar -------------------------------------------------------- */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-shell flex-col items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:px-8">
          <p className="font-sans text-[0.78rem] text-white/50">
            © {year} {settings?.copyrightText ?? 'ISKCON Juhu. All Rights Reserved.'}
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
            {policies
              .filter((p) => p.isActive !== false)
              .map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/policies/${p.slug}`}
                    className="font-sans text-[0.78rem] text-white/50 transition-colors hover:text-temple-gold"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            <li>
              <Link
                href="/sitemap"
                className="font-sans text-[0.78rem] text-white/50 transition-colors hover:text-temple-gold"
              >
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
