"use client";

import { motion } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import { ASSETS } from "@/lib/assets";
import { fadeUp } from "@/lib/motion";

const STEPS = [
  { num: "01", title: "Discover", icon: ASSETS.process.discover },
  { num: "02", title: "Design", icon: ASSETS.process.design },
  { num: "03", title: "Develop", icon: ASSETS.process.develop, active: true },
  { num: "04", title: "Launch", icon: ASSETS.process.launch },
] as const;

export default function Process() {
  return (
    <section id="process" className="process-section">
      <div className="process-container">
        <motion.div className="process-header" {...fadeUp(0, 50)}>
          <h2 className="process-title">
            <SplitText text="Our Process" type="title" />
          </h2>
          <div className="process-divider" />
        </motion.div>

        <div className="process-cards-wrap">
          {STEPS.map((step, i) => (
            // Cards drop in from y:-50, staggered 100ms
            <motion.div
              key={step.num}
              className={`process-card${"active" in step && step.active ? " active" : ""}`}
              {...fadeUp(0.1 * (i + 1), -50)}
            >
              <p className="process-step-num">{step.num}</p>
              <div className="process-icon-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={step.icon} alt={`${step.title} Icon`} style={{ width: "100%", height: "100%" }} />
              </div>
              <h3 className="process-step-title">{step.title}</h3>
            </motion.div>
          ))}
        </div>

        <motion.p className="process-footer-desc" {...fadeUp(0.5, 30)}>
          We transform your concepts into seamless digital experiences through a streamlined process that blends
          innovation, design, and precise coding.
        </motion.p>
      </div>
    </section>
  );
}
