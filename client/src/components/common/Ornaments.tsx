/**
 * Gold ornamental detailing, drawn as vectors.
 *
 * Everything decorative on the page is an SVG rather than a bitmap: it stays
 * perfectly crisp at 1x, 2x and 3x, costs a fraction of an image request, and
 * recolours from the palette instead of being baked in.
 */

/** Lotus flourish above centred section headings. */
export const Lotus = ({ className = '', size = 56 }: { className?: string; size?: number }) => (
  <svg
    viewBox="0 0 64 34"
    width={size}
    height={(size * 34) / 64}
    aria-hidden="true"
    className={className}
  >
    <g fill="currentColor">
      <path d="M32 2c3.4 5 5 10.2 5 15.4 0 5-1.6 9.6-5 13.6-3.4-4-5-8.6-5-13.6C27 12.2 28.6 7 32 2z" opacity=".95" />
      <path d="M32 31c-4.8-2.2-8.4-5.4-10.8-9.6-2-3.6-2.8-7.4-2.4-11.4 3.8 1.4 7 3.8 9.4 7.2 2.4 3.4 3.6 7.6 3.8 13.8z" opacity=".78" />
      <path d="M32 31c4.8-2.2 8.4-5.4 10.8-9.6 2-3.6 2.8-7.4 2.4-11.4-3.8 1.4-7 3.8-9.4 7.2-2.4 3.4-3.6 7.6-3.8 13.8z" opacity=".78" />
      <path d="M32 32c-5.6-.4-10.4-2-14.4-5-3.2-2.4-5.4-5.4-6.6-8.8 4 .2 7.6 1.4 10.8 3.6 3.6 2.4 6.6 5.8 10.2 10.2z" opacity=".55" />
      <path d="M32 32c5.6-.4 10.4-2 14.4-5 3.2-2.4 5.4-5.4 6.6-8.8-4 .2-7.6 1.4-10.8 3.6-3.6 2.4-6.6 5.8-10.2 10.2z" opacity=".55" />
    </g>
  </svg>
);

/** Short horizontal rule with a diamond at its centre. */
export const GoldRule = ({ className = '', width = 150 }: { className?: string; width?: number }) => (
  <svg viewBox="0 0 150 10" width={width} height={10} aria-hidden="true" className={className}>
    <g stroke="currentColor" strokeWidth="1" fill="none" opacity=".85">
      <path d="M0 5h58" />
      <path d="M92 5h58" />
    </g>
    <g fill="currentColor">
      <path d="M75 0l5 5-5 5-5-5z" />
      <circle cx="63" cy="5" r="1.6" opacity=".8" />
      <circle cx="87" cy="5" r="1.6" opacity=".8" />
    </g>
  </svg>
);

/** Vertical gold hairline used between quick-access items. */
export const GoldDivider = ({ className = '' }: { className?: string }) => (
  <span
    aria-hidden="true"
    className={`block w-px self-stretch ${className}`}
    style={{
      background:
        'linear-gradient(180deg, rgba(213,166,75,0) 0%, rgba(213,166,75,0.6) 50%, rgba(213,166,75,0) 100%)',
    }}
  />
);

/** Repeating temple skyline for the footer and quote banner. */
export const TempleSkyline = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="0 0 1200 120"
    preserveAspectRatio="none"
    className={className}
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.1"
  >
    {[90, 330, 600, 870, 1110].map((x, i) => (
      <g key={x} transform={`translate(${x} 0) scale(${i === 2 ? 1.22 : 0.9})`}>
        <path d="M-52 118V72c0-18 14-24 22-34 7-9 10-18 10-26 0 8 3 17 10 26 8 10 22 16 22 34v46" />
        <path d="M-20 118V58c0-12 8-16 12-22 4-6 8-12 8-18 0 6 4 12 8 18 4 6 12 10 12 22v60" />
        <path d="M-10 18c3-7 10-11 10-18 0 7 7 11 10 18" />
        <path d="M0 0v10" />
        <circle cx="0" cy="-3" r="2.4" fill="currentColor" stroke="none" />
        <path d="M-34 118V92c0-8 6-12 12-12s12 4 12 12v26" />
        <path d="M34 118V92c0-8-6-12-12-12s-12 4-12 12v26" />
      </g>
    ))}
    <path d="M0 118h1200" opacity=".5" />
  </svg>
);

/**
 * Laurel bracket flanking each statistic — a crescent stem carrying leaves,
 * so the pair reads as a parenthesis around the figure.
 */
export const Laurel = ({ className = '', flip = false }: { className?: string; flip?: boolean }) => (
  <svg
    viewBox="0 0 34 72"
    width="24"
    height="51"
    aria-hidden="true"
    className={className}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    fill="none"
  >
    {/* stem */}
    <path
      d="M26 4C12 16 6 30 6 40s6 20 20 28"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* leaves, tightest at the ends and fullest at the belly of the curve */}
    {[
      { x: 21, y: 10, r: -52, w: 7.5, h: 3.3, o: 0.95 },
      { x: 14, y: 19, r: -34, w: 8.4, h: 3.6, o: 0.9 },
      { x: 9.5, y: 29, r: -16, w: 8.8, h: 3.7, o: 0.85 },
      { x: 8, y: 40, r: 0, w: 9, h: 3.8, o: 0.8 },
      { x: 9.5, y: 51, r: 16, w: 8.8, h: 3.7, o: 0.85 },
      { x: 14, y: 61, r: 34, w: 8.4, h: 3.6, o: 0.9 },
      { x: 21, y: 69, r: 52, w: 7.5, h: 3.3, o: 0.95 },
    ].map((l, i) => (
      <ellipse
        key={i}
        cx={l.x + l.w * 0.55}
        cy={l.y}
        rx={l.w}
        ry={l.h}
        transform={`rotate(${l.r} ${l.x + l.w * 0.55} ${l.y})`}
        fill="currentColor"
        opacity={l.o}
      />
    ))}
  </svg>
);
