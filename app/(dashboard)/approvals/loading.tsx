import { TableSkeleton } from "@/components/ui/Skeletons";

export default function ApprovalsLoading() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="h-8 w-52 bg-surface-container-high rounded-xl animate-pulse" />
        <div className="h-4 w-80 bg-surface-container-high rounded-xl animate-pulse" />
      </div>
      <div className="h-16 bg-surface-container-lowest rounded-2xl border border-outline-variant/10 animate-pulse" />
      <TableSkeleton rows={5} />
    </div>
  );
}
