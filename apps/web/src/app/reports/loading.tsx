import { SkeletonCard } from "@/components/ui";

export default function ReportsLoading() {
  return (
    <div className="space-y-6">
      <div className="skeleton-shimmer h-8 w-40 rounded-md" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SkeletonCard lines={2} />
        <SkeletonCard lines={2} />
        <SkeletonCard lines={2} />
        <SkeletonCard lines={2} />
      </div>
      <SkeletonCard lines={8} />
    </div>
  );
}
