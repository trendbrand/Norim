import { SkeletonCard } from "@/components/ui";

export default function AutomationsLoading() {
  return (
    <div className="space-y-6">
      <div className="skeleton-shimmer h-8 w-48 rounded-md" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SkeletonCard lines={3} />
        <SkeletonCard lines={3} />
        <SkeletonCard lines={3} />
      </div>
    </div>
  );
}
