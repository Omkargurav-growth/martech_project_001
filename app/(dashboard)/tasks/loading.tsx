import { CardGridSkeleton } from "@/components/ui/Skeletons";

export default function TasksLoading() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-surface-container-high rounded-xl animate-pulse" />
          <div className="h-4 w-64 bg-surface-container-high rounded-xl animate-pulse" />
        </div>
        <div className="h-11 w-40 bg-surface-container-high rounded-xl animate-pulse" />
      </div>
      <div className="h-16 bg-surface-container-lowest rounded-2xl border border-outline-variant/10 animate-pulse" />
      <CardGridSkeleton count={6} />
    </div>
  );
}
