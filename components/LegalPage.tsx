import type { ReactNode } from "react";
import { HexLogo } from "@/components/ui/Icons";
import { CONTACT_HREF, SITE } from "@/lib/site";
import { withBase } from "@/lib/base";

export type LegalSection = { id: string; heading: string; body: ReactNode };

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
  /** The other legal page, linked at the bottom. */
  sibling: { href: string; label: string };
};

/**
 * Shared layout for the Privacy Policy and Terms of Use: slim top bar back to the
 * site, serif title, "last updated" line, a sticky contents list on desktop and
 * numbered sections. Server component — no client JS needed.
 */
export default function LegalPage({ eyebrow, title, intro, sections, sibling }: LegalPageProps) {
  return (
    <main className="legal" id="top">
      <header className="legal__bar">
        <a href={withBase("/")} className="legal__brand" aria-label="Trivionix home">
          <span className="legal__logo">
            <HexLogo />
          </span>
          Trivionix
        </a>
        <nav className="legal__bar-links" aria-label="Legal">
          <a href={withBase("/")}>← Back to site</a>
          <a href={CONTACT_HREF} className="legal__contact">
            Contact
          </a>
        </nav>
      </header>

      <section className="legal__hero">
        <p className="legal__eyebrow">{eyebrow}</p>
        <h1 className="legal__title">{title}</h1>
        <p className="legal__meta">
          Last updated: <time>{SITE.legalUpdated}</time> · Applies to this website
        </p>
        <div className="legal__intro">{intro}</div>
      </section>

      <div className="legal__layout">
        <nav className="legal__toc" aria-label="On this page">
          <p className="legal__toc-title">On this page</p>
          <ol>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span className="legal__toc-num">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="legal__body">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="legal__section">
              <h2>
                <span className="legal__num">{String(i + 1).padStart(2, "0")}</span>
                {s.heading}
              </h2>
              {s.body}
            </section>
          ))}

          <aside className="legal__cta">
            <p>
              Questions about this page? <a href={CONTACT_HREF}>Send us a message</a> — a real person replies within one working day.
            </p>
            <p className="legal__sibling">
              See also: <a href={sibling.href}>{sibling.label}</a> · <a href="#top">Back to top ↑</a>
            </p>
          </aside>
        </article>
      </div>

      <footer className="legal__footer">
        <span>© Trivionix {new Date().getFullYear()}</span>
        <span>{SITE.location}</span>
      </footer>
    </main>
  );
}
