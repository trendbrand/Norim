import { SkeletonCard } from "@/components/ui";

export default function RecurringLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="skeleton-shimmer h-8 w-56 rounded-md" />
        <div className="skeleton-shimmer h-10 w-36 rounded-xl" />
      </div>
      <SkeletonCard lines={6} />
    </div>
  );
}
