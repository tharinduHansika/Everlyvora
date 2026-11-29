import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbSchema, type BreadcrumbItem } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { JsonLd } from "./JsonLd";

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  /** Hide the visible trail but keep the structured data. */
  visuallyHidden?: boolean;
  className?: string;
};

/** Breadcrumb trail + BreadcrumbList structured data. */
export function Breadcrumbs({ items, visuallyHidden = false, className }: BreadcrumbsProps) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      {!visuallyHidden && (
        <nav aria-label="Breadcrumb" className={className}>
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-ui text-body">
            {items.map((item, index) => {
              const isLast = index === items.length - 1;
              return (
                <li key={item.path} className="flex items-center gap-1.5">
                  {isLast ? (
                    <span aria-current="page" className="text-heading">
                      {item.name}
                    </span>
                  ) : (
                    <Link href={item.path} className={cn("transition-colors hover:text-primary")}>
                      {item.name}
                    </Link>
                  )}
                  {!isLast && <ChevronRight aria-hidden className="size-3.5 text-subtle" />}
                </li>
              );
            })}
          </ol>
        </nav>
      )}
    </>
  );
}
