"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import RollText from "@/components/ui/RollText";
import { DoubleChevron } from "@/components/ui/Icons";
import { PROJECTS } from "@/lib/projects";

/* Grid geometry in artboard units (u), from the template's 3-row layout. */
const GRID = { top: 271, rowPitch: 553, colLeft: [88, 820], tail: 286 } as const;
const ROWS = Math.ceil(PROJECTS.length / 2);
/** Where the description + button sit, and the sheet's total height. */
const BOTTOM_TOP = GRID.top + ROWS * GRID.rowPitch;
const SHEET_HEIGHT = BOTTOM_TOP + GRID.tail;
/** Scroll runway: the template's 700vh for 3 rows, ±60vh per row so pacing stays the same. */
const RUNWAY_VH = 700 + (ROWS - 3) * 60;

const MARQUEE = "Websites people can’t stop touching.";

/**
 * Scroll choreography over a 700vh runway, progress p ∈ [0,1] ("start start" → "end end"):
 *   arch scale  : p 0 → 0.35 → 0.5   ⇒ 1 → 6 → 50   (the arch "door" swallows the viewport)
 *   copy opacity: p 0 → 0.25 → 0.35  ⇒ 1 → 1 → 0, scale 1 → 1 → 0.8, display:none after 0.35
 *   portfolio y : p 0.35 → 0.5 → 0.65 → 1 ⇒ 0 → -100vh → -100vh (hold) → -sheetHeight
 */
export default function Projects() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [viewportH, setViewportH] = useState(1000);
  const [sheetH, setSheetH] = useState(2214);

  useEffect(() => {
    const onResize = () => setViewportH(window.innerHeight);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!sheetRef.current) return;
    const ro = new ResizeObserver(([entry]) => entry && setSheetH(entry.contentRect.height));
    ro.observe(sheetRef.current);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: runwayRef, offset: ["start start", "end end"] });
  const archScale = useTransform(scrollYProgress, [0, 0.35, 0.5], [1, 6, 50]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.25, 0.35], [1, 1, 0]);
  const copyScale = useTransform(scrollYProgress, [0, 0.25, 0.35], [1, 1, 0.8]);
  const copyDisplay = useTransform(scrollYProgress, (p) => (p >= 0.35 ? "none" : "block"));
  const sheetY = useTransform(scrollYProgress, [0.35, 0.5, 0.65, 1], [0, -viewportH, -viewportH, -sheetH]);

  const copyStyle = { opacity: copyOpacity, scale: copyScale, display: copyDisplay };

  return (
    <div className="projects-wrapper">
      <div className="zoom-container" ref={runwayRef} style={{ height: `${RUNWAY_VH}vh` }}>
        {/* Anchor for #work: scroll progress 0.5, where the project grid fills the screen */}
        <div id="work" aria-hidden style={{ position: "absolute", top: `${(RUNWAY_VH - 100) * 0.5}vh`, left: 0, width: 1, height: 1 }} />
        <div className="sticky-section">
          <div className="zoom-content">
            <motion.div className="projects-arch" style={{ scale: archScale }} />
            <motion.h2 className="projects-left-title" style={copyStyle}>
              Look The
              <br />
              Inside
            </motion.h2>
            <motion.h2 className="projects-right-title" style={copyStyle}>
              Our
              <br />
              Project
              <br />
              Here
            </motion.h2>
            <motion.p className="projects-paragraph" style={copyStyle}>
              We Design And Develop Modern Websites, Web Applications, And Custom Software That Turn Ideas Into Powerful
              Digital Products.
            </motion.p>
            <motion.div className="projects-scroll-down" style={copyStyle}>
              Scroll Down
            </motion.div>
          </div>

          <motion.div
            ref={sheetRef}
            className="portfolio-section"
            style={{ y: sheetY, ["--sheet-h" as string]: SHEET_HEIGHT, ["--bottom-top" as string]: BOTTOM_TOP }}
          >
            <div className="portfolio-title">
              <div className="marquee-content">
                {[0, 1].map((half) => (
                  <div className="marquee-half" key={half} aria-hidden={half === 1}>
                    <span className="marquee-text">{MARQUEE}</span>
                    <span className="marquee-text">{MARQUEE}</span>
                  </div>
                ))}
              </div>
            </div>

            {PROJECTS.map((p, i) => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`portfolio-item${i === 0 ? " active" : ""}`}
                style={{
                  left: `calc(${GRID.colLeft[i % 2]} * var(--u))`,
                  top: `calc(${GRID.top + Math.floor(i / 2) * GRID.rowPitch} * var(--u))`,
                  textDecoration: "none",
                }}
              >
                <div className="portfolio-img" role="img" aria-label={`${p.name} website shown on a retro TV`}>
                  <div className="tv-body">
                    <div className="tv-bezel">
                      <div className="tv-screen" style={{ backgroundImage: `url(${p.img})`, backgroundPosition: p.imgPos }} />
                    </div>
                  </div>
                  <div className="tv-feet" aria-hidden>
                    <span />
                    <span />
                  </div>
                </div>
                <h3 className="portfolio-name">{p.name}</h3>
                <span className="portfolio-type">{p.type} ↗</span>
              </a>
            ))}

            <div className="portfolio-bottom-wrap">
              <p className="portfolio-desc">
                Every Trivionix build is made to be played with — scroll, drag, hover and click all do something, and every
                interaction is engineered to stay fast on every device. These are a few of our favourites.
              </p>
              <a href="#contact-form" className="portfolio-btn">
                <div className="portfolio-btn-arrow">
                  <DoubleChevron className="portfolio-btn-svg" />
                </div>
                <RollText text="Start a Project" rollClass="portfolio-btn-text-anim" className="portfolio-btn-text" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
