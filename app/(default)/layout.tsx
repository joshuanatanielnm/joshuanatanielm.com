import { ReactNode } from "react";
import { NavigationProvider } from "@/components/navigation/navigation-provider";
import { NavigationShell } from "@/components/navigation/navigation-shell";
import { PrefetchRoutes } from "@/components/navigation/prefetch-routes";
import { ScrollTriggerRefresh } from "@/components/motion/scroll-trigger-refresh";
import { SiteRail } from "@/components/ui/site-rail";
import { Footer } from "@/components/ui/footer";
import { PageEndBlur } from "@/components/ui/page-end-blur";
import { SiteEffects } from "@/components/ui/site-effects";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <NavigationProvider>
      <PrefetchRoutes />
      <ScrollTriggerRefresh />
      <div className="relative flex min-h-[100dvh] flex-col">
        <SiteRail />
        <PageEndBlur />
        <SiteEffects />
        <div className="relative z-[2] flex min-h-[100dvh] flex-1 flex-col lg:pl-52">
          <NavigationShell>{children}</NavigationShell>
          <Footer />
        </div>
      </div>
    </NavigationProvider>
  );
}
