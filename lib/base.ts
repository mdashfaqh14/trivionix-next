/**
 * Base path the site is served from.
 * - Local dev / custom domain: "" (site at the root)
 * - GitHub Pages project site: "/trivionix-next" (set by the deploy workflow)
 * Next.js adds it to its own JS/CSS automatically; plain <img>, background images,
 * videos and <a href> to our own pages need withBase().
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a root-relative path ("/projects/a.jpg") with the base path. */
export const withBase = (path: string) => `${BASE_PATH}${path}`;
