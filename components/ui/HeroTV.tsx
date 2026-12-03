"use client";

import { useEffect, useState } from "react";
import { PROJECTS } from "@/lib/projects";

/** How long each project stays on screen, and how long the static burst lasts. */
const HOLD_MS = 3200;
const STATIC_MS = 260;

/**
 * Retro TV for the hero, playing a showreel of real Trivionix projects.
 * The shell is an inline SVG (1114×720 artboard); the screen is an HTML layer
 * placed over the SVG's screen cut-out using percentages of the same artboard.
 * Channel change = short CRT static burst + new screenshot + on-screen channel label.
 * Clicking the TV jumps to the project grid.
 */
export default function HeroTV() {
  const [channel, setChannel] = useState(0);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let flipTimer = 0;
    const loop = window.setInterval(() => {
      if (document.hidden) return;
      setFlipping(true);
      flipTimer = window.setTimeout(() => {
        setChannel((c) => (c + 1) % PROJECTS.length);
        setFlipping(false);
      }, STATIC_MS);
    }, HOLD_MS);
    return () => {
      window.clearInterval(loop);
      window.clearTimeout(flipTimer);
    };
  }, []);

  const project = PROJECTS[channel];

  return (
    <a href="#work" className="hero-tv" aria-label={`Trivionix showreel — now showing ${project.name}. See our work.`}>
      {/* Screen layer (sits in the SVG's screen cut-out) */}
      <div className="hero-tv__screen" aria-hidden>
        {PROJECTS.map((p, i) => (
          <div
            key={p.img}
            className={`hero-tv__shot${i === channel ? " is-on" : ""}`}
            style={{ backgroundImage: `url(${p.img})`, backgroundPosition: p.imgPos ?? "center top" }}
          />
        ))}
        <div className={`hero-tv__static${flipping ? " is-on" : ""}`} />
        <div className="hero-tv__scanlines" />
        <div className="hero-tv__glare" />
        <div className="hero-tv__osd">
          <span className="hero-tv__ch">CH {String(channel + 1).padStart(2, "0")}</span>
          <span className="hero-tv__name">{project.name}</span>
        </div>
      </div>

      {/* Shell — chunky retro set (1114×720 artboard). Screen cut-out: x149 y170 w636 h412 r40. */}
      <svg className="hero-tv__shell" viewBox="0 0 1114 720" aria-hidden>
        <defs>
          <linearGradient id="tvShell" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FF7070" />
            <stop offset="0.18" stopColor="#FF3434" />
            <stop offset="0.75" stopColor="#F21E1E" />
            <stop offset="1" stopColor="#C21212" />
          </linearGradient>
          <linearGradient id="tvSide" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id="tvFoot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3A3A44" />
            <stop offset="1" stopColor="#15151C" />
          </linearGradient>
          <radialGradient id="tvKnob" cx="0.38" cy="0.32" r="0.75">
            <stop offset="0" stopColor="#4A4A55" />
            <stop offset="1" stopColor="#15151C" />
          </radialGradient>
          <radialGradient id="tvGround" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#15151C" stopOpacity="0.28" />
            <stop offset="1" stopColor="#15151C" stopOpacity="0" />
          </radialGradient>
          {/* Shell with the screen punched out so the HTML screen layer shows through */}
          <mask id="tvCut">
            <rect width="1114" height="720" fill="#fff" />
            <rect x="149" y="170" width="636" height="412" rx="40" fill="#000" />
          </mask>
        </defs>

        {/* ground shadow */}
        <ellipse cx="557" cy="690" rx="430" ry="26" fill="url(#tvGround)" />

        {/* rabbit-ear antennas (sway on idle) */}
        <g className="hero-tv__antenna">
          <line x1="538" y1="120" x2="392" y2="22" stroke="#15151C" strokeWidth="9" strokeLinecap="round" />
          <line x1="576" y1="120" x2="742" y2="16" stroke="#15151C" strokeWidth="9" strokeLinecap="round" />
          <circle cx="392" cy="22" r="15" fill="#FF2A2A" stroke="#15151C" strokeWidth="6" />
          <circle cx="742" cy="16" r="15" fill="#FF2A2A" stroke="#15151C" strokeWidth="6" />
        </g>
        <path d="M497 126 a60 42 0 0 1 120 0 z" fill="#2A2A33" stroke="#15151C" strokeWidth="6" strokeLinejoin="round" />

        {/* stubby feet */}
        <rect x="196" y="610" width="156" height="58" rx="16" fill="url(#tvFoot)" stroke="#15151C" strokeWidth="5" />
        <rect x="762" y="610" width="156" height="58" rx="16" fill="url(#tvFoot)" stroke="#15151C" strokeWidth="5" />

        {/* body + bezel, screen area cut out */}
        <g mask="url(#tvCut)">
          {/* offset ink shadow, like the site's cards */}
          <rect x="111" y="132" width="920" height="502" rx="88" fill="#15151C" />
          <rect x="97" y="118" width="920" height="502" rx="88" fill="url(#tvShell)" stroke="#15151C" strokeWidth="7" />
          {/* side shading + inner bevel */}
          <rect x="97" y="118" width="920" height="502" rx="88" fill="url(#tvSide)" />
          <rect x="113" y="134" width="888" height="470" rx="74" fill="none" stroke="#000" strokeOpacity="0.12" strokeWidth="4" />
          {/* deep bezel */}
          <rect x="127" y="148" width="680" height="456" rx="58" fill="#15151C" />
          <rect x="135" y="156" width="664" height="440" rx="50" fill="none" stroke="#3A3A44" strokeWidth="3" />
        </g>
        {/* glossy highlight along the top of the shell */}
        <path d="M190 136 H924" stroke="#FFB0B0" strokeWidth="7" strokeLinecap="round" opacity="0.75" />
        <path d="M118 210 V520" stroke="#FF8A8A" strokeWidth="5" strokeLinecap="round" opacity="0.5" />

        {/* control panel */}
        <g className="hero-tv__panel">
          <circle cx="912" cy="232" r="50" fill="#15151C" />
          <g className="hero-tv__dial">
            <circle cx="912" cy="232" r="40" fill="url(#tvKnob)" />
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return <line key={i} x1={912 + Math.cos(a) * 30} y1={232 + Math.sin(a) * 30} x2={912 + Math.cos(a) * 38} y2={232 + Math.sin(a) * 38} stroke="#5A5A66" strokeWidth="3" />;
            })}
            <line x1="912" y1="232" x2="912" y2="198" stroke="#FF2A2A" strokeWidth="8" strokeLinecap="round" />
          </g>
          <circle cx="890" cy="330" r="27" fill="#15151C" />
          <circle cx="890" cy="330" r="19" fill="url(#tvKnob)" />
          <circle cx="950" cy="330" r="10" fill="#15151C" />
          <circle cx="950" cy="330" r="6" fill="#9BFF6A" className="hero-tv__led" />
          {/* speaker slots */}
          {Array.from({ length: 5 }, (_, i) => (
            <rect key={i} x="852" y={400 + i * 34} width="118" height="13" rx="6.5" fill="#15151C" fillOpacity="0.72" />
          ))}
        </g>
      </svg>
    </a>
  );
}
