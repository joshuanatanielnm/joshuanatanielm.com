"use client";

import type { AnimationEvent, ReactNode } from "react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useNavigation } from "@/components/navigation/navigation-provider";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { normalizePath } from "@/lib/normalize-path";
import { cn } from "@/utils/ui";

/**
 * Wraps the page content and runs the page-to-page transition:
 *
 *   click        the current page starts fading out at once
 *   route ready  the new page is mounted hidden, scrolled to the top
 *   then         the new page fades in
 *
 * The fade-out starts on the click itself, so a navigation always responds
 * immediately, however long the next page takes to arrive. No skeletons.
 */
export function NavigationShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { phase, targetPath, completeTransition } = useNavigation();

  const routeReady =
    Boolean(targetPath) &&
    normalizePath(pathname) === normalizePath(targetPath ?? "");

  // Safety net: finish even if the fade-in's end event is missed.
  useEffect(() => {
    if (phase !== "exiting") return;
    const timer = window.setTimeout(completeTransition, 500);
    return () => window.clearTimeout(timer);
  }, [phase, completeTransition]);

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (phase !== "exiting" || event.animationName !== "page-enter") return;
    completeTransition();
  };

  return (
    <main
      id="main-content"
      className="relative flex-1 overflow-x-clip pt-20 lg:pt-0"
      aria-busy={phase === "loading"}
    >
      <div
        key={pathname}
        onAnimationEnd={handleAnimationEnd}
        className={cn(
          !reduceMotion &&
            phase === "loading" &&
            (routeReady ? "nav-content-pre-enter" : "nav-content-leaving"),
          !reduceMotion && phase === "exiting" && "nav-content-entering"
        )}
      >
        {children}
      </div>
    </main>
  );
}
