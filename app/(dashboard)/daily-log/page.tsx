import ActivityTimeline from "@/components/daily-log/ActivityTimeline";
import LogEntryForm from "@/components/daily-log/LogEntryForm";
import ActiveTimer from "@/components/daily-log/ActiveTimer";
import DailyProductivityPulse from "@/components/daily-log/DailyProductivityPulse";
import { Calendar } from "lucide-react";

export default function DailyLogPage() {
  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-on-surface-variant mb-1">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-bold tracking-tight">{today}</span>
          </div>
          <h1 className="text-3xl font-headline font-black text-on-surface tracking-tight leading-none">Daily Log Overview</h1>
        </div>

        {/* View Toggles */}
        <div className="flex bg-surface-container-low p-1.5 rounded-2xl border border-outline-variant/10 shadow-sm w-fit self-start">
          <button className="px-5 py-2 rounded-xl bg-surface-container-lowest shadow-sm text-primary font-black text-xs uppercase tracking-wider transition-all">Day</button>
          <button className="px-5 py-2 rounded-xl text-slate-500 font-bold text-xs uppercase tracking-wider hover:text-on-surface transition-all">Week</button>
          <button className="px-5 py-2 rounded-xl text-slate-500 font-bold text-xs uppercase tracking-wider hover:text-on-surface transition-all">Month</button>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Left Column: Timeline */}
        <div className="col-span-12 lg:col-span-7">
          <ActivityTimeline />
        </div>

        {/* Right Column: Form + Summary */}
        <div className="col-span-12 lg:col-span-5 space-y-8">
          <ActiveTimer />
          <LogEntryForm />
          <DailyProductivityPulse />
        </div>
      </div>
    </div>
  );
}
