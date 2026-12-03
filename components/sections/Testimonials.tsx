"use client";

import { useEffect, useState } from "react";
import SplitText from "@/components/ui/SplitText";
import { ASSETS } from "@/lib/assets";

/**
 * Studio promises in the studio's own voice. Swap in real client reviews (with their
 * permission) once you have them — keep each quote under ~40 words to fit the TV screen.
 */
const TESTIMONIALS = [
  {
    text: "“Every site we ship has to pass one test: people should want to touch it. If scrolling, hovering and clicking don’t feel alive, it isn’t finished.”",
    name: "Md Ashfaq",
    role: "Founder, Trivionix",
    avatar: ASSETS.avatars[0],
  },
  {
    text: "“Beautiful isn’t enough. We profile every animation and keep it smooth on a mid-range phone, not just on a studio laptop.”",
    name: "Trivionix Studio",
    role: "Engineering",
    avatar: ASSETS.avatars[1],
  },
  {
    text: "“You talk directly to the people building your site — from the first sketch to launch day, from Lucknow to wherever you are.”",
    name: "Trivionix Studio",
    role: "Client Team",
    avatar: ASSETS.avatars[2],
  },
] as const;

/** Auto-advances every 5s; each slide re-mounts (keyed) to replay smoothFadeIn (1.2s, scale .98 → 1). */
export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => window.clearInterval(id);
  }, []);

  const t = TESTIMONIALS[index];

  return (
    <section id="reviews" className="testimonial-container">
      <h2 className="testimonial-heading">
        <SplitText text="Our Promise" type="title" />
      </h2>
      <div className="testimonial-frame-wrapper">
        <div className="testimonial-frame" style={{ backgroundImage: `url(${ASSETS.testimonialFrame})` }}>
          <div className="testimonial-content">
            <div key={index} className="testimonial-animate testimonial-slide" aria-live="polite">
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author-wrapper">
                <div className="testimonial-avatar" style={{ backgroundImage: `url(${t.avatar})` }} />
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
