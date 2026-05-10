import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "skeleton-shimmer rounded-[var(--radius-card)] bg-[var(--color-surface)]",
        className
      )}
      aria-hidden="true"
    />
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="glass rounded-[var(--radius-card)] p-4">
      <Skeleton className="aspect-video w-full" />
      <Skeleton className="mt-5 h-5 w-2/3" />
      <Skeleton className="mt-3 h-3 w-full" />
      <Skeleton className="mt-2 h-3 w-5/6" />
    </div>
  );
}

export function CaseStudyHeroSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <Skeleton className="h-10 w-40" />
        <Skeleton className="mt-6 h-16 w-3/4" />
        <Skeleton className="mt-4 h-5 w-1/2" />
      </div>
      <Skeleton className="aspect-video w-full" />
    </div>
  );
}

export function ScreenshotGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={`screenshot-skeleton-${index}`} className="aspect-[9/16] w-full" />
      ))}
    </div>
  );
}

export function StatsRowSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={`stat-skeleton-${index}`} className="h-36 w-full" />
      ))}
    </div>
  );
}

export function TimelineSkeleton() {
  return (
    <div className="space-y-6">
      {Array.from({ length: 3 }, (_, index) => (
        <Skeleton key={`timeline-skeleton-${index}`} className="h-40 w-full" />
      ))}
    </div>
  );
}
