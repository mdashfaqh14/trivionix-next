/**
 * Site-wide settings for the contact form.
 *
 * Messages are delivered by Web3Forms (https://web3forms.com), which emails every
 * submission to the address the access key was created for. This is the same key
 * used by the Trivionix studio site, so both forms land in the same inbox.
 * Web3Forms keys are designed to be public (they only allow sending to the owner),
 * but you can override it per environment with NEXT_PUBLIC_WEB3FORMS_KEY.
 */
import { withBase } from "@/lib/base";

/**
 * Opening animation styles (components/Intro.tsx). Preview any with ?intro=<style>.
 *  tv      — TV power-on: red line opens into a CRT, switches off to reveal the site
 *  static  — Channel surf: static, flicks through real projects, rolls away
 *  shutter — Red blinds; TRIVIONIX squashes flat, blinds snap open
 *  iris    — Cartoon iris opening on the hero TV
 */
export const INTRO_STYLES = ["tv", "static", "shutter", "iris"] as const;
export type IntroStyle = (typeof INTRO_STYLES)[number];

export const SITE = {
  brand: "Trivionix",
  /** Which opening animation the live site uses. */
  intro: "iris" as IntroStyle,
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "a5521e2b-13e2-4252-93b8-95a8a682df15",
  web3formsEndpoint: "https://api.web3forms.com/submit",
  /** This site's own legal pages (app/privacy-policy and app/terms). */
  privacyPolicyUrl: withBase("/privacy-policy/"),
  termsUrl: withBase("/terms/"),
  /** Shown on the legal pages. Update the date whenever either page changes. */
  legalUpdated: "2 December 2026",
  location: "Lucknow, Uttar Pradesh, India",
  owner: "Md Ashfaq",
} as const;

/** Project types = the five Trivionix services (same as the Services section), plus two catch-alls. */
export const PROJECT_TYPES = [
  "Interactive Websites",
  "WebGL & 3D",
  "Motion & Scroll",
  "Web Applications",
  "Brand & Identity",
  "Full Project (several services)",
  "Not sure yet — I need a consultation",
] as const;

/**
 * Budget choices = the three Pricing plans (same names and prices as the Pricing section) + Other.
 * Choosing "Other" reveals an amount field.
 */
export const BUDGET_OTHER = "Other";
export const BUDGETS = [
  { value: "Starter", hint: "From $99" },
  { value: "Professional", hint: "From $999" },
  { value: "Enterprise", hint: "Custom" },
  { value: BUDGET_OTHER, hint: "Enter an amount" },
] as const;

/**
 * "How should we reach you?" — each method reveals its own details field.
 * `check` returns an error message, or "" when the value is fine.
 */
export type ContactMethod = {
  value: string;
  label: string;
  /** Used in the empty-field message: "Please enter your …". */
  noun: string;
  placeholder: string;
  type: "email" | "text";
  autoComplete?: string;
  check: (v: string) => string;
};

const isHandle = (v: string) => /^@?[A-Za-z0-9_.]{1,30}$/.test(v);

export const CONTACT_METHODS: ContactMethod[] = [
  {
    value: "Email",
    label: "Email address",
    noun: "email address",
    placeholder: "e.g. alex@morgandesign.com",
    type: "email",
    autoComplete: "email",
    check: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Please enter a valid email address."),
  },
  {
    value: "X (Twitter)",
    label: "X / Twitter handle",
    noun: "X handle",
    placeholder: "e.g. @alexmorgan",
    type: "text",
    check: (v) => (isHandle(v) ? "" : "Please enter a handle like @alexmorgan."),
  },
  {
    value: "LinkedIn",
    label: "LinkedIn profile",
    noun: "LinkedIn profile link",
    placeholder: "e.g. linkedin.com/in/alexmorgan",
    type: "text",
    // A profile link, or a bare LinkedIn username (3+ characters).
    check: (v) => (/linkedin\.com\/\S+/i.test(v) || /^@?[A-Za-z0-9_.-]{3,100}$/.test(v) ? "" : "Please paste your LinkedIn profile link."),
  },
  {
    value: "Instagram",
    label: "Instagram handle",
    noun: "Instagram handle",
    placeholder: "e.g. @alexmorgan",
    type: "text",
    check: (v) => (isHandle(v) ? "" : "Please enter a handle like @alexmorgan."),
  },
  {
    value: "Other",
    label: "Where can we reach you?",
    noun: "contact details",
    placeholder: "e.g. Telegram @alexmorgan or Discord alexmorgan",
    type: "text",
    check: (v) => (v.length >= 3 ? "" : "Please tell us where to reach you."),
  },
];

/** Any link with this href opens the contact form instead of navigating. */
export const CONTACT_HREF = "#contact-form";
