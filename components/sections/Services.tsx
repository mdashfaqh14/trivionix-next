"use client";

import { motion } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import { SpineStar } from "@/components/ui/Icons";

type Spine = {
  num: string;
  title: string;
  /** artboard units (u) */
  width: number;
  height: number;
  /** offset from the horizontal centre, in u */
  leftOffset: number;
  top: number;
  /** resting rotation in degrees (pivot: top-left) */
  rotate: number;
};

/**
 * "Book spine" bars. They start rotated 90° (standing) and swing to their resting angle
 * when scrolled into view (800ms easeOut, staggered 0.2s + 0.1s × i). Each spine is
 * draggable within ±500×±300px with 0.2 elastic overshoot and lifts (scale 1.03) on drag.
 */
const SPINES: Spine[] = [
  { num: "01", title: "Interactive Websites", width: 722.11, height: 115.64, leftOffset: -251.36, top: 373, rotate: 95.24 },
  { num: "02", title: "WebGL & 3D", width: 575.63, height: 115.64, leftOffset: -81.22, top: 523.48, rotate: 90 },
  { num: "03", title: "Motion & Scroll", width: 673.28, height: 115.64, leftOffset: 40.4, top: 425.87, rotate: 90 },
  { num: "04", title: "Web Applications", width: 575.63, height: 115.64, leftOffset: 156.47, top: 512.25, rotate: 80.86 },
  { num: "05", title: "Brand & Identity", width: 667.75, height: 115.28, leftOffset: 368.15, top: 431.4, rotate: 90 },
];

function ServiceSpine({ spine, index }: { spine: Spine; index: number }) {
  const { num, title, width, height, leftOffset, top, rotate } = spine;
  const left =
    leftOffset < 0 ? `calc(50% - (${Math.abs(leftOffset)} * var(--u)))` : `calc(50% + (${leftOffset} * var(--u)))`;

  return (
    <motion.div
      className="service-spine"
      drag
      dragConstraints={{ left: -500, right: 500, top: -300, bottom: 300 }}
      dragElastic={0.2}
      whileDrag={{ scale: 1.03, zIndex: 50 }}
      initial={{ rotate: 90 }}
      whileInView={{ rotate }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 + 0.1 * index }}
      style={{
        width: `calc(${width} * var(--u))`,
        height: `calc(${height} * var(--u))`,
        left,
        top: `calc(${top} * var(--u))`,
      }}
    >
      <div className="service-spine-content">
        <span className="service-spine-num">{num}</span>
        <span className="service-spine-title">{title}</span>
        <div className="service-spine-icon">
          <SpineStar />
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="services-section">
      <h2 className="services-title">
        <SplitText text="Our Services" type="title" />
      </h2>
      {SPINES.map((spine, i) => (
        <ServiceSpine key={spine.num} spine={spine} index={i} />
      ))}
    </section>
  );
}
