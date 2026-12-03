/**
 * Real Trivionix work, shared by the project grid and the hero TV showreel.
 * Screenshots in /public/projects are captures of each live site (1392×834 viewport).
 * To add a project, add a line here: the grid lays itself out 2 per row and the
 * section, footer text and scroll runway grow to fit; the hero TV gets a new channel.
 */
import { withBase } from "@/lib/base";

export type Project = { name: string; type: string; href: string; img: string; imgPos?: string };

export const PROJECTS: Project[] = [
  { name: "Trivionix Studio", type: "Studio Website", href: "https://mdashfaqh14.github.io/trivionix-studio/", img: withBase("/projects/trivionix-studio.jpg") },
  // These two showcase their footers (WebGL dome / glowing tree) rather than their heroes.
  { name: "Trivionix Ink", type: "Interactive Studio Site · Motion & WebGL", href: "https://mdashfaqh14.github.io/trivionix/", img: withBase("/projects/trivionix-ink-footer.jpg"), imgPos: "center" },
  { name: "Trivionix Digital", type: "Agency Website · AI-Powered Studio", href: "https://mdashfaqh14.github.io/trivionix-site/", img: withBase("/projects/trivionix-digital-footer.jpg"), imgPos: "center" },
  { name: "Site Director", type: "Product Website · AI Developer Tool", href: "https://mdashfaqh14.github.io/site-director/", img: withBase("/projects/site-director.jpg") },
  { name: "KALK Studio", type: "Studio Website · Identity & Type", href: "https://mdashfaqh14.github.io/kalk-studio/", img: withBase("/projects/kalk-studio.jpg") },
  { name: "Tidewright", type: "Campaign Website · Writers’ Residency", href: "https://mdashfaqh14.github.io/tidewright/", img: withBase("/projects/tidewright.jpg") },
];
