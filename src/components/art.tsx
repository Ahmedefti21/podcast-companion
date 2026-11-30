// Soft, flowing compositions. Colors come from CSS classes (see globals.css) so they follow the
// design tokens in light and dark mode instead of hard-coding values here.

export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M6 20V12a5 5 0 0 1 10 0v8a5 5 0 0 0 10 0v-8"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path d="M6 25v-1M26 8V7" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/** Episode cover: a sun setting behind stepped terraces and a single listening tower. */
export function Poster({ className = "" }: { className?: string }) {
  return (
    <svg className={`poster ${className}`} viewBox="0 0 160 160" aria-hidden="true">
      <rect className="poster-bg" width="160" height="160" />
      <circle className="poster-sun" cx="96" cy="70" r="40" />
      <g className="poster-bg-stroke" strokeWidth="4">
        <path d="M50 82h100M50 94h100M50 106h100" />
      </g>
      <path className="poster-terrace" d="M0 160V118h40v-12h36v-10h44v14h40v50Z" />
      <path className="poster-ink" d="M0 160v-22h52v-8h48v10h60v20Z" />
      <path className="poster-ink" d="M28 138V64h6v-8h4v8h6v74Z" />
      <rect className="poster-window" x="33" y="72" width="6" height="6" />
    </svg>
  );
}

/** Sidebar foot: soft ripples rising over a gentle swell. */
export function HorizonArt() {
  return (
    <svg className="horizon-art" viewBox="0 0 200 120" aria-hidden="true">
      <g className="art-line" fill="none" strokeWidth="1.5">
        <path d="M44 120a56 56 0 0 1 112 0" />
        <path d="M20 120a80 80 0 0 1 160 0" />
      </g>
      <path className="art-disc" d="M68 120a32 32 0 0 1 64 0Z" />
      <path className="art-shade" d="M0 108c34-12 66-12 100 0s66 12 100 0v12H0Z" />
    </svg>
  );
}

/** Practice band: a moon moving through its phases along a soft arc. */
export function PhasesArt() {
  return (
    <svg className="phases-art" viewBox="0 0 220 90" aria-hidden="true">
      <path className="art-line" d="M8 78C60 30 160 30 212 78" fill="none" strokeWidth="1.5" />
      <circle className="art-line" cx="34" cy="54" r="20" fill="none" strokeWidth="1.5" />
      <path className="art-disc" d="M110 18a20 20 0 0 1 0 40Z" />
      <circle className="art-line" cx="110" cy="38" r="20" fill="none" strokeWidth="1.5" />
      <circle className="art-disc" cx="186" cy="54" r="20" />
    </svg>
  );
}
