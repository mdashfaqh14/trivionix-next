"use client";

import SplitText from "@/components/ui/SplitText";
import SquashWordmark from "@/components/ui/SquashWordmark";
import { SITE } from "@/lib/site";
import FooterContact from "@/components/ui/FooterContact";

/** Footer quick links — every one jumps to a real section on this page. */
const FOOTER_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export default function Footer() {
  return (
    <footer id="contact" className="footer-section">
      <div className="footer-top">
        <h2 className="footer-top-text">
          <SplitText text="Let’s Build Something Great Together. <br/> Follow Along @Trivionix" type="title" />
        </h2>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="footer-columns">
            <div className="footer-col">
              <p className="footer-col-text">
                <SplitText text="© Trivionix 2026" type="paragraph" />
              </p>
              <p className="footer-col-text">
                <SplitText text="Websites, Web Apps & Custom Software <br/> Built For Ambitious Businesses." type="paragraph" />
              </p>
              <p className="footer-col-text">
                <SplitText text="Lucknow, Uttar Pradesh, India" type="paragraph" />
              </p>
              <p className="footer-col-text footer-links footer-legal">
                <a href={SITE.privacyPolicyUrl}>Privacy Policy</a> · <a href={SITE.termsUrl}>Terms of Use</a>
              </p>
            </div>

            <FooterContact />

            <div className="footer-col" style={{ width: "auto" }}>
              <p className="footer-col-text">
                <SplitText text="Say Hello !" type="paragraph" />
              </p>
              <p className="footer-col-text footer-col-text-constrained footer-links" style={{ maxWidth: "calc(300 * var(--u))" }}>
                {FOOTER_LINKS.map((l, i) => (
                  <span key={l.href}>
                    <a href={l.href}>{l.label}</a>
                    {i < FOOTER_LINKS.length - 1 && " - "}
                    {i === 2 && <br className="desktop-br" />}
                  </span>
                ))}
              </p>
              <p className="footer-col-text">
                <SplitText text="Lucknow, Uttar Pradesh, India" type="paragraph" />
              </p>
            </div>
          </div>

          <a href="#home" className="footer-wordmark-link" aria-label="Back to top">
            <SquashWordmark text="TRIVIONIX" className="footer-huge-text" />
          </a>
        </div>
      </div>
    </footer>
  );
}
