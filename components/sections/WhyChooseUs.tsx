"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import { SquareChevrons } from "@/components/ui/Icons";
import { fadeUp } from "@/lib/motion";

type BarProps = {
  targetPercentage: number;
  title: string;
  className: "bar-white" | "bar-green";
  /** seconds */
  delay: number;
  /** bar height in artboard units */
  uHeight: number;
};

/**
 * Bar grows 0 → uHeight over 800ms easeOut. After `delay`, the label counts 0 → target
 * with an ease-out-quad curve, 1 − (1 − t)², over 800ms. Re-runs whenever it re-enters view.
 */
function Bar({ targetPercentage, title, className, delay, uHeight }: BarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: "some" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const timeout = window.setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / 800, 1);
        setValue(Math.floor((1 - (1 - t) * (1 - t)) * targetPercentage));
        if (t < 1) raf = requestAnimationFrame(step);
        else setValue(targetPercentage);
      };
      raf = requestAnimationFrame(step);
    }, delay * 1000);
    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [inView, targetPercentage, delay]);

  return (
    <div className="bar-wrap" ref={ref}>
      <motion.div
        className={`bar ${className}`}
        initial={{ height: 0 }}
        whileInView={{ height: `calc(${uHeight} * var(--u))` }}
        viewport={{ once: false, amount: "some" }}
        transition={{ duration: 0.8, ease: "easeOut", delay }}
      >
        <div className="bar-label">{value}%</div>
      </motion.div>
      <div className="bar-name">{title}</div>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="why-choose-us-section">
      <div className="wcu-container">
        <motion.div className="wcu-header" {...fadeUp(0, 50)}>
          <h2 className="wcu-title">
            <SplitText text="Built To Be Touched, <br/> Engineered To Be Fast." type="title" />
          </h2>
          <p className="wcu-subtitle">
            <SplitText
              text="Heavy Motion Means Nothing If The Site Feels Slow. Every Trivionix Build Is Measured Before It Goes Live."
              type="paragraph"
            />
          </p>
        </motion.div>

        <motion.div
          className="wcu-chart-area"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <h3 className="wcu-chart-title">The Scores Every Build Must Hit</h3>
          <div className="vertical-line-left" />
          <div className="vertical-line-right" />
          <div className="horiz-line-top" />
          <div className="horiz-line-bottom" />
          <div className="y-axis-labels">
            {["100%", "80%", "60%", "40%", "20%"].map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
          <div className="grid-lines">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="grid-line-dashed" />
            ))}
          </div>
          <div className="x-axis-line" />
          <div className="bars-container">
            <Bar targetPercentage={90} title="Performance" className="bar-white" delay={0.3} uHeight={360} />
            <Bar targetPercentage={95} title="Accessibility" className="bar-white" delay={0.4} uHeight={380} />
            <Bar targetPercentage={92} title="Best Practices" className="bar-green" delay={0.5} uHeight={368} />
          </div>
          <p className="wcu-footer-text">Minimum Lighthouse Targets We Test Before Every Launch</p>
          <a href="#contact-form" className="wcu-btn">
            <div className="wcu-btn-icon">
              <SquareChevrons />
            </div>
            Start A Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
