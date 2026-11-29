"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { headerCta, mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { cn, mailtoLink, telLink, whatsappLink } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

/** Routes whose hero image sits behind a transparent header (white text). */
const OVERLAY_ROUTES = ["/"];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the menu whenever the route changes (adjusting state during render).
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

  // Lock page scroll, support Escape and animate links while the menu is open.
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

    const menu = menuRef.current;
    menu?.querySelector<HTMLElement>("a")?.focus();

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      if (!menu) return;
      gsap.from(menu.querySelectorAll("[data-menu-item]"), { autoAlpha: 0, y: 24, stagger: 0.05, duration: 0.5, clearProps: "all" });
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      mm.revert();
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-t-4 border-primary transition-[background-color,box-shadow] duration-300",
        overlay ? "bg-transparent" : "bg-background/95 backdrop-blur-md",
        scrolled && !menuOpen && "shadow-card",
      )}
    >
      <div className="container-site flex h-[calc(var(--ev-layout-header-height)-4px)] items-center justify-between gap-6">
        <Logo tone={overlay ? "light" : "dark"} placement="header" />

        {/* Desktop navigation */}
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

          {/* Mobile menu toggle */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={cn(
              "-mr-2 flex size-11 items-center justify-center rounded-full transition-colors lg:hidden",
              overlay ? "text-on-dark" : "text-heading",
            )}
          >
            {menuOpen ? (
              <X aria-hidden className="size-6" />
            ) : (
              <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 7h16M8 12h12M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-[var(--ev-layout-header-height)] overflow-y-auto bg-background lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site flex min-h-full flex-col pt-6 pb-10">
          <ul className="flex flex-col">
            {mainNavigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} data-menu-item className="border-b border-line">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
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

          <div data-menu-item className="mt-8">
            <ButtonLink href={headerCta.href} className="w-full">
              {headerCta.label}
            </ButtonLink>
          </div>

          <ul data-menu-item className="mt-8 space-y-3 text-small">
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
    </header>
  );
}
