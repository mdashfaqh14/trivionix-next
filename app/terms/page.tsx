import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { CONTACT_HREF, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use — Trivionix",
  description: "The terms for using the Trivionix website, sending enquiries and how our project work is agreed.",
};

const sections: LegalSection[] = [
  {
    id: "about",
    heading: "About these terms",
    body: (
      <>
        <p>
          These terms apply when you visit or use this website, run by Trivionix, an independent web design and development studio based in{" "}
          {SITE.location}. By using the website you agree to them. If you don’t agree, please don’t use the website.
        </p>
        <p>
          These terms cover the website only. Any project we take on is governed by its own written proposal or agreement (see “Project work”
          below).
        </p>
      </>
    ),
  },
  {
    id: "using-the-site",
    heading: "Using the website",
    body: (
      <>
        <p>You’re welcome to browse, play with the interactions and share our pages. Please don’t:</p>
        <ul>
          <li>Use the website for anything unlawful, or in a way that harms Trivionix or anyone else.</li>
          <li>Send spam, automated or bulk messages through the contact form, or try to get around its spam protection.</li>
          <li>Try to break, overload or gain unauthorised access to the website, its code or the services behind it.</li>
          <li>Copy the website’s design, code or content to pass it off as your own (see “Our content” below).</li>
        </ul>
        <p>We may block access for anyone who misuses the website.</p>
      </>
    ),
  },
  {
    id: "enquiries",
    heading: "Enquiries & quotes",
    body: (
      <>
        <p>
          Sending the contact form is an enquiry, not an order. It doesn’t create a contract or commit either of us to anything. We aim to reply
          within one working day, but we can’t guarantee we’ll take on every project.
        </p>
        <div className="legal__callout">
          <p>
            <strong>Prices on this website are starting points.</strong> “From $99” (Starter) and “From $999” (Professional) show where plans
            begin, and Enterprise is priced per project. Your final price, scope, timeline and payment terms are confirmed in a written proposal
            before any work starts.
          </p>
        </div>
        <p>Plan features listed on this website describe what a plan typically includes. The proposal you accept is what we actually deliver.</p>
      </>
    ),
  },
  {
    id: "project-work",
    heading: "Project work",
    body: (
      <>
        <p>
          When you decide to work with us, we agree the details in writing — a proposal, quote or agreement. If anything in that document
          differs from these terms, the project document wins. In general:
        </p>
        <ul>
          <li>
            <strong>Ownership:</strong> once a project is paid in full, you own the final design and code we deliver for you, as our FAQ
            promises.
          </li>
          <li>
            <strong>Third-party parts:</strong> open-source libraries, fonts, images and tools stay under their own licences, which we’ll point
            out where they matter.
          </li>
          <li>
            <strong>Our know-how:</strong> we keep our general methods, starter code and tools we built before or outside your project, and you
            get the right to use them as part of your deliverables.
          </li>
          <li>
            <strong>Portfolio:</strong> we may show finished work in our portfolio and project showcase, unless we agree in writing to keep it
            private.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "our-content",
    heading: "Our content",
    body: (
      <>
        <p>
          The Trivionix name and logo, and this website’s design, code, text, animations and graphics belong to Trivionix unless stated
          otherwise. You may share links to the website and short quotes with credit, but you may not copy, resell or republish it without our
          written permission.
        </p>
        <p>
          Projects shown in our showcase remain the property of their respective owners and are shown to demonstrate our work.
        </p>
      </>
    ),
  },
  {
    id: "other-websites",
    heading: "Links to other websites",
    body: (
      <p>
        Our project showcase links to live websites, and our legal pages may link to external resources. We don’t control those websites and
        aren’t responsible for their content, availability or privacy practices. Visiting them is at your own discretion.
      </p>
    ),
  },
  {
    id: "no-warranty",
    heading: "No guarantees",
    body: (
      <p>
        We work hard to keep this website accurate, fast and available, but it is provided “as is”. Information on it — including prices,
        services and examples — may change without notice, and we don’t guarantee the website will always be error-free or uninterrupted.
      </p>
    ),
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    body: (
      <p>
        To the extent the law allows, Trivionix is not liable for any indirect or consequential loss arising from your use of this website or
        websites it links to. Nothing in these terms limits liability that cannot be limited by law. Liability for project work is set out in
        the project’s own agreement.
      </p>
    ),
  },
  {
    id: "privacy",
    heading: "Your privacy",
    body: (
      <p>
        How we handle the information you send through this website is explained in our <a href={SITE.privacyPolicyUrl}>Privacy Policy</a>,
        which forms part of these terms.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The “last updated” date at the top shows the latest version, and the version on this page
        when you use the website is the one that applies.
      </p>
    ),
  },
  {
    id: "law",
    heading: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute about them or this website will be handled by the courts at Lucknow, Uttar
        Pradesh. We’d always rather sort things out by talking first — please get in touch.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact",
    body: (
      <ul>
        <li>
          Online: <a href={CONTACT_HREF}>send us a message</a>
        </li>
        <li>Location: Trivionix, {SITE.location}</li>
      </ul>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal · Terms"
      title="Terms of Use"
      intro={
        <p>
          The ground rules for using this website, sending us an enquiry and how project work with Trivionix is agreed — written to be read, not
          skimmed past.
        </p>
      }
      sections={sections}
      sibling={{ href: SITE.privacyPolicyUrl, label: "Privacy Policy" }}
    />
  );
}
