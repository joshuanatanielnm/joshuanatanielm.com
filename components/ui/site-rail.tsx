"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "@phosphor-icons/react/dist/ssr";
import { navGroups } from "@/app/(default)/links";
import { normalizePath } from "@/lib/normalize-path";
import { NavLink } from "@/components/navigation/nav-link";
import { useNavigation } from "@/components/navigation/navigation-provider";
import { cn } from "@/utils/ui";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

function getFocusable(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);
}

const mobileLinks = navGroups.flatMap((group) => group.links);

/** Two-way Light / Dark switch at the foot of the sidebar. */
function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const options = [
    { value: "light", label: "Light", Icon: Sun },
    { value: "dark", label: "Dark", Icon: Moon },
  ] as const;

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="grid grid-cols-2 gap-0.5 rounded-md border border-border p-0.5"
    >
      {options.map(({ value, label, Icon }) => {
        const checked = mounted && resolvedTheme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => setTheme(value)}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-[5px] py-1.5 text-xs font-medium transition-colors duration-150",
              focusRing,
              checked
                ? "bg-accent text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function SiteRail() {
  const pathname = usePathname();
  const { isPending, targetPath } = useNavigation();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const islandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";

    const focusFirst = () => {
      const root = overlayRef.current;
      if (!root) return;
      const items = getFocusable(root);
      items[0]?.focus();
    };
    const frame = window.requestAnimationFrame(focusFirst);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const scopes = [islandRef.current, overlayRef.current].filter(
        Boolean
      ) as HTMLElement[];
      const focusable = scopes.flatMap(getFocusable);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !focusable.includes(active)) {
          event.preventDefault();
          last.focus();
        }
        return;
      }

      if (!active || active === last || !focusable.includes(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      menuButton?.focus();
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-52 flex-col border-r border-border bg-rail print:hidden lg:flex">
        <div className="mx-3 border-b border-border px-2 pb-6 pt-7">
          <NavLink
            href="/"
            aria-label="Home"
            className={cn("group flex flex-col gap-4 rounded-md", focusRing)}
          >
            <Logo className="h-10 w-10 text-foreground" />
            <span className="max-w-[7rem] text-sm font-medium leading-snug tracking-tight text-foreground">
              Joshua
              <br />
              Manuputty
            </span>
          </NavLink>
        </div>

        <nav
          aria-label="Primary"
          className="flex-1 overflow-y-auto px-3 pb-4 pt-2"
        >
          {navGroups.map((group) => (
            <div key={group.label} className="mt-5">
              <p className="px-2 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                {group.label}
              </p>
              <ul className="mt-1.5 flex flex-col gap-0.5">
                {group.links.map((link) => {
                  const active =
                    isActive(pathname, link.href) ||
                    (isPending && targetPath === normalizePath(link.href));

                  return (
                    <li key={link.href}>
                      <NavLink
                        href={link.href}
                        className={cn(
                          "relative flex items-center rounded-md py-1.5 pl-3 pr-2 text-sm transition-colors duration-150",
                          focusRing,
                          active
                            ? "bg-brand-muted font-medium text-foreground before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-full before:bg-brand"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                        )}
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <ThemeSwitch />
        </div>
      </aside>

      {/* Mobile floating island */}
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-[max(1rem,env(safe-area-inset-top))] print:hidden lg:hidden">
        <div
          ref={islandRef}
          className="mx-auto flex w-full max-w-lg items-center justify-between rounded-lg border border-border bg-background/90 px-2 py-2 backdrop-blur-xl"
        >
          <NavLink
            href="/"
            aria-label="Home"
            className={cn("group rounded-md", focusRing)}
            onClick={() => setOpen(false)}
          >
            <Logo className="h-10 w-10 text-foreground" />
          </NavLink>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "relative grid h-10 w-10 place-items-center rounded-md text-foreground transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95",
                focusRing
              )}
            >
              <span
                className={cn(
                  "absolute h-[1.5px] w-4 bg-current transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
                  open ? "translate-y-0 rotate-45" : "-translate-y-[3px]"
                )}
              />
              <span
                className={cn(
                  "absolute h-[1.5px] w-4 bg-current transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
                  open ? "translate-y-0 -rotate-45" : "translate-y-[3px]"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          ref={overlayRef}
          id={menuId}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed inset-0 z-30 overscroll-contain bg-background/90 backdrop-blur-3xl transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="flex h-full flex-col justify-end px-6 pb-[max(4rem,env(safe-area-inset-bottom))] pt-28"
          >
            <ul className="flex flex-col gap-1">
              {mobileLinks.map((link, index) => (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-baseline gap-4 rounded-xl py-3 text-3xl font-medium tracking-tight transition-[opacity,transform,color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] animate-fade-up",
                      focusRing,
                      isActive(pathname, link.href) ||
                      (isPending && targetPath === normalizePath(link.href))
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                    style={{ animationDelay: `${100 + index * 50}ms` }}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </>
  );
}
