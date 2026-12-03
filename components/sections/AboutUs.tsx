"use client";

import { motion } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import RollText from "@/components/ui/RollText";
import LoopIllustration from "@/components/ui/LoopIllustration";

const popIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: false },
  transition: { duration: 0.8, ease: "easeOut" as const, delay },
});

export default function AboutUs() {
  return (
    <section id="about" className="aboutus-section">
      <div className="aboutus-inner">
        <div className="aboutus-top-container">
          <h2 className="aboutus-title">
            <SplitText text="Trivionix Studio" type="title" />
          </h2>
          <div className="aboutus-divider" />
        </div>

        <p className="aboutus-left-text">
          <SplitText
            text="We Design Innovative Websites, Web Applications, And Tailored Software That Transform Your Concepts Into Standout Digital Experiences."
            type="paragraph"
          />
        </p>
        <p className="aboutus-right-text">
          <SplitText
            text="We Develop Cutting-Edge Websites, Web Apps, And Personalized Software That Convert Your Ideas Into Impressive Digital Solutions."
            type="paragraph"
          />
        </p>

        <motion.div {...popIn(0)} className="aboutus-img-1 aboutus-illus">
          <LoopIllustration src="/illustrations/design" label="Animated illustration: designing a letter on screen with graphic tools" className="aboutus-illus__video" />
        </motion.div>

        <h3 className="aboutus-mid-title">
          <SplitText text="Design" type="title" />
          <br />
          <SplitText text="×" type="title" />
          <br />
          <SplitText text="Technology" type="title" />
        </h3>

        <motion.div {...popIn(0.2)} className="aboutus-img-2 aboutus-illus">
          <LoopIllustration src="/illustrations/technology" label="Animated illustration: a wrench turning interlocking gears" className="aboutus-illus__video" />
        </motion.div>

        <h1 className="aboutus-large-text">
          <SplitText text="We Turn Bold Ideas <br/> Into Thoughtful Digital <br/> Products." type="title" />
        </h1>

        {/* Smiley: rotates in from -30° to -16.97° over 1.5s */}
        <motion.svg
          initial={{ opacity: 0, rotate: -30 }}
          whileInView={{ opacity: 1, rotate: -16.97 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="aboutus-smiley"
          viewBox="0 0 313 313"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <circle cx="156.5" cy="156.5" r="146.5" stroke="#FF5252" strokeWidth="20" />
          <circle cx="100" cy="110" r="12" fill="#FF5252" />
          <circle cx="213" cy="110" r="12" fill="#FF5252" />
          <path d="M100 180 Q156.5 240 213 180" stroke="#FF5252" strokeWidth="20" strokeLinecap="round" fill="none" />
        </motion.svg>

        <a href="#process" className="aboutus-button">
          <RollText text="Explore Our Approach" className="aboutus-button-text" />
        </a>
      </div>
    </section>
  );
}
