"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { normalizePath } from "@/lib/normalize-path";
import type { NavPhase } from "@/lib/motion";

type NavigationContextValue = {
  phase: NavPhase;
  isPending: boolean;
  targetPath: string | null;
  skipMotion: boolean;
  /** Marks the navigation as started, then runs `navigate` (the router push). */
  startNavigation: (path: string, navigate: () => void) => void;
  completeTransition: () => void;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [targetPath, setTargetPath] = useState<string | null>(null);
  const [phase, setPhase] = useState<NavPhase>("idle");

  const completeTransition = useCallback(() => {
    setPhase("idle");
    setTargetPath(null);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPhase("idle");
      setTargetPath(null);
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (phase !== "loading" || !targetPath) return;
    if (normalizePath(pathname) !== normalizePath(targetPath)) return;

    if (reduceMotion) {
      completeTransition();
      return;
    }

    let done = false;
    let raf2 = 0;

    const reveal = () => {
      if (done) return;
      done = true;
      // The new page is rendered but still hidden: start it at the top,
      // then let it fade in.
      window.scrollTo({ top: 0, behavior: "instant" });
      setPhase("exiting");
    };

    // Two frames, so the hidden state has painted before the fade-in starts.
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(reveal);
    });
    // Frames can be paused (a background tab, say). Never leave the new page
    // hidden waiting for one.
    const timer = window.setTimeout(reveal, 150);

    return () => {
      done = true;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
    };
  }, [pathname, targetPath, phase, reduceMotion, completeTransition]);

  const startNavigation = useCallback(
    (path: string, navigate: () => void) => {
      const next = normalizePath(path);
      if (next === normalizePath(pathname)) return;

      // Flip to "loading" synchronously so the current page starts fading
      // out on this very click, before the router has done anything.
      flushSync(() => {
        setTargetPath(next);
        setPhase("loading");
      });
      navigate();
    },
    [pathname]
  );

  const isPending = phase !== "idle";
  const skipMotion = isPending;

  const value = useMemo(
    () => ({
      phase,
      isPending,
      targetPath,
      skipMotion,
      startNavigation,
      completeTransition,
    }),
    [
      phase,
      isPending,
      targetPath,
      skipMotion,
      startNavigation,
      completeTransition,
    ]
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within NavigationProvider");
  }
  return context;
}
