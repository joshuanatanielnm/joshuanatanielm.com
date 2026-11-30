"use client";

import { Clouds } from "@/components/canvasui/Clouds";

/**
 * Drifting mist over every page, pinned to the viewport while the page
 * scrolls behind it. The cursor parts the clouds as it moves and a click
 * sends out a puff. It ignores pointer events, so everything underneath
 * stays clickable (the component listens for the cursor on the window).
 */
export function SiteClouds() {
  return (
    <div aria-hidden className="print:hidden">
      <Clouds
        // Starts to the right of the sidebar on large screens.
        className="pointer-events-none left-0 z-[3] lg:left-52"
        // Positioned by hand rather than with the component's `fixed` prop,
        // which would cover the sidebar and sit above the navigation.
        style={{ position: "fixed", top: 0, right: 0, bottom: 0 }}
        // Over the content, in every browser.
        layer="foreground"
        cover={0.35}
        density={2.5}
        opacity={0.36}
      />
    </div>
  );
}
