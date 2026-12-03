import type { Transition } from "framer-motion";

/** cubic-bezier(0.76, 0, 0.24, 1) — every button/roll hover */
export const EASE_QUART = [0.76, 0, 0.24, 1] as const;
/** cubic-bezier(0.4, 0, 0.2, 1) — card flip, testimonial fade, pricing glow */
export const EASE_MATERIAL = [0.4, 0, 0.2, 1] as const;

/** Section header reveal: fade up 50px, 600ms easeOut, replays on re-entry */
export const fadeUp = (delay = 0, y = 50) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: "some" as const },
  transition: { duration: 0.6, ease: "easeOut", delay } satisfies Transition,
});

/** Lenis inertia: linear interpolation factor per frame (0.1 = 10% of the remaining distance) */
export const LENIS_LERP = 0.1;

