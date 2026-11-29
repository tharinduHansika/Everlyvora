import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Pill buttons from the reference designs.
 *  - primary:   orange fill, white text          ("Contact us")
 *  - secondary: white fill, dark text            ("Schedule a visit", "Learn more")
 *  - soft:      cream fill, dark text            (on white panels)
 *  - outline:   transparent, white border/text   (on dark images)
 */
export type ButtonVariant = "primary" | "secondary" | "soft" | "outline";

const base =
  "group/btn inline-flex min-h-11 items-center justify-center gap-2 rounded-button px-6 py-2.5 text-xs font-ui leading-none whitespace-nowrap transition-[background-color,color,transform,box-shadow] duration-300 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 sm:px-7";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-dark hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-raised",
  secondary: "bg-surface text-heading hover:-translate-y-0.5 hover:shadow-raised",
  soft: "bg-background text-heading hover:-translate-y-0.5 hover:shadow-raised",
  outline: "border border-on-dark/70 text-on-dark hover:bg-on-dark hover:text-heading",
};

export function buttonClasses(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

/** Internal navigation button (uses Next.js <Link>). */
export function ButtonLink({ variant = "primary", className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}

type TextLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  className?: string;
  children: ReactNode;
};

/** Small "Explore more →" style link with an animated arrow. */
export function ArrowLink({ className, children, ...props }: TextLinkProps) {
  return (
    <Link
      className={cn(
        "group/arrow inline-flex items-center gap-2 text-small font-ui text-heading transition-colors hover:text-primary",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover/arrow:translate-x-1" />
    </Link>
  );
}
