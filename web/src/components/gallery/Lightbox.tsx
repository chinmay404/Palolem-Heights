"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Reveal } from "@/components/motion/Reveal";

export type GalleryImage = {
  src: string;
  alt: string;
  /** optional caption shown under the enlarged image */
  caption?: string;
};

type Props = {
  images: GalleryImage[];
  /** "masonry" for a mixed gallery page, "row" for a room's strip */
  layout?: "masonry" | "grid";
  className?: string;
};

// A grid of frames; tapping one opens a centred lightbox with arrow keys and
// swipe-free prev/next. Radix handles focus, escape and scroll lock. Motion
// is the modal recipe (scale .96 + opacity, 250ms ease-out) via CSS classes
// in globals.css — no motion library needed here.
export function Lightbox({ images, layout = "grid", className = "" }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  const go = useCallback(
    (delta: number) => {
      setIndex((i) =>
        i === null ? i : (i + delta + images.length) % images.length,
      );
    },
    [images.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const current = index !== null ? images[index] : null;

  return (
    <>
      <div
        className={
          layout === "masonry"
            ? `columns-1 gap-4 sm:columns-2 lg:columns-3 ${className}`
            : `grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 ${className}`
        }
      >
        {images.map((img, i) => (
          <Reveal
            key={img.src}
            clip
            delay={(i % 3) * 0.06}
            className={layout === "masonry" ? "mb-4 break-inside-avoid" : ""}
          >
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="img-frame group relative block w-full overflow-hidden rounded-[2px] bg-surface text-left"
              aria-label={`Enlarge: ${img.alt}`}
            >
              {layout === "masonry" ? (
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={1200}
                  height={800}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="img-zoom photo-grade h-auto w-full"
                />
              ) : (
                <span className="relative block aspect-[4/3]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="img-zoom photo-grade object-cover"
                  />
                </span>
              )}
            </button>
          </Reveal>
        ))}
      </div>

      <DialogPrimitive.Root
        open={open}
        onOpenChange={(o) => !o && setIndex(null)}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="veil fixed inset-0 z-(--z-veil) bg-night/92" />
          <DialogPrimitive.Content
            className="modal fixed left-1/2 top-1/2 z-(--z-modal) w-[min(96vw,1200px)] -translate-x-1/2 -translate-y-1/2 outline-none"
            aria-describedby={undefined}
          >
            <DialogPrimitive.Title className="sr-only">
              {current?.alt ?? "Photograph"}
            </DialogPrimitive.Title>
            {current && (
              <figure>
                <div className="relative h-[min(78vh,800px)] w-full">
                  <Image
                    key={current.src}
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="96vw"
                    className="object-contain"
                    priority
                  />
                </div>
                <figcaption className="mt-4 flex items-center justify-between gap-4 text-ink-night">
                  <span className="label-caps text-ink-night/75">
                    {index! + 1} / {images.length}
                    {current.caption ? ` · ${current.caption}` : ""}
                  </span>
                  <span className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      className="flex h-11 w-11 items-center justify-center border border-hairline-night transition-colors duration-300 hover:border-ink-night"
                      aria-label="Previous photograph"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      className="flex h-11 w-11 items-center justify-center border border-hairline-night transition-colors duration-300 hover:border-ink-night"
                      aria-label="Next photograph"
                    >
                      →
                    </button>
                    <DialogPrimitive.Close
                      className="label-caps ml-2 flex h-11 items-center border border-hairline-night px-4 transition-colors duration-300 hover:border-ink-night"
                      aria-label="Close"
                    >
                      Close
                    </DialogPrimitive.Close>
                  </span>
                </figcaption>
              </figure>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}
