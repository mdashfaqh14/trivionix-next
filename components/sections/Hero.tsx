"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import RollText from "@/components/ui/RollText";
import { DoubleChevron, Hamburger, HexLogo } from "@/components/ui/Icons";
import HeroTV from "@/components/ui/HeroTV";
import { useIntroReady } from "@/components/Intro";

/** Hero copy waits (invisibly, holding its space) until the opening animation reveals the page. */
function HeroText({ text, type }: { text: string; type: "title" | "paragraph" }) {
  const ready = useIntroReady();
  return ready ? <SplitText text={text} type={type} /> : <span style={{ visibility: "hidden" }}>{text}</span>;
}

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About Us" },
  { href: "#reviews", label: "Promise" },
  { href: "#contact-form", label: "Contact" },
] as const;

/** Expanding icon-box button rendered as a link so it navigates (smooth-scrolled by Lenis for #anchors). */
function IconBoxButton({ label, className, href, onClick }: { label: string; className: string; href: string; onClick?: () => void }) {
  return (
    <a href={href} onClick={onClick} className={`hero-btn animated-btn ${className}`}>
      <div className="btn-icon-box">
        <DoubleChevron className="btn-icon-svg" />
      </div>
      <RollText text={label} />
    </a>
  );
}

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header id="home" className="header">
      <div className="inner-container">
        <nav className="nav-container">
          <div className="nav-links-pill">
            <a href="#home" className="logo" aria-label="Trivionix — back to top">
              <HexLogo />
            </a>
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="nav-link nav-link-anim" data-text={item.label}>
                <span>{item.label}</span>
              </a>
            ))}
            <button type="button" className="mobile-menu-btn" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
              <Hamburger />
            </button>
          </div>

          <IconBoxButton label="Let's Talk" href="#contact-form" className="lets-talk lets-talk-desktop" />

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                className="mobile-dropdown"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {NAV.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact-form"
                  onClick={() => setMenuOpen(false)}
                  className="hero-btn animated-btn lets-talk"
                  style={{ display: "flex", width: "100%", margin: 0, padding: 0 }}
                >
                  <div className="btn-icon-box">
                    <DoubleChevron className="btn-icon-svg" />
                  </div>
                  <RollText text="Let's Talk" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        <div className="main-content">
          <h1 className="main-title">
            <HeroText text="Websites People" type="title" />
          </h1>
          <div className="bottom-section">
            <h2 className="subtitle">
              <HeroText text="Can’t Stop Touching." type="title" />
            </h2>
            <p className="description">
              <HeroText
                text="We design and build interactive websites, web apps and custom software — digital products people can’t stop touching."
                type="paragraph"
              />
            </p>
            <IconBoxButton label="See What We Build" href="#work" className="see-what see-what-we-build-btn" />
          </div>
        </div>

        <div className="image-container">
          <HeroTV />
        </div>

        <div className="bg-text-container" aria-hidden>
          <div className="bg-text-track">
            <span className="bg-text">Interactive Websites WebGL Motion Web Apps Interactive Websites WebGL Motion Web Apps</span>
          </div>
        </div>
      </div>
    </header>
  );
}
