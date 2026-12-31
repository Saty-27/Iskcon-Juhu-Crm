import { useState, type CSSProperties } from 'react';

/**
 * The single image container used everywhere on the homepage.
 *
 * It reserves the exact box a photograph will occupy — aspect ratio, radius,
 * clipping and overlay all live here — so dropping a real image URL into the
 * database later changes nothing about the layout. Until then it shows a
 * discreet warm-beige placeholder with a small image glyph, never an abstract
 * pattern pretending to be a photo.
 *
 * Density handling: the browser is told the container's rendered width through
 * `sizes`, so on a 2x or 3x panel it requests a correspondingly larger source
 * and the result stays crisp. Images are clipped with object-fit: cover and are
 * never scaled past the box, so nothing is stretched or softened.
 */
export type ImageFrameProps = {
  src?: string | null;
  alt?: string | null;
  /** CSS aspect-ratio for the reserved box, e.g. "16 / 9". Pass "" to size
   *  the frame from className instead. */
  ratio?: string;
  /** Rendered width hint for the browser's density selection. */
  sizes?: string;
  srcSet?: string;
  /** Load immediately — use for anything above the fold. */
  eager?: boolean;
  /** Classes for the frame itself (radius, border, shadow). */
  className?: string;
  /** Classes for the <img>, e.g. the zoom target. */
  imgClassName?: string;
  /** Optional caption shown inside the placeholder only. */
  label?: string | null;
  /** Artwork drawn inside the placeholder only, in place of the glyph.
   *  Lets an empty frame read as intentional rather than as a dead box. */
  placeholderArt?: React.ReactNode;
  style?: CSSProperties;
  children?: React.ReactNode;
};

const Glyph = () => (
  <svg
    viewBox="0 0 24 24"
    width="28"
    height="28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
    <circle cx="8.75" cy="10" r="1.6" />
    <path d="M3.5 17.2l4.9-4.3a1.6 1.6 0 0 1 2.1 0l3.6 3.2a1.6 1.6 0 0 0 2.1 0l1.8-1.6a1.6 1.6 0 0 1 2.1 0l1.4 1.3" />
  </svg>
);

const ImageFrame = ({
  src,
  alt,
  ratio = '16 / 9',
  sizes,
  srcSet,
  eager = false,
  className = '',
  imgClassName = '',
  label,
  placeholderArt,
  style,
  children,
}: ImageFrameProps) => {
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(src && src.trim()) && !failed;

  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
      style={{ ...(ratio ? { aspectRatio: ratio } : {}), ...style }}
    >
      {hasImage ? (
        <img
          src={src as string}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt || ''}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          // React 18 passes unknown camelCase props straight through and warns;
          // the attribute itself is lowercase, so set it that way.
          {...{ fetchpriority: eager ? 'high' : 'auto' }}
          onError={() => setFailed(true)}
          className={`t-photo absolute inset-0 h-full w-full ${imgClassName}`}
        />
      ) : (
        <div
          className="absolute inset-0 grid place-items-center overflow-hidden"
          style={{ background: placeholderArt ? '#FBEFD9' : '#EFE4D2' }}
          role="img"
          aria-label={alt || label || 'Image placeholder'}
        >
          {placeholderArt ?? (
            <div className="flex flex-col items-center gap-1.5 px-4 text-center text-[#A8977F]">
              <Glyph />
              {label && (
                <span className="font-sans text-[0.7rem] font-medium leading-tight tracking-wide">
                  {label}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {children}
    </div>
  );
};

export default ImageFrame;
