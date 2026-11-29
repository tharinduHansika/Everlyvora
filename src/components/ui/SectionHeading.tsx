import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Chip } from "./Chip";
import { Sparkle } from "./Decorations";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  /** Use "h1" for the main page heading. */
  as?: "h1" | "h2";
  /** Size of the heading: display (60px) for page heroes, section (40px) otherwise. */
  size?: "display" | "section";
  /** Orange sparkle doodle to the left of centred headings. */
  sparkle?: boolean;
  chipVariant?: "light" | "muted";
  /** Light text for use on images / dark backgrounds. */
  inverted?: boolean;
  className?: string;
  titleClassName?: string;
  textClassName?: string;
};

/** Eyebrow chip + heading + intro paragraph, as used throughout the designs. */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  as: Tag = "h2",
  size = "section",
  sparkle = false,
  chipVariant = "light",
  inverted = false,
  className,
  titleClassName,
  textClassName,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn("relative", centered ? "mx-auto max-w-[36rem] text-center" : "max-w-[48rem]", className)}>
      {sparkle && centered && (
        <Sparkle className="absolute -top-1 -left-2 size-8 sm:-left-12 sm:top-2 sm:size-10 lg:-left-20" />
      )}
      {eyebrow && (
        <div data-reveal>
          <Chip variant={chipVariant}>{eyebrow}</Chip>
        </div>
      )}
      <Tag
        data-reveal
        className={cn(
          size === "display" ? "text-display" : "text-h2",
          eyebrow && "mt-4",
          inverted && "text-on-dark",
          titleClassName,
        )}
      >
        {title}
      </Tag>
      {text && (
        <p
          data-reveal
          className={cn(
            "mt-4 text-lead",
            inverted ? "text-on-dark/85" : "text-body",
            centered && "mx-auto",
            textClassName,
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}
