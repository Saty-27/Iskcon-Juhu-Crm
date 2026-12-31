import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Lotus } from '@/components/common/Ornaments';
import { useToast } from '@/hooks/use-toast';
import type { SiteSettings } from '@shared/schema';

/**
 * "Stay Connected" band on dark purple, with a gold lotus mark beside the
 * heading and the subscribe control on the right.
 */
const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const { toast } = useToast();
  const { data: settings } = useQuery<SiteSettings>({ queryKey: ['/api/site-settings'] });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;

    setBusy(true);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: value }),
      });
      if (!res.ok) throw new Error('Subscription failed');
      toast({ title: 'Subscribed', description: 'Thank you — we will be in touch.' });
      setEmail('');
    } catch {
      toast({
        title: 'Could not subscribe',
        description: 'Please try again in a moment.',
        variant: 'destructive',
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="newsletter" className="t-root relative overflow-hidden bg-temple-purple">
      {/* Ornamental gold hairlines top and bottom */}
      <span
        className="absolute inset-x-0 top-0 h-px"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(90deg, rgba(213,166,75,0) 0%, rgba(213,166,75,0.55) 50%, rgba(213,166,75,0) 100%)',
        }}
      />
      <span
        className="absolute inset-x-0 bottom-0 h-px"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(90deg, rgba(213,166,75,0) 0%, rgba(213,166,75,0.35) 50%, rgba(213,166,75,0) 100%)',
        }}
      />

      <div className="mx-auto flex max-w-shell flex-col items-center gap-7 px-4 py-11 sm:px-6 lg:flex-row lg:justify-between lg:gap-10 lg:px-8">
        <div className="flex items-center gap-4 text-center lg:text-left">
          <Lotus className="hidden flex-none text-temple-gold sm:block" size={52} />
          <div>
            <h2 className="t-display !text-white" style={{ fontSize: 'var(--t-step-h3)' }}>
              {settings?.newsletterTitle ?? 'Stay Connected'}
            </h2>
            <p className="t-body mt-1.5 !text-white/75" style={{ fontSize: 'var(--t-step-sm)' }}>
              {settings?.newsletterSubtitle ?? 'Get updates on festivals, programs and spiritual events.'}
            </p>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="flex w-full max-w-[30rem] items-center gap-2 rounded-full bg-white p-1.5 pl-4 shadow-pill"
        >
          <i className="ri-mail-line flex-none text-lg text-temple-magenta" aria-hidden="true" />
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="min-w-0 flex-1 bg-transparent font-sans text-[0.9rem] text-temple-ink outline-none placeholder:text-temple-ink-soft/70"
          />
          <button type="submit" disabled={busy} className="t-btn t-btn-magenta flex-none disabled:opacity-70">
            {busy ? 'Sending…' : 'Subscribe'}
            <i className="ri-arrow-right-line" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
