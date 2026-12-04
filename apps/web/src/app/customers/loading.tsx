import { SkeletonCard } from "@/components/ui";

export default function CustomersLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="skeleton-shimmer h-8 w-40 rounded-md" />
        <div className="skeleton-shimmer h-10 w-36 rounded-xl" />
      </div>
      <div className="skeleton-shimmer h-10 w-full rounded-xl" />
      <SkeletonCard lines={6} />
    </div>
  );
}
