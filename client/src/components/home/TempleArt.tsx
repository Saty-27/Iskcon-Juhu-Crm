/**
 * Line-art of the temple, used as background artwork in the About panel.
 * A domed shikhara with flanking towers, drawn in gold outline so it sits
 * behind the content without competing with it.
 */
const TempleArt = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="0 0 520 260"
    className={className}
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* central dome and spire */}
    <path d="M260 14v20" />
    <circle cx="260" cy="9" r="4.5" />
    <path d="M250 34h20l-4 10h-12z" />
    <path d="M254 44c-14 9-22 24-22 41h56c0-17-8-32-22-41z" />
    <path d="M232 85h56" />
    <path d="M226 85c-6 10-10 22-10 36h88c0-14-4-26-10-36" />
    <path d="M216 121h88" />

    {/* drum with arched windows */}
    <path d="M222 121v46h76v-46" />
    {[238, 260, 282].map((x) => (
      <path key={x} d={`M${x - 7} 167v-20a7 7 0 0 1 14 0v20`} opacity=".8" />
    ))}
    <path d="M214 167h92" />

    {/* flanking towers */}
    {[150, 370].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path d="M0 62v12" />
        <circle cx="0" cy="58" r="3" />
        <path d="M-8 74h16l-3 8h-10z" />
        <path d="M-6 82c-9 6-14 16-14 27h40c0-11-5-21-14-27z" opacity=".9" />
        <path d="M-20 109h40" />
        <path d="M-16 109v58h32v-58" />
        <path d="M-7 167v-24a7 7 0 0 1 14 0v24" opacity=".8" />
        <path d="M-22 167h44" />
      </g>
    ))}

    {/* colonnade base */}
    <path d="M96 167h328" />
    <path d="M100 167v52M424 167v52" />
    {[132, 164, 196, 324, 356, 388].map((x) => (
      <path key={x} d={`M${x} 219v-36a8 8 0 0 1 16 0v36`} opacity=".7" />
    ))}
    {/* entrance */}
    <path d="M232 219v-30a28 28 0 0 1 56 0v30" />
    <path d="M246 219v-28a14 14 0 0 1 28 0v28" opacity=".6" />
    {/* plinth and steps */}
    <path d="M88 219h344M78 232h364M68 245h384" />
  </svg>
);

export default TempleArt;
