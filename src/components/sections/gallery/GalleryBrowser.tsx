"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { galleryCategories, galleryItems, type GalleryCategory } from "@/data/gallery";
import { cn } from "@/lib/utils";

type Filter = "All" | GalleryCategory;

/**
 * Filterable photo grid with a lightweight, accessible lightbox
 * (keyboard: ← → to navigate, Esc to close; focus returns to the photo).
 */
export function GalleryBrowser() {
  const [filter, setFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visible = filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter);
  // Only show categories that actually have photos.
  const filters: Filter[] = ["All", ...galleryCategories.filter((category) => galleryItems.some((item) => item.category === category))];

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (direction: 1 | -1) =>
      setOpenIndex((index) => (index === null ? index : (index + direction + visible.length) % visible.length)),
    [visible.length],
  );

  // Open / close the native <dialog> (gives focus trapping + Esc for free).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex !== null && !dialog.open) dialog.showModal();
    if (openIndex === null && dialog.open) {
      dialog.close();
      lastTriggerRef.current?.focus();
    }
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openIndex, step]);

  const current = openIndex !== null ? visible[openIndex] : null;

  return (
    <>
      {/* Category filter */}
      <div role="group" aria-label="Filter photos by category" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => {
              setFilter(item);
              setOpenIndex(null);
            }}
            className={cn(
              "min-h-11 shrink-0 rounded-button px-5 text-xs font-ui transition-colors duration-300",
              filter === item ? "bg-primary text-on-dark" : "bg-surface text-heading hover:text-primary",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Photo grid */}
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-10 lg:gap-3.5">
        {visible.map((item, index) => {
          const wide = item.width > item.height * 1.3;
          return (
            <li key={item.id} className={cn(wide && "col-span-2 sm:col-span-1 lg:col-span-1")}>
              <button
                type="button"
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setOpenIndex(index);
                }}
                aria-label={`Open photo: ${item.caption}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-card bg-accent"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-x-2 bottom-2 translate-y-2 rounded-md bg-surface/90 px-3 py-2 text-left text-xs font-ui text-heading opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {item.caption}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(event) => event.target === dialogRef.current && close()}
        aria-label={current ? current.caption : "Photo viewer"}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-secondary/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <figure className="relative flex w-[min(92vw,68rem)] flex-col items-center">
            <div className="relative h-[min(72vh,44rem)] w-full overflow-hidden rounded-image">
              <Image src={current.src} alt={current.alt} fill sizes="92vw" className="object-contain" />
            </div>
            <figcaption className="mt-4 text-center text-small text-on-dark">
              {current.caption}
              <span className="ml-2 text-on-dark/70">
                {(openIndex ?? 0) + 1} / {visible.length}
              </span>
            </figcaption>

            <div className="mt-4 flex gap-2">
              <LightboxButton label="Previous photo" onClick={() => step(-1)}>
                <ArrowLeft aria-hidden className="size-5" />
              </LightboxButton>
              <LightboxButton label="Close" onClick={close}>
                <X aria-hidden className="size-5" />
              </LightboxButton>
              <LightboxButton label="Next photo" onClick={() => step(1)}>
                <ArrowRight aria-hidden className="size-5" />
              </LightboxButton>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}

function LightboxButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex size-12 items-center justify-center rounded-full bg-surface text-heading transition-colors hover:bg-primary hover:text-on-dark"
    >
      {children}
    </button>
  );
}
