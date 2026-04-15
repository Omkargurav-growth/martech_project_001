import { TableSkeleton } from "@/components/ui/Skeletons";

export default function UsersLoading() {
  return (
    <div className="max-w-6xl space-y-8">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <div className="h-8 w-40 bg-surface-container-high rounded-xl animate-pulse" />
          <div className="h-4 w-56 bg-surface-container-high rounded-xl animate-pulse" />
        </div>
        <div className="h-11 w-36 bg-surface-container-high rounded-xl animate-pulse" />
      </div>
      <div className="h-14 bg-surface-container-lowest rounded-2xl border border-outline-variant/10 animate-pulse" />
      <TableSkeleton rows={7} />
    </div>
  );
}
