import { SkeletonCard } from "@/components/ui";

export default function SettingsLoading() {
  return (
    <div className="space-y-6">
      <div className="skeleton-shimmer h-8 w-40 rounded-md" />
      <SkeletonCard lines={4} />
      <SkeletonCard lines={4} />
      <SkeletonCard lines={3} />
    </div>
  );
}
