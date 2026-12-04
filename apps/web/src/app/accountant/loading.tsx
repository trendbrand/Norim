import { SkeletonCard } from "@/components/ui";

export default function AccountantLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="skeleton-shimmer h-8 w-52 rounded-md" />
        <div className="skeleton-shimmer h-10 w-40 rounded-xl" />
      </div>
      <SkeletonCard lines={4} />
    </div>
  );
}
