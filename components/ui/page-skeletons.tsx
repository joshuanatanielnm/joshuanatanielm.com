import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/utils/ui";

export function PageShellSkeleton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className={cn(
        "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24",
        className
      )}
    >
      <span className="sr-only">Loading page…</span>
      {children}
    </div>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <Skeleton className="h-3 w-16 rounded-full" />
        <Skeleton className="h-11 w-full max-w-md" />
        <Skeleton className="h-4 w-full max-w-2xl" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>
    </div>
  );
}

export function ProseSkeleton({ lines = 8 }: { lines?: number }) {
  return (
    <div className="mt-12 flex flex-col gap-3 lg:mt-16">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          className={cn(
            "h-4 w-full",
            index === lines - 1 && "w-4/5",
            index % 4 === 3 && "w-11/12"
          )}
        />
      ))}
    </div>
  );
}

export function CoverSkeleton() {
  return (
    <div className="mt-12 overflow-hidden rounded-lg bg-foreground/[0.03] p-1.5">
      <Skeleton className="aspect-[21/9] w-full rounded-[calc(0.5rem-1px)]" />
    </div>
  );
}

export function MediaCardSkeleton({ featured = false }: { featured?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[3px] bg-card shadow-sheet">
      <Skeleton className="aspect-[16/10] w-full rounded-none" />
      <div className="space-y-3 p-5 sm:p-6">
        <Skeleton className={cn("h-5", featured ? "w-1/2" : "w-2/3")} />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
      <div className="space-y-2 border-t border-border/70 px-5 py-4 sm:px-6">
        <Skeleton className="h-3 w-4/5" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}

export function MediaCardGridSkeleton({
  count = 6,
  columns = "grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6",
}: {
  count?: number;
  columns?: string;
}) {
  return (
    <div className={cn("mt-14 grid", columns)}>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={cn(
            index === 0 && "lg:col-span-7 lg:row-span-2",
            index > 0 && index <= 2 && "lg:col-span-5 lg:col-start-8",
            index > 2 && "lg:col-span-6"
          )}
        >
          <MediaCardSkeleton featured={index === 0} />
        </div>
      ))}
    </div>
  );
}

export function ShelfCardGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[3px] bg-card shadow-sheet"
        >
          <div className="flex items-end gap-4 bg-background px-4 pt-5">
            <Skeleton className="aspect-[2/3] w-24 rounded-[2px]" />
            <div className="flex-1 space-y-3 pb-3">
              <Skeleton className="h-3 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <div className="space-y-2 p-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function GallerySkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="break-inside-avoid rounded-[3px] bg-card p-2 pb-0 shadow-sheet"
        >
          <Skeleton
            className={cn(
              "w-full rounded-[1px]",
              index % 3 === 0 ? "aspect-[4/3]" : index % 3 === 1 ? "aspect-square" : "aspect-[3/4]"
            )}
          />
          <div className="space-y-2 px-1 py-2.5">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function LifeGallerySkeleton({ count = 5 }: { count?: number }) {
  return (
    <section className="mt-20 border-t border-border pt-16 sm:mt-24 sm:pt-20">
      <div className="flex flex-col gap-4">
        <Skeleton className="h-3 w-12 rounded-full" />
        <Skeleton className="h-10 w-full max-w-sm" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {Array.from({ length: count }).map((_, index) => (
          <Skeleton
            key={index}
            className={cn(
              "w-full",
              index === 0 && "sm:col-span-2 aspect-[16/10]",
              index === 1 && "aspect-[3/4]",
              index > 1 && (index % 2 === 0 ? "aspect-[4/3]" : "aspect-square")
            )}
          />
        ))}
      </div>
    </section>
  );
}

export function GearListSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <Skeleton key={index} className="h-28 w-full" />
      ))}
    </div>
  );
}

export function TracksListSkeleton() {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {Array.from({ length: 8 }).map((_, index) => (
        <Skeleton key={index} className="h-16 w-full" />
      ))}
    </div>
  );
}

export function HomeSectionSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Skeleton className="h-3 w-10 rounded-full" />
          <Skeleton className="mt-3 h-10 w-full max-w-[12rem]" />
        </div>
        <div className="space-y-3 lg:col-span-8">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    </div>
  );
}

export function NavigationContentSkeleton() {
  return (
    <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <Skeleton
          key={index}
          className="h-44 w-full rounded-lg sm:h-48"
        />
      ))}
    </div>
  );
}

/** Generic inner page: header, then a two-column block of content. */
export function NavigationPageSkeleton() {
  return (
    <PageShellSkeleton>
      <PageHeaderSkeleton />
      <NavigationContentSkeleton />
    </PageShellSkeleton>
  );
}

/** Search box, filter chips, result count and the two-column card grid. */
export function ProjectsBrowserSkeleton() {
  return (
    <div className="mt-12">
      <Skeleton className="h-10 w-full rounded-md" />
      <div className="mt-4 flex flex-wrap gap-2">
        {[3.5, 5, 10, 5, 3.5, 8.5, 5.5, 5.5].map((width, index) => (
          <Skeleton
            key={index}
            className="h-[30px] rounded-full"
            style={{ width: `${width}rem` }}
          />
        ))}
      </div>
      <Skeleton className="mt-6 h-4 w-24" />
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <MediaCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export function ProjectsPageSkeleton() {
  return (
    <PageShellSkeleton>
      <PageHeaderSkeleton />
      <ProjectsBrowserSkeleton />
    </PageShellSkeleton>
  );
}

export function DefaultPageSkeleton() {
  return (
    <PageShellSkeleton>
      <PageHeaderSkeleton />
      <MediaCardGridSkeleton count={4} columns="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2" />
    </PageShellSkeleton>
  );
}

export function AboutPageSkeleton() {
  return (
    <PageShellSkeleton>
      <PageHeaderSkeleton />
      <CoverSkeleton />
      <ProseSkeleton />
      <LifeGallerySkeleton />
    </PageShellSkeleton>
  );
}

function HomeRowsSkeleton({ rows }: { rows: number }) {
  return (
    <div className="border-t border-border py-12">
      <Skeleton className="h-3.5 w-28" />
      <div className="mt-7 space-y-4">
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="flex items-center justify-between gap-6">
            <Skeleton className="h-5 w-full max-w-xs" />
            <Skeleton className="hidden h-4 w-32 sm:block" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** The home page: one narrow column with the intro and its row sections. */
export function HomePageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="mx-auto w-full max-w-[760px] px-5 sm:px-6"
    >
      <span className="sr-only">Loading page…</span>
      <div className="pb-14 pt-8 sm:pt-14 lg:pt-24">
        <Skeleton className="mb-6 h-7 w-56 rounded-full" />
        <Skeleton className="h-10 w-full max-w-xs" />
        <Skeleton className="mt-3 h-6 w-full max-w-lg" />
        <div className="mt-9 space-y-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton
              key={index}
              className={cn("h-4 w-full", index % 3 === 2 && "w-2/3")}
            />
          ))}
        </div>
        <Skeleton className="mt-9 h-5 w-full max-w-sm" />
      </div>
      <HomeRowsSkeleton rows={7} />
      <HomeRowsSkeleton rows={4} />
    </div>
  );
}
