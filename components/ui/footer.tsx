"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/ui";
import { socialLinks } from "@/app/(default)/links";
import { NavLink } from "@/components/navigation/nav-link";

export const Footer = () => {
  // The home page is a single narrow column; the footer lines up with it.
  const narrow = usePathname() === "/";
  return (
    <footer className="border-t border-border print:hidden">
      <div
        className={cn(
          "mx-auto flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between",
          narrow ? "max-w-[760px] px-5 sm:px-6" : "max-w-6xl px-4 sm:px-6"
        )}
      >
        <div className="flex flex-col gap-2">
          <p className="font-medium text-sm text-muted-foreground">
            Joshua Manuputty
          </p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Software engineer · end-to-end web products.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {socialLinks.map((link) =>
            link.internal ? (
              <NavLink
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="text-sm text-muted-foreground transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-foreground"
              >
                {link.label}
              </NavLink>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                aria-label={link.label}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-foreground"
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      </div>
    </footer>
  );
};
