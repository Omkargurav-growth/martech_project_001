import React from "react";
import { cn } from "@/lib/utils";

function Bone({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={cn(
        "bg-surface-container-high rounded-xl animate-pulse",
        className
      )}
      style={style}
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-2">
        <Bone className="h-8 w-56" />
        <Bone className="h-4 w-40" />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 h-32 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <Bone className="h-3 w-24" />
              <Bone className="h-4 w-4 rounded-full" />
            </div>
            <Bone className="h-9 w-20" />
          </div>
        ))}
      </div>

      {/* Task Cards Row */}
      <div className="space-y-4">
        <div className="flex justify-between">
          <Bone className="h-6 w-36" />
          <Bone className="h-4 w-24" />
        </div>
        <div className="flex gap-6 overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="min-w-[320px] bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 space-y-4"
            >
              <div className="flex justify-between">
                <Bone className="h-5 w-20 rounded-full" />
                <Bone className="h-4 w-4" />
              </div>
              <Bone className="h-5 w-3/4" />
              <Bone className="h-4 w-full" />
              <Bone className="h-3 w-2/3" />
              <div className="flex justify-between pt-4 border-t border-outline-variant/10">
                <Bone className="h-5 w-24" />
                <Bone className="h-8 w-8 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/10 overflow-hidden shadow-sm">
      {/* Table header */}
      <div className="bg-surface-container-low px-8 py-5 flex gap-8 border-b border-outline-variant/10">
        {[40, 20, 20, 12].map((w, i) => (
          <Bone key={i} className={`h-3 w-${w} flex-shrink-0`} style={{ width: `${w}%` }} />
        ))}
      </div>
      {/* Rows */}
      <div className="divide-y divide-outline-variant/10">
        {[...Array(rows)].map((_, i) => (
          <div key={i} className="px-8 py-5 flex items-center gap-8">
            <div className="flex items-center gap-4 flex-1">
              <Bone className="h-10 w-10 rounded-full flex-shrink-0" />
              <div className="space-y-1.5 flex-1">
                <Bone className="h-4 w-36" />
                <Bone className="h-3 w-24" />
              </div>
            </div>
            <Bone className="h-4 w-20" />
            <Bone className="h-4 w-28" />
            <Bone className="h-5 w-16 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 space-y-4"
        >
          <div className="flex justify-between items-start">
            <Bone className="h-5 w-20 rounded-full" />
            <Bone className="h-4 w-4" />
          </div>
          <Bone className="h-5 w-3/4" />
          <Bone className="h-4 w-full" />
          <Bone className="h-3 w-2/3" />
          <div className="pt-4 border-t border-outline-variant/10 flex justify-between">
            <Bone className="h-3 w-20" />
            <Bone className="h-8 w-24 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ReportsSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <Bone className="h-8 w-48" />
          <Bone className="h-4 w-64" />
        </div>
        <div className="flex gap-3">
          <Bone className="h-10 w-32 rounded-xl" />
          <Bone className="h-10 w-32 rounded-xl" />
        </div>
      </div>
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/10 space-y-4">
            <div className="flex justify-between">
              <Bone className="h-14 w-14 rounded-2xl" />
              <Bone className="h-6 w-16 rounded-full" />
            </div>
            <Bone className="h-3 w-28" />
            <Bone className="h-9 w-20" />
          </div>
        ))}
      </div>
      {/* Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 space-y-6">
          <Bone className="h-6 w-40" />
          <div className="h-64 flex items-end gap-4">
            {[65, 45, 80, 55, 90, 70, 40].map((h, i) => (
              <Bone key={i} className="flex-1 rounded-t-lg" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 space-y-6">
          <Bone className="h-6 w-36" />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between">
                <Bone className="h-3 w-24" />
                <Bone className="h-3 w-8" />
              </div>
              <Bone className="h-2 w-full rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
