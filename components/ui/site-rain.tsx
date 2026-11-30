"use client";

import { useEffect, useRef } from "react";
import { Droplets } from "@/components/canvasui/Droplets";

/**
 * Rain on glass over every page: a light, water-blue drizzle pinned to the
 * viewport, so it stays put while the page scrolls behind it.
 *
 * It is an overlay, so it ignores pointer events and everything underneath
 * stays clickable. Droplets listens for the cursor on its own wrapper, which
 * therefore never hears it; pointer movement on the window is forwarded so
 * the cursor can still wipe the glass.
 */
export function SiteRain() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = ref.current?.querySelector(".site-rain");
    if (!target) return;

    const forward = (event: PointerEvent) => {
      target.dispatchEvent(
        new PointerEvent("pointermove", {
          clientX: event.clientX,
          clientY: event.clientY,
        })
      );
    };
    const leave = () => target.dispatchEvent(new PointerEvent("pointerleave"));

    window.addEventListener("pointermove", forward, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", forward);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="print:hidden">
      <Droplets
        // Starts to the right of the sidebar on large screens.
        className="site-rain pointer-events-none left-0 z-[3] lg:left-52"
        // `position` must come through `style`: the component sets
        // `position: relative` inline and spreads `style` after it.
        style={{ position: "fixed", top: 0, right: 0, bottom: 0 }}
        // Draw visible drops in every browser (see the option's docs).
        overlay
        intensity={0.24}
        staticDrops={0.14}
        refraction={0.3}
        scale={0.5}
        tint={[0.2, 0.52, 1]}
        tintStrength={0.9}
      >
        {null}
      </Droplets>
    </div>
  );
}
