"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/utils/ui";

export type StripPhoto = {
  slug: string;
  title: string;
  src: string;
  location?: string;
  year?: string;
};

// Each print is set down slightly askew, like a handful dropped on a desk.
const ROTATE = [-5, 3, -2, 4, -3, 2];
const DROP = [4, -2, 6, 0, -4, 2];

/**
 * A row of overlapping prints. Pointing at one (or tapping, or tabbing to it)
 * straightens it, lifts it above the others and nudges its neighbours aside;
 * its caption appears underneath.
 */
export function PhotoStrip({ photos }: { photos: StripPhoto[] }) {
  const [active, setActive] = useState<number | null>(null);
  const shown = active === null ? null : photos[active];

  return (
    <div>
      <ul
        className="flex items-center px-1 py-5"
        onMouseLeave={() => setActive(null)}
      >
        {photos.map((photo, i) => {
          const isActive = i === active;
          const push = active === null ? 0 : i < active ? -10 : i > active ? 10 : 0;
          const transform = isActive
            ? "translateY(-10px) rotate(0deg) scale(1.14)"
            : `translate(${push}px, ${DROP[i % DROP.length]}px) rotate(${
                ROTATE[i % ROTATE.length]
              }deg)`;

          return (
            <li
              key={photo.slug}
              style={{ transform, zIndex: isActive ? 20 : i }}
              className="relative -ml-[3%] min-w-0 flex-1 transition-transform duration-300 ease-out first:ml-0 motion-reduce:transition-none"
            >
              <button
                type="button"
                aria-label={photo.title}
                aria-pressed={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={cn(
                  "relative block aspect-[4/5] w-full overflow-hidden rounded-md border bg-muted shadow-[0_10px_24px_-14px_rgb(0_0_0/0.7)] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive ? "border-foreground/40" : "border-foreground/10"
                )}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 150px, 25vw"
                  className="object-cover"
                />
              </button>
            </li>
          );
        })}
      </ul>

      <p aria-live="polite" className="mt-2 min-h-6 text-sm text-muted-foreground">
        {shown ? (
          <>
            <span className="font-medium text-foreground">{shown.title}</span>
            {[shown.location, shown.year].filter(Boolean).length > 0
              ? ` · ${[shown.location, shown.year].filter(Boolean).join(", ")}`
              : null}
          </>
        ) : (
          "Hover or tap a photo."
        )}
      </p>
    </div>
  );
}
