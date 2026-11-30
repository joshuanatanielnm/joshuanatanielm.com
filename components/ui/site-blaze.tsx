"use client";

import { Blaze } from "@/components/canvasui/Blaze";

/**
 * Blue fire along the bottom of every page: embers and smoke rising from the
 * bottom edge, pinned to the viewport while the page scrolls behind it. An
 * overlay that ignores pointer events, so everything underneath stays
 * clickable.
 */
export function SiteBlaze() {
  return (
    <div aria-hidden className="print:hidden">
      <Blaze
        // Starts to the right of the sidebar on large screens.
        className="pointer-events-none left-0 z-[3] lg:left-52"
        // `position` must come through `style`: the component sets
        // `position: relative` inline and spreads `style` after it.
        style={{ position: "fixed", top: 0, right: 0, bottom: 0 }}
        // Draw the fire in every browser (see the option's docs).
        overlay
        height={0.97}
        distortion={0.6}
        distortionScale={0.5}
        sparks={0.5}
        sparkDensity={1.5}
        sparkSize={1}
        layers={4}
        smoke={0.5}
        glow={1.5}
        // Blue flame from the theme's accent: a brighter blue for the embers
        // so they stay legible, the ink blue for smoke and glow.
        sparkColor={[0.416, 0.682, 0.973]}
        smokeColor={[0.145, 0.388, 0.922]}
      >
        {null}
      </Blaze>
    </div>
  );
}
