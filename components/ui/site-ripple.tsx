"use client";

import { useEffect, useRef } from "react";
import { Ripple } from "@/components/canvasui/Ripple";

/**
 * Still water over every page: rings spread from wherever you click, the
 * cursor leaves a faint wake as it moves, and now and then a ripple starts
 * on its own. Pinned to the viewport while the page scrolls behind it.
 *
 * It is an overlay, so it ignores pointer events and everything underneath
 * stays clickable. Ripple listens for the pointer on its (empty) content
 * element, so pointer events on the window are forwarded to that element.
 */
export function SiteRipple() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The content element: the wrapper's only direct <div> child.
    const target = ref.current?.querySelector(".site-ripple > div");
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

    window.addEventListener("pointermove", forward, { passive: true });
    window.addEventListener("pointerdown", forward, { passive: true });
    return () => {
      window.removeEventListener("pointermove", forward);
      window.removeEventListener("pointerdown", forward);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="print:hidden">
      <Ripple
        // Starts to the right of the sidebar on large screens.
        className="site-ripple pointer-events-none left-0 z-[3] lg:left-52"
        // `position` must come through `style`: the component sets
        // `position: relative` inline and spreads `style` after it.
        style={{ position: "fixed", top: 0, right: 0, bottom: 0 }}
        // Draw the rings in every browser (see the option's docs).
        overlay
        trigger="hover"
        interval={5}
        amplitude={0.6}
        rings={3}
        shine={0.9}
      >
        {null}
      </Ripple>
    </div>
  );
}
