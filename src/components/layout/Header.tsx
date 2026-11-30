"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { headerCta, mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn, mailtoLink, telLink, whatsappLink } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

/** Routes whose hero image sits behind a transparent header (white text). */
const OVERLAY_ROUTES = ["/"];

/** Screen width (px) where the desktop navigation takes over — matches Tailwind's `lg`. */
const DESKTOP_MIN_WIDTH = 1024;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the menu whenever the route changes (adjusting state during render).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  const overlay = OVERLAY_ROUTES.includes(pathname) && !scrolled && !menuOpen;

  // Solid background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const frame = requestAnimationFrame(onScroll); // initial check after mount
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the mobile menu if the window is widened to desktop size.
  useEffect(() => {
    const desktop = window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // While the menu is open: lock page scroll and close on Escape.
  // Focus stays on the toggle ("Close menu"); the next Tab moves into the menu links.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  /** Fade/slide-in for each menu row, staggered with CSS (no JavaScript animation needed). */
  const itemMotion = (index: number) => ({
    className: cn(
      "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
      menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
    ),
    style: { transitionDelay: menuOpen ? `${80 + index * 45}ms` : "0ms" },
  });

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-t-4 border-primary transition-[background-color,box-shadow] duration-300",
          menuOpen ? "bg-background" : overlay ? "bg-transparent" : "bg-background/95 backdrop-blur-md",
          scrolled && !menuOpen && "shadow-card",
        )}
      >
        <div className="container-site flex h-[calc(var(--ev-layout-header-height)-4px)] items-center justify-between gap-6">
          <Logo tone={overlay ? "light" : "dark"} placement="header" />

          {/* Desktop navigation (1024px and wider) */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1.5">
              {mainNavigation.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-chip px-2.5 py-1.5 text-small font-ui whitespace-nowrap transition-colors duration-300 xl:px-3",
                        active
                          ? "bg-surface text-primary"
                          : overlay
                            ? "text-on-dark hover:bg-on-dark/15"
                            : "text-heading hover:bg-surface/70 hover:text-primary",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <ButtonLink href={headerCta.href}>{headerCta.label}</ButtonLink>
            </div>

            {/* Mobile menu toggle (below 1024px) */}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={cn(
                "relative z-10 -mr-2 flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-full transition-colors lg:hidden",
                overlay ? "text-on-dark hover:bg-on-dark/15" : "text-heading hover:bg-surface/70",
              )}
            >
              {menuOpen ? (
                <X aria-hidden className="pointer-events-none size-6" />
              ) : (
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="pointer-events-none size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M8 12h12M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu panel.
          Rendered OUTSIDE the <header> on purpose: the header's backdrop blur would
          otherwise trap a fixed panel inside the header's own small box. */}
      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={cn(
          "fixed inset-x-0 bottom-0 top-[var(--ev-layout-header-height)] z-40 overflow-y-auto overscroll-contain bg-background lg:hidden",
          "transition-[opacity,visibility] duration-300 motion-reduce:transition-none",
          menuOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="container-site flex min-h-full flex-col pt-6 pb-10">
          <ul className="flex flex-col">
            {mainNavigation.map((item, index) => {
              const active = isActive(pathname, item.href);
              const motion = itemMotion(index);
              return (
                <li key={item.href} className={cn("border-b border-line", motion.className)} style={motion.style}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex min-h-14 items-center text-h3 font-heading tracking-[-0.02em] transition-colors",
                      active ? "text-primary" : "text-heading hover:text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className={cn("mt-8", itemMotion(mainNavigation.length).className)} style={itemMotion(mainNavigation.length).style}>
            <ButtonLink href={headerCta.href} className="w-full">
              {headerCta.label}
            </ButtonLink>
          </div>

          <ul
            className={cn("mt-8 space-y-3 text-small", itemMotion(mainNavigation.length + 1).className)}
            style={itemMotion(mainNavigation.length + 1).style}
          >
            <li>
              <a href={telLink()} className="inline-flex min-h-11 items-center gap-3 text-heading hover:text-primary">
                <Phone aria-hidden className="size-5 text-primary" /> {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-3 text-heading hover:text-primary"
              >
                <MessageCircle aria-hidden className="size-5 text-primary" /> WhatsApp us
              </a>
            </li>
            <li>
              <a href={mailtoLink()} className="inline-flex min-h-11 items-center gap-3 text-heading hover:text-primary">
                <Mail aria-hidden className="size-5 text-primary" /> {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}