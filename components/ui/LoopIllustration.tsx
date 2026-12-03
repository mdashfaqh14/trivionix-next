"use client";

import { useEffect, useRef } from "react";
import { withBase } from "@/lib/base";

type LoopIllustrationProps = {
  /** Base path without extension, e.g. "/illustrations/design" → .mp4 (Safari, HEVC+alpha), .webm (VP9+alpha), -poster.png */
  src: string;
  label: string;
  className?: string;
};

/**
 * Transparent looping illustration (Icons8 "Bouncy" animations).
 * - Source order matters: HEVC first for Safari, VP9 webm for Chrome/Firefox/Edge.
 * - Plays only while on screen, and stays on the still poster for reduced-motion users.
 */
export default function LoopIllustration({ src: path, label, className }: LoopIllustrationProps) {
  const src = withBase(path);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      video.pause();
      return;
    }
    let onScreen = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = !!entry?.isIntersecting;
        if (onScreen) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(video);
    // Browsers pause video in background tabs; pick the loop back up when the visitor returns.
    const onVisible = () => {
      if (document.visibilityState === "visible" && onScreen) video.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="metadata"
      poster={`${src}-poster.png`}
      aria-label={label}
      role="img"
    >
      <source src={`${src}.mp4`} type='video/mp4; codecs="hvc1"' />
      <source src={`${src}.webm`} type="video/webm" />
    </video>
  );
}
