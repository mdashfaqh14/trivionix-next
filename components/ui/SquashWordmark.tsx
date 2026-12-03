"use client";

import { useRef, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";

/** Pointer x when the cursor is away: far enough that every letter rests at full height. */
const AWAY = -1e5;
/** Height the letter directly under the cursor squashes to (fraction of full height). */
const MIN_SCALE = 0.45;
/** Influence radius as a fraction of the wordmark's line height, so wide and narrow letters reach equally. */
const RADIUS = 0.55;
/** Spring for the squash and the recovery: quick, no visible bounce. */
const SPRING = { stiffness: 300, damping: 30, mass: 0.6 } as const;

const smoothstep = (k: number) => k * k * (3 - 2 * k);

function SquashLetter({ char, index, pointerX }: { char: string; index: number; pointerX: MotionValue<number> }) {
  const ref = useRef<HTMLSpanElement>(null);

  // Target height from the horizontal distance between the cursor and this letter's centre.
  const target = useTransform(pointerX, (px) => {
    const el = ref.current;
    if (!el || px === AWAY) return 1;
    const r = el.getBoundingClientRect();
    // offsetHeight ignores the current scaleY, so the radius stays constant while squashing.
    const distance = Math.abs(px - (r.left + r.width / 2)) / (el.offsetHeight * RADIUS);
    const k = Math.max(0, 1 - distance);
    return 1 - (1 - MIN_SCALE) * smoothstep(k);
  });
  const scaleY = useSpring(target, SPRING);

  return (
    // Outer span: the drop-in reveal (same timing as the site's other titles).
    <motion.span
      initial={{ opacity: 0, y: -40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ delay: index * 0.07, duration: 0.8, ease: "easeOut" }}
      style={{ display: "inline-block" }}
    >
      {/* Inner span: the squash, pinned to the baseline. */}
      <motion.span ref={ref} style={{ display: "inline-block", scaleY, transformOrigin: "50% 100%" }}>
        {char}
      </motion.span>
    </motion.span>
  );
}

/**
 * Giant wordmark whose letters squash toward the baseline under the cursor,
 * with neighbouring letters squashing less by distance, then springing back.
 */
export default function SquashWordmark({ text, className }: { text: string; className?: string }) {
  const pointerX = useMotionValue(AWAY);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" || e.pointerType === "pen") pointerX.set(e.clientX);
  };

  return (
    <div className={className} onPointerMove={onMove} onPointerLeave={() => pointerX.set(AWAY)} aria-label={text} role="img">
      {text.split("").map((char, i) => (
        <SquashLetter key={i} char={char} index={i} pointerX={pointerX} />
      ))}
    </div>
  );
}
