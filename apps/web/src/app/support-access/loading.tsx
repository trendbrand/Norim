import { SkeletonCard } from "@/components/ui";

export default function SupportAccessLoading() {
  return (
    <div className="space-y-6">
      <div className="skeleton-shimmer h-8 w-48 rounded-md" />
      <SkeletonCard lines={3} />
      <SkeletonCard lines={4} />
    </div>
  );
}
