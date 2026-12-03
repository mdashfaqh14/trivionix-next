import { withBase } from "@/lib/base";

/**
 * Local placeholder assets (public/placeholders), drawn at the original assets' exact
 * aspect ratios. Replace each file with your own artwork — keep the ratios noted below.
 */
const P = withBase("/placeholders");

export const ASSETS = {
  /** Process: 116×116 line-art icons */
  process: {
    discover: `${P}/process-discover.svg`,
    design: `${P}/process-design.svg`,
    develop: `${P}/process-develop.svg`,
    launch: `${P}/process-launch.svg`,
  },
  /** Testimonials: TV frame background, 1212:724 (content card covers the centre 76% × 62.5%) */
  testimonialFrame: `${P}/testimonial-frame.svg`,
  /** Square avatars, rendered as 69px circles */
  avatars: [`${P}/avatar-1.svg`, `${P}/avatar-2.svg`, `${P}/avatar-3.svg`],
} as const;
