"use client";

import { useState } from "react";
import SplitText from "@/components/ui/SplitText";

const FAQS = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "Interactive marketing sites, product launches, portfolios, web apps and WebGL or 3D experiences — anywhere you want visitors to play with the page instead of just reading it. We also design the brand identity to go with it.",
  },
  {
    question: "Won’t all this animation slow my site down?",
    answer:
      "Not if it’s built properly. We budget every animation, load 3D only when it’s needed, and test on mid-range phones as well as laptops. Before launch, every page has to hit our Lighthouse targets: 90+ performance, 95+ accessibility and 92+ best practices.",
  },
  {
    question: "Which tools and tech do you use?",
    answer:
      "We design in Figma and build with Next.js, React and TypeScript. Motion runs on GSAP, Framer Motion and Lenis, and 3D on Three.js and WebGL. You own all the code when we hand it over.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. We keep what already works — your content, your search rankings and your brand — and rebuild the experience around it so it looks sharper, feels alive and loads faster.",
  },
  {
    question: "Do you work with clients outside Lucknow?",
    answer:
      "Yes. We’re based in Lucknow, Uttar Pradesh, and work remotely with clients across India and around the world, sharing live previews of the site as it’s built so you can test every interaction yourself.",
  },
] as const;

/** Single-open accordion. */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        <h2 className="faq-title">
          <SplitText text="FAQ" type="title" />
        </h2>
        <div className="faq-list">
          {FAQS.map((item, i) => {
            const active = open === i;
            return (
              <div key={item.question} className={`faq-item${active ? " active" : ""}`}>
                <div
                  role="button"
                  tabIndex={0}
                  className="faq-header"
                  aria-expanded={active}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(active ? null : i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpen(active ? null : i);
                    }
                  }}
                >
                  <h3 className="faq-question">{item.question}</h3>
                  <div className="faq-icon-wrapper" aria-hidden>
                    <div className="faq-icon-h" />
                    <div className="faq-icon-v" />
                  </div>
                </div>
                <div className="faq-content" id={`faq-panel-${i}`} role="region">
                  <p style={{ margin: 0 }}>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
