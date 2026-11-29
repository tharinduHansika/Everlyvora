import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** "dark" = for light backgrounds (header), "light" = for dark backgrounds (footer, home hero). */
  tone?: "dark" | "light";
  /** Where the logo is shown. Picks the matching size from siteConfig.logo.sizes. */
  placement?: "header" | "footer";
  className?: string;
};

/**
 * How the logo is shown on dark backgrounds when there is no separate
 * white logo file (siteConfig.logo.light is empty):
 *  - "white"    → the whole logo is turned white (best for one-colour logos)
 *  - "original" → the logo keeps its colours on a soft white pill (best for multi-colour logos)
 */
const LIGHT_TREATMENT: "white" | "original" = "white";

export function Logo({ tone = "dark", placement = "header", className }: LogoProps) {
  const light = tone === "light";
  const { logo } = siteConfig;

  const hasLightFile = Boolean(logo.light);
  const src = light && hasLightFile ? logo.light : logo.dark;

  // Only change the colours when a dark-background logo is needed and no white file exists.
  const recolour = light && !hasLightFile;

  // Phone/tablet height and desktop (1024px+) height for this placement.
  const mobileHeight = placement === "footer" ? logo.sizes.footerMobile : logo.sizes.headerMobile;
  const desktopHeight = placement === "footer" ? logo.sizes.footerDesktop : logo.sizes.headerDesktop;

  const sizeVars = {
    "--logo-h": `${mobileHeight}px`,
    "--logo-h-lg": `${desktopHeight}px`,
  } as CSSProperties;

  const imageStyle: CSSProperties = {
    ...sizeVars,
    ...(recolour && LIGHT_TREATMENT === "white" ? { filter: "brightness(0) invert(1)" } : {}),
  };

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 transition-opacity hover:opacity-80",
        recolour && LIGHT_TREATMENT === "original" && src && "rounded-full bg-white/90 px-3 py-1.5",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={siteConfig.name}
          width={logo.width}
          height={logo.height}
          priority={placement === "header"}
          // SVG files are served as they are (no resizing needed).
          unoptimized={src.toLowerCase().endsWith(".svg")}
          // Height comes from the sizes above; width follows the logo's own proportions.
          className="h-[var(--logo-h)] w-auto max-w-none lg:h-[var(--logo-h-lg)]"
          style={imageStyle}
        />
      ) : (
        <>
          <svg viewBox="0 0 32 28" aria-hidden className="h-6 w-auto">
            <ellipse cx="11" cy="15.5" rx="7.5" ry="10.5" transform="rotate(16 11 15.5)" className={light ? "fill-on-dark" : "fill-secondary"} />
            <ellipse cx="20" cy="12.5" rx="7.5" ry="10.5" transform="rotate(16 20 12.5)" className="fill-primary" />
          </svg>
          <span className={cn("text-[1.3rem] font-ui leading-none tracking-[-0.02em]", light ? "text-on-dark" : "text-heading")}>
            {siteConfig.shortName}
          </span>
        </>
      )}
    </Link>
  );
}