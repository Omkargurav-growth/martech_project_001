"use client";

import { useMockDataStore, LogEntry, LogCategory } from "@/stores/mockDataStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { Trash2, Timer, FileText } from "lucide-react";

// Starting hour of the timeline view
const TIMELINE_START_HOUR = 7;
const TIMELINE_END_HOUR = 21;
const TOTAL_HOURS = TIMELINE_END_HOUR - TIMELINE_START_HOUR;
const PX_PER_HOUR = 72; // pixel height per hour slot

const CATEGORY_STYLES: Record<LogCategory, { bg: string; border: string; text: string; badge: string }> = {
  Design:      { bg: "bg-blue-50",   border: "border-primary",   text: "text-primary",   badge: "bg-blue-100 text-primary" },
  Development: { bg: "bg-purple-50", border: "border-secondary", text: "text-secondary", badge: "bg-purple-100 text-secondary" },
  Meeting:     { bg: "bg-orange-50", border: "border-tertiary",  text: "text-tertiary",  badge: "bg-orange-100 text-tertiary" },
  Planning:    { bg: "bg-green-50",  border: "border-green-500", text: "text-green-700", badge: "bg-green-100 text-green-700" },
  Review:      { bg: "bg-indigo-50", border: "border-indigo-500",text: "text-indigo-700",badge: "bg-indigo-100 text-indigo-700" },
  Other:       { bg: "bg-slate-50",  border: "border-slate-400", text: "text-slate-600", badge: "bg-slate-100 text-slate-600" },
};

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function topOffset(startTime: string): number {
  const startMinutes = timeToMinutes(startTime);
  const baseMinutes = TIMELINE_START_HOUR * 60;
  return ((startMinutes - baseMinutes) / 60) * PX_PER_HOUR;
}

function entryHeight(durationMinutes: number): number {
  return (durationMinutes / 60) * PX_PER_HOUR;
}

function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, "0")} ${ampm}`;
}

export default function ActivityTimeline() {
  const { logs, removeLog } = useMockDataStore();
  const { user } = useAuth();
  
  const today = new Date().toISOString().split('T')[0];
  const entries = user ? logs.filter(l => l.userId === user.id && l.date === today) : [];

  const totalHeight = TOTAL_HOURS * PX_PER_HOUR;
  const hours = Array.from({ length: TOTAL_HOURS + 1 }, (_, i) => TIMELINE_START_HOUR + i);

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/10 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-headline text-lg font-extrabold text-on-surface">Activity Timeline</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Manual</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Timer</span>
          </div>
        </div>
      </div>

      <div className="relative flex" style={{ minHeight: `${totalHeight}px` }}>
        {/* Hour Labels */}
        <div className="w-14 flex-shrink-0">
          {hours.map((h) => (
            <div
              key={h}
              className="text-right pr-3 text-[10px] font-bold text-slate-400 select-none"
              style={{ position: "absolute", top: `${(h - TIMELINE_START_HOUR) * PX_PER_HOUR - 6}px`, width: "56px" }}
            >
              {h < 10 ? `0${h}:00` : `${h}:00`}
            </div>
          ))}
        </div>

        {/* Grid + Entries */}
        <div className="flex-1 relative border-l border-outline-variant/20 ml-2">
          {/* Hour grid lines */}
          {hours.map((h) => (
            <div
              key={h}
              className="absolute w-full border-t border-outline-variant/20"
              style={{ top: `${(h - TIMELINE_START_HOUR) * PX_PER_HOUR}px` }}
            />
          ))}
          {/* Half-hour grid lines (subtle) */}
          {hours.slice(0, -1).map((h) => (
            <div
              key={`half-${h}`}
              className="absolute w-full border-t border-outline-variant/10 border-dashed"
              style={{ top: `${(h - TIMELINE_START_HOUR) * PX_PER_HOUR + PX_PER_HOUR / 2}px` }}
            />
          ))}

          {/* Log Entries */}
          {entries.map((entry) => {
            const top = topOffset(entry.startTime);
            const height = Math.max(entryHeight(entry.durationMinutes), 32);
            const styles = CATEGORY_STYLES[entry.category];

            return (
              <div
                key={entry.id}
                className={`absolute w-[calc(100%-12px)] left-2 rounded-xl border-l-4 p-3 flex flex-col justify-between group hover:scale-[1.01] transition-all shadow-sm cursor-pointer ${styles.bg} ${styles.border}`}
                style={{ top: `${top}px`, height: `${height}px` }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    {entry.isTimer && <Timer className={`w-3 h-3 flex-shrink-0 ${styles.text}`} />}
                    <h4 className={`text-xs font-bold truncate ${styles.text}`}>{entry.taskName}</h4>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${styles.badge}`}>
                      {entry.category}
                    </span>
                    <button
                      onClick={() => removeLog(entry.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 text-slate-400 hover:text-error"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                {height > 48 && (
                  <p className="text-[10px] text-slate-500 line-clamp-1 mt-1">{entry.description}</p>
                )}
                <span className={`text-[10px] font-medium mt-auto ${styles.text} opacity-70`}>
                  {formatTime(entry.startTime)} – {formatTime(entry.endTime)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
