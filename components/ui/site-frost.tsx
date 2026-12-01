"use client";

import { useEffect, useRef } from "react";
import { Frost } from "@/components/canvasui/Frost";

/**
 * A frosted pane over every page: ice grows in from the edges, the cursor
 * melts a hole through it, and it slowly freezes back over. Pinned to the
 * viewport while the page scrolls behind it.
 *
 * It is an overlay, so it ignores pointer events and everything underneath
 * stays clickable. Frost listens for the cursor on its own wrapper, which
 * therefore never hears it; pointer events on the window are forwarded so
 * the cursor can still melt the ice.
 */
export function SiteFrost() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = ref.current?.querySelector(".site-frost");
    if (!target) return;

    const forward = (event: PointerEvent) => {
      target.dispatchEvent(
        new PointerEvent(event.type, {
          clientX: event.clientX,
          clientY: event.clientY,
          pointerType: event.pointerType,
        })
      );
    };
    const leave = () => target.dispatchEvent(new PointerEvent("pointerleave"));

    window.addEventListener("pointermove", forward, { passive: true });
    window.addEventListener("pointerdown", forward, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", forward);
      window.removeEventListener("pointerdown", forward);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="print:hidden">
      <Frost
        // Starts to the right of the sidebar on large screens.
        className="site-frost pointer-events-none left-0 z-[3] lg:left-52"
        // `position` must come through `style`: the component sets
        // `position: relative` inline and spreads `style` after it.
        style={{ position: "fixed", top: 0, right: 0, bottom: 0 }}
        // Draw the ice in every browser (see the option's docs).
        overlay
        // A thin layer, so the page stays readable through it.
        opacity={0.28}
        frost={0.05}
        strength={0.6}
        meltRadius={0.22}
      >
        {null}
      </Frost>
    </div>
  );
}
