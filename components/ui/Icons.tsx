type IconProps = { className?: string; size?: number; color?: string };

/** Double chevron » used inside every expanding icon-box button. */
export function DoubleChevron({ className, size = 16, color = "#15151C" }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M11 6L17 12L11 18M6 6L12 12L6 18" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Pricing variant: solid front chevron + 50% opacity trailing chevron. */
export function DoubleChevronFaded({ className, size = 18, color = "#0E0E14" }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polyline points="9 18 15 12 9 6" />
      <polyline points="13 18 19 12 13 6" opacity="0.5" />
    </svg>
  );
}

/** Square-capped chevrons used in the stats CTA (14×14 viewbox). */
export function SquareChevrons({ size = 14 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M5.5 2.5L10 7L5.5 11.5" stroke="#15151C" strokeWidth="1.5" strokeLinecap="square" />
      <path d="M1 2.5L5.5 7L1 11.5" stroke="#15151C" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

/** Trivionix mark: outlined triangle ("tri") with a solid red core (24×26). */
export function HexLogo() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Trivionix">
      <path d="M12 2.5L22.5 22.5H1.5L12 2.5Z" stroke="#15151C" strokeWidth="2" strokeLinejoin="round" fill="none" />
      <circle cx="12" cy="15.5" r="3.6" fill="#FF2A2A" />
    </svg>
  );
}

/** Outlined 4-point star on service spines. */
export function SpineStar() {
  return (
    <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path
        d="M12 1L14.5 9.5H23L16 14.5L18.5 23L12 18L5.5 23L8 14.5L1 9.5H9.5L12 1Z"
        fill="none"
        stroke="#0E0E14"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hamburger() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M3 12H21M3 6H21M3 18H21" stroke="#15151C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0E0E14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
