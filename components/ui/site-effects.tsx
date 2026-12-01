"use client";

import { useEffect, useState } from "react";
import {
  Cloud,
  Drop,
  Fire,
  Prohibit,
  Snowflake,
  Waves,
} from "@phosphor-icons/react/dist/ssr";
import { SiteBlaze } from "@/components/ui/site-blaze";
import { SiteClouds } from "@/components/ui/site-clouds";
import { SiteFrost } from "@/components/ui/site-frost";
import { SiteRain } from "@/components/ui/site-rain";
import { SiteRipple } from "@/components/ui/site-ripple";
import { cn } from "@/utils/ui";

type Effect = "rain" | "blaze" | "clouds" | "frost" | "ripple" | "off";

const STORAGE_KEY = "site-effect";

const OPTIONS = [
  { value: "rain", label: "Rain", Icon: Drop },
  { value: "blaze", label: "Blaze", Icon: Fire },
  { value: "clouds", label: "Clouds", Icon: Cloud },
  { value: "frost", label: "Frost", Icon: Snowflake },
  { value: "ripple", label: "Ripple", Icon: Waves },
  { value: "off", label: "No animation", Icon: Prohibit },
] as const;

function isEffect(value: unknown): value is Effect {
  return OPTIONS.some((option) => option.value === value);
}

/**
 * The page-wide background animation and the floating switch that picks it:
 * rain, blaze, clouds, frost, ripple, or nothing. The choice is remembered per browser.
 */
export function SiteEffects() {
  const [effect, setEffect] = useState<Effect>("rain");

  // Restore the saved choice after mount, so server and client markup match.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isEffect(saved)) setEffect(saved);
    } catch {
      /* storage unavailable: keep the default */
    }
  }, []);

  const choose = (next: Effect) => {
    setEffect(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable: the choice lasts for this visit */
    }
  };

  return (
    <>
      {effect === "rain" ? <SiteRain /> : null}
      {effect === "blaze" ? <SiteBlaze /> : null}
      {effect === "clouds" ? <SiteClouds /> : null}
      {effect === "frost" ? <SiteFrost /> : null}
      {effect === "ripple" ? <SiteRipple /> : null}

      <div
        role="radiogroup"
        aria-label="Background animation"
        className="fixed bottom-4 right-3 z-40 flex gap-0.5 rounded-full border border-border bg-background/85 p-1 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.5)] backdrop-blur-md print:hidden lg:bottom-auto lg:right-4 lg:top-1/2 lg:-translate-y-1/2 lg:flex-col"
      >
        {OPTIONS.map(({ value, label, Icon }) => {
          const checked = effect === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={label}
              title={label}
              onClick={() => choose(value)}
              className={cn(
                "grid h-8 w-8 place-items-center rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                checked
                  ? "bg-brand-muted text-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" weight={checked ? "fill" : "regular"} />
            </button>
          );
        })}
      </div>
    </>
  );
}
