"use client";

import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      // New key so a preference saved by the old system-following setup
      // does not override the dark default.
      storageKey="theme-v3"
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
