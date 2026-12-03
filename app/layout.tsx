import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Gilda_Display, IBM_Plex_Mono, Inter, Inter_Tight } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import ContactModal from "@/components/ContactModal";

import "./globals.css";
import "@/styles/hero.css";
import "@/styles/about.css";
import "@/styles/services.css";
import "@/styles/projects.css";
import "@/styles/process.css";
import "@/styles/why-choose-us.css";
import "@/styles/testimonials.css";
import "@/styles/pricing.css";
import "@/styles/faq.css";
import "@/styles/footer.css";
import "@/styles/contact-form.css";
import "@/styles/legal.css";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400", variable: "--font-gilda", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter-tight", display: "swap" });
/** Ink-trap display face for the footer wordmark (variable: weight, optical size, width). */
const inkTrap = Bricolage_Grotesque({ subsets: ["latin"], weight: "variable", axes: ["opsz", "wdth"], variable: "--font-inktrap", display: "swap" });
/** Mono face for the contact form (matches the studio site form). */
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Trivionix — Websites People Can’t Stop Touching",
  description: "Trivionix is a Lucknow-based studio designing and building interactive websites, web apps and custom software that people can’t stop touching.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gilda.variable} ${inter.variable} ${interTight.variable} ${inkTrap.variable} ${plexMono.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <ContactModal />
      </body>
    </html>
  );
}
