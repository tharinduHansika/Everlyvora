import { Inter, Mrs_Saint_Delafield } from "next/font/google";

/**
 * Font loading (self-hosted automatically by Next.js — no layout shift,
 * no external requests at runtime).
 *
 * To change the site font: swap the import below and keep the same
 * `variable` name. `src/config/theme.ts` references these variables.
 * (Names are prefixed "--font-loaded-" so they never clash with Tailwind's
 * own `--font-*` theme variables.)
 */
export const fontInter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-loaded-inter",
});

/** Decorative handwritten font used only for the footer signature. */
export const fontSignature = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-loaded-signature",
});

export const fontVariables = `${fontInter.variable} ${fontSignature.variable}`;
