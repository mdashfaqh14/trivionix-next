"use client";

import { useState } from "react";
import SplitText from "@/components/ui/SplitText";
import LoopIllustration from "@/components/ui/LoopIllustration";
import HoverIcon from "@/components/ui/HoverIcon";
import { CONTACT_HREF } from "@/lib/site";
import { withBase } from "@/lib/base";

/**
 * Footer "Start A Project" column: copy + a link that opens the contact form,
 * with an Icons8 "Send" icon (plays on hover/focus) and the Icons8 "paper airplane
 * with a check mark" animation (Bouncy style, same family as the About illustrations).
 */
export default function FooterContact() {
  const [active, setActive] = useState(false);
  const on = () => setActive(true);
  const off = () => setActive(false);

  return (
    <div className="footer-col footer-contact">
      <div className="footer-contact__text">
        <p className="footer-col-text">
          <SplitText text="Start A Project" type="paragraph" />
        </p>
        <p className="footer-col-text">
          <SplitText text="Tell Us What You’re Planning — <br/> We Reply Within One Working Day." type="paragraph" />
        </p>
        <a
          href={CONTACT_HREF}
          className="footer-email-form footer-contact-cta"
          onPointerEnter={on}
          onPointerLeave={off}
          onFocus={on}
          onBlur={off}
        >
          <span className="footer-email-input">Open the contact form</span>
          <HoverIcon still={withBase("/icons/send-still.png")} animated={withBase("/icons/send.png")} playing={active} className="footer-contact__icon" />
        </a>
      </div>

      <a href={CONTACT_HREF} className="footer-contact__art" aria-label="Open the contact form" tabIndex={-1}>
        <LoopIllustration
          src="/illustrations/contact"
          label="Animated illustration: a paper airplane flying off with a message, marked sent"
          className="footer-contact__video"
        />
      </a>
    </div>
  );
}
