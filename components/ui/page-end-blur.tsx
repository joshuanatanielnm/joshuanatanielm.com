"use client";

import { useEffect, useState } from "react";
import { cn } from "@/utils/ui";

/**
 * Progressive blur along the bottom edge of the viewport: content softens as
 * it scrolls out of view instead of being cut off by the window edge.
 *
 * Five stacked backdrop blurs, each masked to its own band, so the blur
 * ramps up from nothing to strong over the strip's height. It fades away at
 * the end of the page so the footer stays readable.
 */
const LAYERS = [
  { blur: 1, mask: "transparent 0%, black 20%, black 40%, transparent 60%" },
  { blur: 2, mask: "transparent 20%, black 40%, black 60%, transparent 80%" },
  { blur: 4, mask: "transparent 40%, black 60%, black 80%, transparent 100%" },
  { blur: 8, mask: "transparent 60%, black 80%, black 100%" },
  { blur: 16, mask: "transparent 80%, black 100%" },
];

export function PageEndBlur() {
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const remaining =
        document.documentElement.scrollHeight -
        window.innerHeight -
        window.scrollY;
      setAtEnd(remaining < 48);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-30 h-24 bg-gradient-to-b from-transparent to-background/45 transition-opacity duration-300 print:hidden lg:left-52",
        atEnd ? "opacity-0" : "opacity-100"
      )}
    >
      {LAYERS.map(({ blur, mask }) => {
        const maskImage = `linear-gradient(to bottom, ${mask})`;
        return (
          <div
            key={blur}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage,
              WebkitMaskImage: maskImage,
            }}
          />
        );
      })}
    </div>
  );
}
