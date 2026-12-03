type HoverIconProps = {
  /** Still first frame, shown at rest */
  still: string;
  /** Animated PNG (APNG), shown while `playing` */
  animated: string;
  playing: boolean;
  className?: string;
};

/**
 * Icons8 animated icon that rests on its still frame and plays while `playing`.
 * Swapping the <img> (keyed) restarts the animation from frame 1 on each hover.
 */
export default function HoverIcon({ still, animated, playing, className }: HoverIconProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img key={playing ? "play" : "still"} src={playing ? animated : still} alt="" aria-hidden width={100} height={100} className={className} />
  );
}
