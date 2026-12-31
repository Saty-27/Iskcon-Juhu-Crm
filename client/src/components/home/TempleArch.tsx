/**
 * Cusped temple arch — the frame the About photograph sits in.
 *
 * The silhouette is defined once, in objectBoundingBox units (0–1), so the
 * very same path drives the clip and every gold outline and scales exactly
 * with the container. An earlier attempt used `clip-path: path()`, which
 * takes absolute pixel coordinates and so only lined up at one width.
 *
 * Shape, bottom-left clockwise: straight flanks, a small cusp at each
 * shoulder, then an ogee sweep into a sharp diamond point at the apex.
 */
export const ARCH_PATH =
  'M0,1 L0,0.600 ' +
  // shoulder lobe, then the notch that turns the flank into the dome
  'C0,0.566 0.008,0.546 0.031,0.536 ' +
  'C0.007,0.496 0.004,0.441 0.031,0.396 ' +
  'C0.053,0.357 0.063,0.346 0.083,0.327 ' +
  // the dome itself: leaves the shoulder almost vertical and tightens as it
  // climbs, which is what gives the onion profile instead of a straight
  // diagonal (a flat chord here reads as a pentagon, not an arch)
  'C0.151,0.263 0.251,0.179 0.363,0.100 ' +
  'C0.422,0.057 0.471,0.028 0.5,0 ' +
  'C0.529,0.028 0.578,0.057 0.637,0.100 ' +
  'C0.749,0.179 0.849,0.263 0.917,0.327 ' +
  'C0.937,0.346 0.947,0.357 0.969,0.396 ' +
  'C0.996,0.441 0.993,0.496 0.969,0.536 ' +
  'C0.992,0.546 1,0.566 1,0.600 ' +
  'L1,1 Z';

export const ARCH_CLIP_ID = 'temple-arch-clip';

/** Registers the clip path once per page. */
export const TempleArchDefs = () => (
  <svg width="0" height="0" aria-hidden="true" className="absolute">
    <defs>
      <clipPath id={ARCH_CLIP_ID} clipPathUnits="objectBoundingBox">
        <path d={ARCH_PATH} />
      </clipPath>
    </defs>
  </svg>
);

/**
 * The arch drawn as a line. `vector-effect: non-scaling-stroke` keeps the
 * gold hairline exactly one device pixel however far the box is stretched,
 * so it stays crisp instead of thickening with the container.
 */
export const TempleArchOutline = ({
  className = '',
  opacity = 1,
  width = 1.25,
}: {
  className?: string;
  opacity?: number;
  width?: number;
}) => (
  <svg
    viewBox="0 0 1 1"
    preserveAspectRatio="none"
    className={className}
    aria-hidden="true"
    fill="none"
  >
    <path
      d={ARCH_PATH}
      stroke="currentColor"
      strokeWidth={width}
      strokeOpacity={opacity}
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);
