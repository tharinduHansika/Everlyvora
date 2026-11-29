import { siteConfig } from "@/config/site";

/** Joins class names, skipping empty values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Click-to-call link. */
export function telLink(number: string = siteConfig.contact.phoneHref) {
  return `tel:${number.replace(/[^\d+]/g, "")}`;
}

/** WhatsApp chat link with an optional pre-filled message. */
export function whatsappLink(message: string = siteConfig.contact.whatsappMessage) {
  const number = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(email: string = siteConfig.contact.email) {
  return `mailto:${email}`;
}

/** Formats an ISO date (YYYY-MM-DD) as e.g. "24 Nov 2026". */
export function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}
