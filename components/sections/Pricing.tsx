"use client";

import { useEffect, useRef, useState } from "react";
import SplitText from "@/components/ui/SplitText";
import RollText from "@/components/ui/RollText";
import { DoubleChevronFaded } from "@/components/ui/Icons";

type Plan = {
  id: number;
  name: string;
  desc: string;
  features: [string[], string[]];
  price: string;
  theme: "dark" | "lime";
  /** px on the 1600×1175 artboard */
  pos: { left: number; top: number };
  nub: "left" | "right";
};

const PLANS: Plan[] = [
  {
    id: 1,
    name: "Starter",
    desc: "For a sharp one-page site to get you online.",
    features: [
      ["-1-Page Responsive Site", "-Basic Animations"],
      ["-Contact Form", "-1 Week Support"],
    ],
    price: "$99",
    theme: "dark",
    pos: { left: 771, top: 252 },
    nub: "left",
  },
  {
    id: 2,
    name: "Professional",
    desc: "For growing businesses and custom web solutions.",
    features: [
      ["-Responsive Website", "-CMS Integration", "-API Integration"],
      ["-Advanced UI/UX", "-30 Days Support", "-Mobile Optimization"],
    ],
    price: "$999",
    theme: "lime",
    pos: { left: 845, top: 528 },
    nub: "left",
  },
  {
    id: 3,
    name: "Enterprise",
    desc: "For growing businesses and custom web solutions.",
    features: [
      ["-Responsive Website", "-CMS Integration", "-API Integration"],
      ["-Advanced UI/UX", "-30 Days Support", "-Mobile Optimization"],
    ],
    price: "Custom",
    theme: "dark",
    pos: { left: 116, top: 696 },
    nub: "right",
  },
];

/** Circuit traces (stroke #7F7F7F) and the lime light pulses that run along them. */
const TRACES = [
  { d: "M -2000 368 L 748 368", delay: "0s" },
  { d: "M 532 368 L 532 642 L 822 642", delay: "1.2s" },
  { d: "M 834 642 L 834 802 L 725 802", delay: "2.5s" },
];

function CardBack() {
  return (
    <div className="card-back">
      <a href="#contact-form" className="pricing-animated-btn" onClick={(e) => e.stopPropagation()}>
        <div className="pricing-btn-icon-box">
          <DoubleChevronFaded className="pricing-btn-icon-svg" />
        </div>
        <RollText text="Start A Project" rollClass="pricing-nav-link-anim" />
      </a>
    </div>
  );
}

function PlanCard({ plan, flipped, onFlip }: { plan: Plan; flipped: boolean; onFlip: () => void }) {
  const isLime = plan.theme === "lime";
  const strong = isLime ? "#15151C" : "#FFFFFF";
  const soft = isLime ? "#15151C" : "#CDCDCD";

  return (
    <div
      className="card-container"
      style={{ left: `${plan.pos.left}px`, top: `${plan.pos.top}px` }}
      onClick={onFlip}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onFlip()}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${plan.name} plan, ${plan.price}`}
    >
      <div className={`card-inner${flipped ? " flipped" : ""}`}>
        <div className={`card-front ${isLime ? "is-lime" : "is-dark"}`}>
          <div className={`card-connector-nub is-${plan.nub}`} />
          <div className="card-content">
            <div className="card-head">
              <div>
                <div className="card-name" style={{ color: strong }}>
                  {plan.name}
                </div>
                <div className="card-copy card-desc" style={{ color: soft }}>
                  {plan.desc}
                </div>
              </div>
              <div className="card-features">
                {plan.features.map((col, ci) => (
                  <div className="card-features-col" key={ci}>
                    {col.map((f) => (
                      <div className="card-copy" style={{ color: soft }} key={f}>
                        {f}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="card-price">
              <div className="card-copy card-price-from" style={{ color: soft }}>
                From
              </div>
              <div className="card-price-value" style={{ color: strong }}>
                {plan.price}
              </div>
            </div>
          </div>
        </div>
        <CardBack />
      </div>
    </div>
  );
}

/** Clicking a card flips it on X (600ms); it auto-flips back after 3s. One card flipped at a time. */
export default function Pricing() {
  const [flippedId, setFlippedId] = useState<number | null>(null);
  const timer = useRef<number | null>(null);

  const flip = (id: number) => {
    if (timer.current) window.clearTimeout(timer.current);
    setFlippedId(id);
    timer.current = window.setTimeout(() => setFlippedId(null), 3000);
  };

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-container">
        <div className="pricing-title-1">
          <SplitText text="Flexible Plans For" type="title" />
        </div>
        <div className="pricing-title-2">
          <SplitText text="Every Stage Of Your Business." type="title" />
        </div>
        <div className="pricing-subtitle">Choose a pricing and click the box</div>

        <svg className="pricing-svg" aria-hidden>
          <defs>
            <filter id="glow-effect" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComponentTransfer in="blur" result="glow">
                <feFuncA type="linear" slope="1.5" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {TRACES.map((t) => (
            <path key={`base-${t.d}`} d={t.d} fill="none" stroke="#7F7F7F" strokeWidth="2" />
          ))}
          {TRACES.map((t) => (
            <path
              key={`glow-${t.d}`}
              className="glow-path"
              d={t.d}
              pathLength={100}
              fill="none"
              stroke="#FF2A2A"
              strokeWidth="3"
              filter="url(#glow-effect)"
              style={{ animationDelay: t.delay }}
            />
          ))}
        </svg>

        {PLANS.map((plan) => (
          <PlanCard key={plan.id} plan={plan} flipped={flippedId === plan.id} onFlip={() => flip(plan.id)} />
        ))}
      </div>
    </section>
  );
}
