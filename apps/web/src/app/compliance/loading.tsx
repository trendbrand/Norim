import { SkeletonCard } from "@/components/ui";

export default function ComplianceLoading() {
  return (
    <div className="space-y-6">
      <div className="skeleton-shimmer h-8 w-56 rounded-md" />
      <SkeletonCard lines={3} />
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton-shimmer h-9 w-24 rounded-xl" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><SkeletonCard lines={8} /></div>
        <SkeletonCard lines={6} />
      </div>
    </div>
  );
}
