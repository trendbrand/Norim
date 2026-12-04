import { SkeletonCard } from "@/components/ui";

export default function PaymentsLoading() {
  return (
    <div className="space-y-6">
      <div className="skeleton-shimmer h-8 w-40 rounded-md" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SkeletonCard lines={2} />
        <SkeletonCard lines={2} />
        <SkeletonCard lines={2} />
      </div>
      <SkeletonCard lines={6} />
    </div>
  );
}
