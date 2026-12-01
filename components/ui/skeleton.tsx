import type { CSSProperties } from "react";
import { cn } from "@/utils/ui";

export function Skeleton({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden
      style={style}
      className={cn("animate-pulse rounded-[3px] bg-muted", className)}
    />
  );
}
