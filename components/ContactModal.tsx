"use client";

import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUDGET_OTHER, BUDGETS, CONTACT_HREF, CONTACT_METHODS, PROJECT_TYPES, SITE } from "@/lib/site";

type Fields = {
  name: string;
  contactMethod: string;
  contactValue: string;
  projectType: string;
  budget: string;
  budgetAmount: string;
  details: string;
  consent: boolean;
  website: string;
};
type ErrorKey = "name" | "contactMethod" | "contactValue" | "projectType" | "budget" | "budgetAmount" | "details" | "consent";
type Errors = Partial<Record<ErrorKey, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const EMPTY: Fields = {
  name: "",
  contactMethod: "",
  contactValue: "",
  projectType: "",
  budget: "",
  budgetAmount: "",
  details: "",
  consent: false,
  website: "",
};

const methodOf = (value: string) => CONTACT_METHODS.find((m) => m.value === value);

/** What the email says for the budget, e.g. "Professional (from $999)" or "Other: ₹50,000". */
function budgetLabel(f: Fields) {
  if (f.budget === BUDGET_OTHER) return `Other: ${f.budgetAmount.trim()}`;
  const plan = BUDGETS.find((b) => b.value === f.budget);
  return plan ? `${plan.value} (${plan.hint.toLowerCase()})` : "";
}

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "This field is required.";
  const method = methodOf(f.contactMethod);
  if (!method) e.contactMethod = "Please choose how we should reach you.";
  else if (!f.contactValue.trim()) e.contactValue = `Please enter your ${method.noun}.`;
  else {
    const problem = method.check(f.contactValue.trim());
    if (problem) e.contactValue = problem;
  }
  if (!f.projectType) e.projectType = "Please select one option.";
  if (!f.budget) e.budget = "Please choose a plan or Other.";
  else if (f.budget === BUDGET_OTHER) {
    if (!f.budgetAmount.trim()) e.budgetAmount = "Please enter your budget amount.";
    else if (!/\d/.test(f.budgetAmount)) e.budgetAmount = "Please include a number, e.g. $1,500.";
  }
  if (f.details.trim().length < 10) e.details = "Description must be at least 10 characters.";
  if (!f.consent) e.consent = "Please accept the Privacy Policy.";
  return e;
}

/** Slides a follow-up field open/closed beneath the dropdown that revealed it. */
function Reveal({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div
          className="cform__reveal"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Envelope mark for the form header (pixel-stepped, brand red). */
function MailMark() {
  return (
    <svg className="cform__mark" viewBox="0 0 48 32" aria-hidden shapeRendering="crispEdges">
      <rect x="2" y="2" width="44" height="28" rx="3" fill="#FFFFFF" stroke="#15151C" strokeWidth="2.5" />
      <path d="M3 4 L24 19 L45 4" fill="none" stroke="#15151C" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="34" y="18" width="10" height="10" rx="2" fill="#FF2A2A" stroke="#15151C" strokeWidth="2" />
      <path d="M37 23 l2 2 l3 -4" fill="none" stroke="#15151C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * "Drop us a message" contact form in a modal. Opens from any link to #contact-form
 * (and on page load when the URL has #contact-form). Validates like the studio site's
 * form, then posts to Web3Forms. Esc, the close button or the backdrop closes it.
 */
export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState<{ name: string; method: string; value: string } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;

  const openModal = useCallback((trigger?: HTMLElement | null) => {
    returnFocus.current = trigger ?? (document.activeElement as HTMLElement | null);
    // Always open on a fresh form, even if it's reopened before the last "Message sent" view finished closing.
    setStatus((s) => (s === "sent" || s === "error" ? "idle" : s));
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    if (location.hash === CONTACT_HREF) history.replaceState(null, "", location.pathname + location.search);
  }, []);

  // Any click on a link to #contact-form opens the modal (Lenis finds no such element, so it doesn't scroll).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.(`a[href="${CONTACT_HREF}"]`) as HTMLElement | null;
      if (!a) return;
      e.preventDefault();
      openModal(a);
    };
    document.addEventListener("click", onClick);
    if (location.hash === CONTACT_HREF) openModal(null);
    return () => document.removeEventListener("click", onClick);
  }, [openModal]);

  // While open: pause smooth scroll, lock the page, Esc closes, Tab stays inside, focus the first field.
  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !cardRef.current) return;
      const focusables = [...cardRef.current.querySelectorAll<HTMLElement>("a[href], button:not(:disabled), input:not([tabindex='-1']), select, textarea")].filter(
        (el) => el.offsetParent !== null,
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    // Focus the first field (or the Close button on the "Message sent" view).
    const t = window.setTimeout(() => {
      const card = cardRef.current;
      (card?.querySelector<HTMLElement>(".cform__input") ?? card?.querySelector<HTMLElement>(".cform__submit"))?.focus();
    }, 80);

    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
      window.__lenis?.start();
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, close]);

  // After the first submit attempt, errors update live as the visitor fixes fields.
  const update = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    const next = { ...fields, [key]: value };
    // A different contact method needs different details, so start that field fresh.
    if (key === "contactMethod" && value !== fields.contactMethod) next.contactValue = "";
    setFields(next);
    if (tried) setErrors(validate(next));
    if (status === "error") setStatus("idle");
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      const firstKey = Object.keys(found)[0];
      document.getElementById(id(firstKey))?.focus();
      return;
    }
    if (!SITE.web3formsKey) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(SITE.web3formsEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject: `New enquiry: ${fields.projectType || "project"} — ${SITE.brand}`,
          from_name: `${SITE.brand} website`,
          name: fields.name.trim(),
          "Contact via": fields.contactMethod,
          "Contact details": fields.contactValue.trim(),
          // Only a real email address goes in `email`, which Web3Forms uses as the reply-to.
          ...(fields.contactMethod === "Email" ? { email: fields.contactValue.trim() } : {}),
          "Project type": fields.projectType,
          Budget: budgetLabel(fields),
          message: fields.details.trim(),
          "Sent from page": location.pathname || "/",
          botcheck: fields.website,
        }),
        signal: controller.signal,
      });
      const body = await res.json().catch(() => null);
      if (!res.ok || body?.success !== true) throw new Error("send failed");
      setSentTo({ name: fields.name.trim(), method: fields.contactMethod, value: fields.contactValue.trim() });
      setFields(EMPTY);
      setErrors({});
      setTried(false);
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  };

  const fieldClass = (k: keyof Errors) => `cform__field${errors[k] ? " is-error" : ""}`;
  const method = methodOf(fields.contactMethod);
  /** Picking a choice that reveals a field moves the cursor straight into it. */
  const focusSoon = (key: string) => window.setTimeout(() => document.getElementById(id(key))?.focus(), 60);
  const errorFor = (k: keyof Errors) =>
    errors[k] ? (
      <p className="cform__note" id={id(`${k}-error`)} role="alert">
        {errors[k]}
      </p>
    ) : null;
  const describedBy = (k: keyof Errors) => (errors[k] ? id(`${k}-error`) : undefined);

  return (
    <AnimatePresence
      onExitComplete={() => {
        if (status === "sent" || status === "error") setStatus("idle");
      }}
    >
      {open && (
        <motion.div
          className="cform-overlay"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <motion.div
            ref={cardRef}
            className="cform__card"
            role="dialog"
            aria-modal="true"
            aria-labelledby={id("title")}
            initial={{ opacity: 0, y: 40, scale: 0.96, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.8 }}
          >
            <button type="button" className="cform__close" aria-label="Close the contact form" onClick={close}>
              <svg viewBox="0 0 32 32" fill="none" aria-hidden>
                <rect x="1" y="1" width="30" height="30" rx="4" stroke="currentColor" strokeWidth="2" />
                <path d="M9 9L23 23M23 9L9 23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            {status === "sent" && sentTo ? (
              <div className="cform__sent" role="status" aria-live="polite">
                <MailMark />
                <p className="cform__title" id={id("title")}>
                  Message sent
                </p>
                <p className="cform__lead">
                  Thanks{sentTo.name ? `, ${sentTo.name}` : ""}! We’ve received your request and will get back to you{" "}
                  {sentTo.method === "Email" ? "at" : sentTo.method === "Other" ? "via" : `on ${sentTo.method} at`}{" "}
                  <strong>{sentTo.value}</strong> soon.
                </p>
                <button type="button" className="cform__submit" onClick={close}>
                  Close
                </button>
              </div>
            ) : (
              <form className="cform__form" noValidate onSubmit={onSubmit}>
                <header className="cform__head">
                  <MailMark />
                  <p className="cform__title" id={id("title")}>
                    Drop us a message
                  </p>
                  <p className="cform__lead">Tell us what you’re planning. A real person replies within one working day.</p>
                </header>

                <div className="cform__fields">
                  <div className={fieldClass("name")}>
                    <label className="cform__label" htmlFor={id("name")}>
                      Your name
                    </label>
                    <input
                      id={id("name")}
                      className="cform__input"
                      type="text"
                      name="name"
                      maxLength={120}
                      autoComplete="name"
                      placeholder="e.g. Alex Morgan"
                      value={fields.name}
                      onChange={(e) => update("name", e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={describedBy("name")}
                    />
                    {errorFor("name")}
                  </div>

                  <div className={fieldClass("contactMethod")}>
                    <label className="cform__label" htmlFor={id("contactMethod")}>
                      How should we reach you?
                    </label>
                    <select
                      id={id("contactMethod")}
                      className={`cform__input cform__input--select${fields.contactMethod ? "" : " is-placeholder"}`}
                      name="contactMethod"
                      value={fields.contactMethod}
                      onChange={(e) => {
                        update("contactMethod", e.target.value);
                        focusSoon("contactValue");
                      }}
                      aria-required="true"
                      aria-invalid={!!errors.contactMethod}
                      aria-describedby={describedBy("contactMethod")}
                    >
                      <option value="" disabled>
                        Select a contact method
                      </option>
                      {CONTACT_METHODS.map((m) => (
                        <option key={m.value} value={m.value}>
                          {m.value}
                        </option>
                      ))}
                    </select>
                    {errorFor("contactMethod")}

                    <Reveal show={!!method}>
                      {method && (
                        <div className={`${fieldClass("contactValue")} cform__amount`}>
                          <label className="cform__label" htmlFor={id("contactValue")}>
                            {method.label}
                          </label>
                          <input
                            key={method.value}
                            id={id("contactValue")}
                            className="cform__input"
                            type={method.type}
                            name="contactValue"
                            maxLength={254}
                            autoComplete={method.autoComplete ?? "off"}
                            spellCheck={false}
                            autoCapitalize="off"
                            placeholder={method.placeholder}
                            value={fields.contactValue}
                            onChange={(e) => update("contactValue", e.target.value)}
                            aria-required="true"
                            aria-invalid={!!errors.contactValue}
                            aria-describedby={describedBy("contactValue")}
                          />
                          {errorFor("contactValue")}
                        </div>
                      )}
                    </Reveal>
                  </div>

                  <div className={fieldClass("projectType")}>
                    <label className="cform__label" htmlFor={id("projectType")}>
                      Project type
                    </label>
                    <select
                      id={id("projectType")}
                      className={`cform__input cform__input--select${fields.projectType ? "" : " is-placeholder"}`}
                      name="projectType"
                      value={fields.projectType}
                      onChange={(e) => update("projectType", e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.projectType}
                      aria-describedby={describedBy("projectType")}
                    >
                      <option value="" disabled>
                        Select a project type
                      </option>
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {errorFor("projectType")}
                  </div>

                  <div className={fieldClass("budget")}>
                    <label className="cform__label" htmlFor={id("budget")}>
                      Budget
                    </label>
                    <select
                      id={id("budget")}
                      className={`cform__input cform__input--select${fields.budget ? "" : " is-placeholder"}`}
                      name="budget"
                      value={fields.budget}
                      onChange={(e) => {
                        update("budget", e.target.value);
                        if (e.target.value === BUDGET_OTHER) focusSoon("budgetAmount");
                      }}
                      aria-required="true"
                      aria-invalid={!!errors.budget}
                      aria-describedby={describedBy("budget")}
                    >
                      <option value="" disabled>
                        Select a plan or Other
                      </option>
                      {BUDGETS.map((b) => (
                        <option key={b.value} value={b.value}>
                          {b.value === BUDGET_OTHER ? "Other — enter an amount" : `${b.value} — ${b.hint.toLowerCase()}`}
                        </option>
                      ))}
                    </select>
                    {errorFor("budget")}

                    <Reveal show={fields.budget === BUDGET_OTHER}>
                      <div className={`${fieldClass("budgetAmount")} cform__amount`}>
                        <label className="cform__label" htmlFor={id("budgetAmount")}>
                          Your budget
                        </label>
                        <input
                          id={id("budgetAmount")}
                          className="cform__input"
                          type="text"
                          name="budgetAmount"
                          maxLength={60}
                          placeholder="e.g. $1,500 or ₹50,000"
                          value={fields.budgetAmount}
                          onChange={(e) => update("budgetAmount", e.target.value)}
                          aria-required="true"
                          aria-invalid={!!errors.budgetAmount}
                          aria-describedby={describedBy("budgetAmount")}
                        />
                        {errorFor("budgetAmount")}
                      </div>
                    </Reveal>
                  </div>

                  <div className={fieldClass("details")}>
                    <label className="cform__label" htmlFor={id("details")}>
                      Project details
                    </label>
                    <textarea
                      id={id("details")}
                      className="cform__input cform__input--area"
                      name="details"
                      maxLength={5000}
                      placeholder="Tell us about your goals, audience, features, and anything else we should know."
                      value={fields.details}
                      onChange={(e) => update("details", e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.details}
                      aria-describedby={describedBy("details")}
                    />
                    {errorFor("details")}
                  </div>

                  {/* Spam trap: hidden from people, bots tend to fill it. */}
                  <div className="cform__trap" aria-hidden="true">
                    <label htmlFor={id("website")}>Leave this field empty</label>
                    <input
                      id={id("website")}
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={fields.website}
                      onChange={(e) => update("website", e.target.value)}
                    />
                  </div>

                  <div className={`cform__consent${errors.consent ? " is-error" : ""}`}>
                    <input
                      id={id("consent")}
                      className="cform__checkbox"
                      type="checkbox"
                      name="consent"
                      checked={fields.consent}
                      onChange={(e) => update("consent", e.target.checked)}
                      aria-invalid={!!errors.consent}
                      aria-describedby={describedBy("consent")}
                    />
                    <label htmlFor={id("consent")}>
                      I agree to the processing of my personal data in accordance with the{" "}
                      <a className="cform__link" href={SITE.privacyPolicyUrl} target="_blank" rel="noopener noreferrer">
                        Privacy Policy
                      </a>
                      .
                    </label>
                    {errorFor("consent")}
                  </div>
                </div>

                {status === "error" && (
                  <p className="cform__alert" role="alert">
                    {SITE.web3formsKey ? "The message did not send. Please try again." : "The contact form is not connected yet."}
                  </p>
                )}

                <button type="submit" className={`cform__submit${status === "sending" ? " is-sending" : ""}`} disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Start a Project"}
                  <svg viewBox="0 0 16 16" aria-hidden>
                    <path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <p className="cform__legal">
                  By submitting this form, you agree to our{" "}
                  <a className="cform__link" href={SITE.privacyPolicyUrl} target="_blank" rel="noopener noreferrer">
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a className="cform__link" href={SITE.termsUrl} target="_blank" rel="noopener noreferrer">
                    Terms of Use
                  </a>
                  .
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
