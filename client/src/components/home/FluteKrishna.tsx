/**
 * Gold line-art of Krishna with the flute, used as background artwork in the
 * About panel. Vector, so it stays clean at any pixel density and recolours
 * from the palette rather than being baked into an image.
 */
const FluteKrishna = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="0 0 220 440"
    className={className}
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* peacock feather and crown */}
    <path d="M110 44c-3-12 1-23 10-30" />
    <path d="M122 12c7-3 13 1 15 7 2 7-2 13-8 15" />
    <ellipse cx="126" cy="21" rx="4.5" ry="7" transform="rotate(28 126 21)" opacity=".85" />
    <path d="M86 62c3-11 12-18 24-18s21 7 24 18" />
    <path d="M84 62h52l-6 10H90z" />
    <path d="M92 55c2-6 6-10 12-12M128 55c-2-6-6-10-12-12" opacity=".6" />

    {/* face */}
    <path d="M92 72c0 19 8 32 18 32s18-13 18-32" />
    <path d="M99 83c2-2 5-2 7 0M114 83c2-2 5-2 7 0" opacity=".8" />
    <circle cx="88" cy="84" r="4" opacity=".75" />
    <circle cx="132" cy="84" r="4" opacity=".75" />

    {/* flute held across the lips */}
    <path d="M48 99h124" strokeWidth="3.2" />
    {[70, 84, 136, 150].map((x) => (
      <circle key={x} cx={x} cy="99" r="1.7" fill="currentColor" stroke="none" opacity=".9" />
    ))}

    {/* arms rising to the flute */}
    <path d="M84 132c-16 3-28 12-34 26-4 10-1 18 6 22l12-6" />
    <path d="M136 132c16 3 28 12 34 26 4 10 1 18-6 22l-12-6" />

    {/* torso, necklaces, garland */}
    <path d="M96 104v12M124 104v12" opacity=".6" />
    <path d="M88 122c6 7 13 11 22 11s16-4 22-11" />
    <path d="M84 136c7 10 16 15 26 15s19-5 26-15" opacity=".7" />
    <path d="M84 128c-9 7-14 17-14 30v58c0 11 7 18 16 18h48c9 0 16-7 16-18v-58c0-13-5-23-14-30" />
    {/* long flower garland */}
    <path d="M92 132c-10 26-13 54-9 82 2 14 7 26 14 36" opacity=".55" />
    <path d="M128 132c10 26 13 54 9 82-2 14-7 26-14 36" opacity=".55" />
    <path d="M97 250c8 5 18 5 26 0" opacity=".55" />

    {/* sash and dhoti folds */}
    <path d="M82 214h56" opacity=".6" />
    <path d="M78 232c10 6 20 9 32 9s22-3 32-9" opacity=".5" />
    <path d="M80 262c-5 38-8 76-7 114M140 262c5 38 8 76 7 114" opacity=".5" />
    <path d="M76 310h88M74 352h92" opacity=".4" />

    {/* the crossed-ankle stance */}
    <path d="M100 376c-5 16-3 31 5 44M120 376c5 16 3 31-5 44" opacity=".55" />
    <path d="M92 422h52" opacity=".45" />
  </svg>
);

export default FluteKrishna;
