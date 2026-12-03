import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { CONTACT_HREF, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy — Trivionix",
  description: "How Trivionix collects, uses and protects the information you share through this website.",
};

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    heading: "Who we are",
    body: (
      <>
        <p>
          Trivionix is an independent web design and development studio based in {SITE.location}, founded by {SITE.owner}. We design and build
          interactive websites, WebGL and 3D experiences, motion, web applications and brand identities.
        </p>
        <p>
          In this policy, “Trivionix”, “we”, “us” and “our” mean the studio. “You” means anyone who visits this website or contacts us through it.
          We decide why and how your information is used, so we are responsible for it (the “data fiduciary” under India’s Digital Personal
          Data Protection Act, 2023).
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    heading: "What we collect",
    body: (
      <>
        <p>We only collect what you choose to send us. Browsing this website does not require you to share anything.</p>
        <h3>When you use the contact form</h3>
        <table className="legal__table">
          <thead>
            <tr>
              <th>Information</th>
              <th>Why we ask for it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Your name</td>
              <td>So we know who we are talking to.</td>
            </tr>
            <tr>
              <td>How to reach you — email address, X (Twitter) handle, LinkedIn profile, Instagram handle, or other details you give</td>
              <td>So we can reply on the channel you prefer.</td>
            </tr>
            <tr>
              <td>Project type and budget (a plan, or an amount you enter)</td>
              <td>So we can understand the scope and prepare a fitting proposal.</td>
            </tr>
            <tr>
              <td>Project details</td>
              <td>So we understand your goals before we reply.</td>
            </tr>
            <tr>
              <td>The page you sent the form from</td>
              <td>So we know where the enquiry came from.</td>
            </tr>
          </tbody>
        </table>
        <p>
          The form also has a hidden field that people never see. It helps us filter out automated spam and contains nothing about you.
        </p>
        <p>
          The contact form is the only place on this website where you can send us information. We don’t run a mailing list; if we start
          one, we will update this policy and ask for your consent first.
        </p>
        <h3>Information collected automatically</h3>
        <p>
          We do not use analytics, advertising or tracking tools on this website. Like any website, our hosting provider may keep standard
          technical logs (such as IP address, browser type and the time of a request) to keep the site secure and running. We do not use these
          logs to identify you.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    heading: "How we use your information",
    body: (
      <>
        <ul>
          <li>To reply to your enquiry and answer your questions.</li>
          <li>To prepare a quote or proposal for your project.</li>
          <li>To plan and deliver a project if you decide to work with us.</li>
          <li>To keep records we are required to keep by law (for example, for tax and accounting once a project is agreed).</li>
          <li>To protect this website and the form from spam and misuse.</li>
        </ul>
        <div className="legal__callout">
          <p>
            We never sell your information, and we do not add you to marketing lists. We will only contact you about the enquiry you sent,
            unless you ask us to keep in touch.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "consent",
    heading: "Your consent",
    body: (
      <>
        <p>
          Before the contact form can be sent, you tick a box agreeing to this policy. That consent covers using your information for the
          purposes above.
        </p>
        <p>
          You can withdraw your consent at any time by <a href={CONTACT_HREF}>sending us a message</a>. Withdrawing consent does not affect
          anything we did before you withdrew it, and we may need to keep some records where the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    heading: "Who we share it with",
    body: (
      <>
        <p>We share your information only with the services we need to run this website and reply to you:</p>
        <ul>
          <li>
            <strong>Web3Forms</strong> — delivers contact form messages to our inbox. Your submission passes through their service so it can be
            emailed to us.
          </li>
          <li>
            <strong>Our email provider</strong> — stores the messages we receive and send.
          </li>
          <li>
            <strong>Our hosting provider</strong> — serves this website and may keep the technical logs described above.
          </li>
        </ul>
        <p>
          These providers may process information outside India. We only use reputable services and share no more than they need to do their
          job. We may also disclose information if the law requires it, or to protect our rights, our clients or the public.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    heading: "How long we keep it",
    body: (
      <>
        <ul>
          <li>
            <strong>Enquiries that don’t become projects:</strong> kept for up to 24 months, so we have the context if you get in touch again,
            then deleted.
          </li>
          <li>
            <strong>Enquiries that become projects:</strong> kept for as long as the project and our relationship last, and afterwards for as
            long as Indian tax and accounting law requires.
          </li>
        </ul>
        <p>You can ask us to delete your information sooner — see “Your rights” below.</p>
      </>
    ),
  },
  {
    id: "your-rights",
    heading: "Your rights",
    body: (
      <>
        <p>Under the Digital Personal Data Protection Act, 2023 you can:</p>
        <ul>
          <li>Ask for a summary of the information we hold about you and how we use it.</li>
          <li>Ask us to correct, complete or update your information.</li>
          <li>Ask us to delete your information (unless we must keep it by law).</li>
          <li>Withdraw your consent at any time.</li>
          <li>Nominate someone to exercise these rights for you in case of death or incapacity.</li>
          <li>Raise a grievance with us, and if you are not satisfied, with the Data Protection Board of India.</li>
        </ul>
        <p>
          To use any of these rights, <a href={CONTACT_HREF}>send us a message</a> starting with “Privacy request”. We will reply within 30
          days, and may ask you to confirm your identity first.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies & storage",
    body: (
      <>
        <p>
          This website does not set advertising or tracking cookies, and it does not show a cookie banner because it doesn’t need one. Our
          fonts and images are served from this website itself, so loading a page does not send your details to font or image services.
        </p>
        <p>If we ever add analytics or other cookies, we will update this policy and ask for your consent where required.</p>
      </>
    ),
  },
  {
    id: "other-websites",
    heading: "Links to other websites",
    body: (
      <p>
        Our project showcase links to live websites, some of which we built for others. When you open them you leave this website, and their
        own privacy policies apply. We are not responsible for how other websites handle your information.
      </p>
    ),
  },
  {
    id: "children",
    heading: "Children",
    body: (
      <p>
        This website is meant for businesses and adults. We do not knowingly collect information from anyone under 18. If you believe a child
        has sent us their details, please <a href={CONTACT_HREF}>let us know</a> and we will delete them.
      </p>
    ),
  },
  {
    id: "security",
    heading: "Keeping it safe",
    body: (
      <p>
        This website is served over a secure connection, the form only sends what you type, and we limit who can see enquiries to the people
        working on them. No system is completely secure, so please don’t send passwords, payment details or other sensitive information through
        the form.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: (
      <p>
        We will update this page if the way we handle information changes — for example, if we add a mailing list or analytics. The “last updated”
        date at the top always shows the latest version. If a change is significant, we will make it clear on this website.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact & grievances",
    body: (
      <>
        <p>
          For any privacy question, request or complaint, contact {SITE.owner}, founder of Trivionix, who handles grievances under the DPDP
          Act:
        </p>
        <ul>
          <li>
            Online: <a href={CONTACT_HREF}>send us a message</a> (start it with “Privacy request”)
          </li>
          <li>Location: Trivionix, {SITE.location}</li>
        </ul>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      intro={
        <p>
          Your project ideas and contact details are yours. This page explains, in plain language, what we collect when you visit this website
          or send us a message, why we need it, and the choices you have.
        </p>
      }
      sections={sections}
      sibling={{ href: SITE.termsUrl, label: "Terms of Use" }}
    />
  );
}
